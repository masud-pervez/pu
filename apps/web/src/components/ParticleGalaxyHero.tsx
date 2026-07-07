"use client";

import React, { useRef, useMemo, useEffect, useCallback, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────
// GLSL Vertex Shader — 3-way morph
// ─────────────────────────────────────────────
const vertexShader = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;

  attribute vec3 aRandomPosition;
  attribute vec3 aSpiralPosition;
  attribute vec3 aTextPosition;
  attribute float aSize;
  attribute float aPhase;

  varying float vDistanceFromCenter;
  varying float vMorphPhase;

  void main() {
    // 3-way morph:
    //   uProgress 0.0 → 0.5: random starfield → spiral galaxy
    //   uProgress 0.5 → 1.0: spiral galaxy → text formation
    float phase1 = clamp(uProgress * 2.0, 0.0, 1.0);         // 0→1 over first half
    float phase2 = clamp((uProgress - 0.5) * 2.0, 0.0, 1.0); // 0→1 over second half

    // Smooth easing for organic transitions
    phase1 = smoothstep(0.0, 1.0, phase1);
    phase2 = smoothstep(0.0, 1.0, phase2);

    // Two-stage interpolation
    vec3 galaxyPos = mix(aRandomPosition, aSpiralPosition, phase1);
    vec3 pos = mix(galaxyPos, aTextPosition, phase2);

    // Pass morph phase to fragment for color variation
    vMorphPhase = phase2;

    // Gentle time-based turbulence (reduce as we approach text)
    float turbulenceScale = 0.15 * (1.0 - uProgress * 0.85);
    pos.x += sin(uTime * 0.3 + aPhase * 6.28) * turbulenceScale;
    pos.y += cos(uTime * 0.25 + aPhase * 4.13) * turbulenceScale;
    pos.z += sin(uTime * 0.2 + aPhase * 5.37) * turbulenceScale;

    // Mouse repulsion (weaker during text phase so letters stay readable)
    float repulsionMultiplier = 1.0 - phase2 * 0.7;
    vec2 mouseWorld = uMouse * 4.0;
    vec2 toParticle = pos.xy - mouseWorld;
    float mouseDist = length(toParticle);
    float repulsionRadius = 1.8;
    float repulsionStrength = 0.6 * repulsionMultiplier;
    if (mouseDist < repulsionRadius && mouseDist > 0.001) {
      float force = (1.0 - mouseDist / repulsionRadius);
      force = force * force * repulsionStrength;
      vec2 repulse = normalize(toParticle) * force;
      pos.xy += repulse;
    }

    // Distance from center for fragment color mixing
    vDistanceFromCenter = clamp(length(pos.xy) / 5.0, 0.0, 1.0);

    // Model-view-projection
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Particle sizes — slightly larger during text phase for readability
    float sizeMult = mix(1.0, 1.4, phase2);
    gl_PointSize = (25.0 / -mvPosition.z) * uPixelRatio * (aSize + 0.5) * sizeMult;
    gl_PointSize = clamp(gl_PointSize, 0.5, 10.0);
  }
`;

// ─────────────────────────────────────────────
// GLSL Fragment Shader
// ─────────────────────────────────────────────
const fragmentShader = /* glsl */ `
  varying float vDistanceFromCenter;
  varying float vMorphPhase;

  void main() {
    // Calculate distance from center of the point
    float dist = distance(gl_PointCoord, vec2(0.5));

    // Sharp dropoff for a "star" look
    float strength = pow(1.0 - (dist * 2.0), 4.0);

    // Discard transparent pixels
    if (strength < 0.01) discard;

    // Base color: vibrant starlight blue
    vec3 color = vec3(0.3, 0.6, 1.0);

    // When forming text, shift toward brighter cyan-white for readability
    vec3 textColor = vec3(0.6, 0.85, 1.0);
    color = mix(color, textColor, vMorphPhase * 0.6);

    // Mix in white for the core
    color = mix(color, vec3(1.0), strength * 0.5);

    // Slightly higher alpha during text phase for legibility
    float alphaBoost = mix(0.8, 1.0, vMorphPhase);
    gl_FragColor = vec4(color, strength * alphaBoost);
  }
`;

// ─────────────────────────────────────────────
// Particle position generation utilities
// ─────────────────────────────────────────────
const PARTICLE_COUNT = 60000;

function generateRandomPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = Math.pow(Math.random(), 0.5) * 6.0;

    positions[i3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi) * 0.4;
  }
  return positions;
}

function generateSpiralPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const arms = 3;
  const goldenAngle = Math.PI * (3.0 - Math.sqrt(5.0));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    const radius = Math.pow(t, 0.55) * 5.0;
    const armIndex = i % arms;
    const armOffset = (armIndex / arms) * Math.PI * 2;
    const angle = t * 12.0 + armOffset + goldenAngle * i * 0.001;

    const spread = radius * 0.12;
    const jitterX = (Math.random() - 0.5) * spread;
    const jitterY = (Math.random() - 0.5) * spread;
    const jitterZ = (Math.random() - 0.5) * spread * 0.3;

    positions[i3] = Math.cos(angle) * radius + jitterX;
    positions[i3 + 1] = Math.sin(angle) * radius + jitterY;
    positions[i3 + 2] = jitterZ;
  }
  return positions;
}

function generateSizes(count: number): Float32Array {
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    sizes[i] = Math.random() * 0.5 + 0.15;
    if (Math.random() < 0.05) {
      sizes[i] *= 2.5;
    }
  }
  return sizes;
}

function generatePhases(count: number): Float32Array {
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    phases[i] = Math.random();
  }
  return phases;
}

// ─────────────────────────────────────────────
// Text Geometry → Point Sampling
// ─────────────────────────────────────────────

/**
 * Generates text positions by:
 * 1. Creating TextGeometry from a loaded font
 * 2. Using MeshSurfaceSampler to uniformly sample points across the text surface
 * 3. Centering the result so it sits at origin
 *
 * Returns a Float32Array of `count * 3` values, or a fallback if font isn't loaded.
 */
function generateTextPositions(
  font: InstanceType<typeof FontLoader> extends { parse: (json: unknown) => infer R } ? R : unknown,
  count: number
): Float32Array {
  const positions = new Float32Array(count * 3);

  // Create text geometry — "Purrfect" on top, "Universe" below
  const textGeoTop = new TextGeometry("Purrfect", {
    // @ts-expect-error — Font type mismatch between three versions
    font: font,
    size: 1.0,
    depth: 0.15,       // thin depth for surface sampling
    curveSegments: 6,   // keep segments low for performance
    bevelEnabled: false,
  });

  const textGeoBottom = new TextGeometry("Universe", {
    // @ts-expect-error — Font type mismatch between three versions
    font: font,
    size: 1.0,
    depth: 0.15,
    curveSegments: 6,
    bevelEnabled: false,
  });

  // Center each geometry
  textGeoTop.computeBoundingBox();
  textGeoBottom.computeBoundingBox();

  const topBox = textGeoTop.boundingBox!;
  const bottomBox = textGeoBottom.boundingBox!;

  const topWidth = topBox.max.x - topBox.min.x;
  const bottomWidth = bottomBox.max.x - bottomBox.min.x;
  const topHeight = topBox.max.y - topBox.min.y;

  // Create meshes for surface sampling
  const dummyMat = new THREE.MeshBasicMaterial();
  const meshTop = new THREE.Mesh(textGeoTop, dummyMat);
  const meshBottom = new THREE.Mesh(textGeoBottom, dummyMat);

  // Position: top line centered, bottom line centered below
  meshTop.position.set(-topWidth / 2, topHeight * 0.3, 0);
  meshBottom.position.set(-bottomWidth / 2, -topHeight * 0.9, 0);

  meshTop.updateMatrixWorld();
  meshBottom.updateMatrixWorld();

  // Create samplers
  const samplerTop = new MeshSurfaceSampler(meshTop).build();
  const samplerBottom = new MeshSurfaceSampler(meshBottom).build();

  // Allocate roughly proportional to text surface area
  const topCount = Math.floor(count * 0.5);
  const bottomCount = count - topCount;

  const tempPos = new THREE.Vector3();

  // Sample top line
  for (let i = 0; i < topCount; i++) {
    const i3 = i * 3;
    samplerTop.sample(tempPos);
    // Apply mesh transform
    tempPos.applyMatrix4(meshTop.matrixWorld);
    positions[i3] = tempPos.x;
    positions[i3 + 1] = tempPos.y;
    positions[i3 + 2] = tempPos.z;
  }

  // Sample bottom line
  for (let i = 0; i < bottomCount; i++) {
    const i3 = (topCount + i) * 3;
    samplerBottom.sample(tempPos);
    tempPos.applyMatrix4(meshBottom.matrixWorld);
    positions[i3] = tempPos.x;
    positions[i3 + 1] = tempPos.y;
    positions[i3 + 2] = tempPos.z;
  }

  // Cleanup
  textGeoTop.dispose();
  textGeoBottom.dispose();
  dummyMat.dispose();

  return positions;
}

/**
 * Fallback: generates random positions clustered at origin
 * Used when font hasn't loaded yet.
 */
function generateFallbackTextPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 4;
    positions[i3 + 1] = (Math.random() - 0.5) * 2;
    positions[i3 + 2] = (Math.random() - 0.5) * 0.3;
  }
  return positions;
}

// ─────────────────────────────────────────────
// Galaxy Scene (R3F inner component)
// ─────────────────────────────────────────────
interface GalaxySceneProps {
  progressRef: React.RefObject<number>;
  mouseRef: React.RefObject<{ x: number; y: number }>;
  textPositions: Float32Array;
}

function GalaxyScene({ progressRef, mouseRef, textPositions }: GalaxySceneProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Pre-compute all particle data and build geometry once
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();

    const randomPositions = generateRandomPositions(PARTICLE_COUNT);
    const spiralPositions = generateSpiralPositions(PARTICLE_COUNT);
    const sizes = generateSizes(PARTICLE_COUNT);
    const phases = generatePhases(PARTICLE_COUNT);
    const dummyPositions = new Float32Array(PARTICLE_COUNT * 3);

    geo.setAttribute("position", new THREE.BufferAttribute(dummyPositions, 3));
    geo.setAttribute("aRandomPosition", new THREE.BufferAttribute(randomPositions, 3));
    geo.setAttribute("aSpiralPosition", new THREE.BufferAttribute(spiralPositions, 3));
    geo.setAttribute("aTextPosition", new THREE.BufferAttribute(textPositions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    return geo;
  }, [textPositions]);

  // Shader uniforms
  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0.0 },
      uTime: { value: 0.0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    }),
    []
  );

  // Per-frame updates
  useFrame((state, delta) => {
    if (!materialRef.current || !pointsRef.current) return;

    // Update time
    materialRef.current.uniforms.uTime.value += delta;

    // Smooth scroll progress
    const targetProgress = progressRef.current ?? 0;
    materialRef.current.uniforms.uProgress.value = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uProgress.value,
      targetProgress,
      delta * 4.0
    );

    // Smooth mouse position
    const mouse = mouseRef.current ?? { x: 0, y: 0 };
    materialRef.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouse.x, mouse.y),
      delta * 3.0
    );

    // Gentle continuous rotation — slow to stop as text forms
    const currentProgress = materialRef.current.uniforms.uProgress.value;
    const rotSpeed = 0.015 * (1.0 - Math.max(0, (currentProgress - 0.5) * 2));
    pointsRef.current.rotation.z += delta * rotSpeed;

    // Mouse-based camera parallax tilt
    const cam = state.camera;
    const targetX = mouse.y * 0.3;
    const targetY = -mouse.x * 0.3;
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetY, delta * 2.0);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetX, delta * 2.0);
    cam.lookAt(0, 0, 0);
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─────────────────────────────────────────────
// Main Exported Component
// ─────────────────────────────────────────────
export default function ParticleGalaxyHero() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [textPositions, setTextPositions] = useState<Float32Array>(
    () => generateFallbackTextPositions(PARTICLE_COUNT)
  );

  // Load font and generate text positions
  useEffect(() => {
    const loader = new FontLoader();
    loader.load("/fonts/helvetiker_regular.typeface.json", (font) => {
      const positions = generateTextPositions(font, PARTICLE_COUNT);
      setTextPositions(positions);
    });
  }, []);

  // Mouse tracking
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    },
    []
  );

  // GSAP ScrollTrigger setup
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Drive the progress ref from scroll (0 → 1 over 400vh)
      ScrollTrigger.create({
        trigger: scrollContainerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={scrollContainerRef}
      className="relative"
      style={{ height: "400vh" }}
      onPointerMove={handlePointerMove}
    >
      {/* Fixed full-viewport R3F Canvas */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          background:
            "radial-gradient(ellipse at center, #05051a 0%, #020210 40%, #010108 100%)",
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60, near: 0.1, far: 50 }}
          dpr={[1, 2]}
          gl={{
            antialias: false,
            alpha: false,
            powerPreference: "high-performance",
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <GalaxyScene
            progressRef={progressRef}
            mouseRef={mouseRef}
            textPositions={textPositions}
          />
        </Canvas>
      </div>

      {/* Scroll progress indicator — visible at start, fades out */}
      <div
        style={{
          position: "fixed",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          pointerEvents: "none",
          opacity: 0.5,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: "0.7rem",
            color: "rgba(180, 210, 255, 0.5)",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Scroll to explore
        </span>
        <svg
          width="20"
          height="30"
          viewBox="0 0 20 30"
          fill="none"
          style={{ opacity: 0.5 }}
        >
          <rect
            x="1"
            y="1"
            width="18"
            height="28"
            rx="9"
            stroke="rgba(180, 210, 255, 0.4)"
            strokeWidth="1.5"
          />
          <circle cx="10" cy="10" r="3" fill="rgba(180, 210, 255, 0.6)">
            <animate
              attributeName="cy"
              values="10;20;10"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </div>
    </div>
  );
}
