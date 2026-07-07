"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/* ═══════════════════════════════════════════════════════════════════════════
   CONFIGURATION — All tunable parameters
   ═══════════════════════════════════════════════════════════════════════════ */

const CONFIG = {
  // Galaxy geometry
  particleCount: 60000,
  spiralArms: 5,
  maxRadius: 5.5,
  scatterRadius: 9.0, // initial random scatter sphere radius

  // Morphing animation
  morphDuration: 4.5, // seconds from scatter → spiral

  // Camera
  cameraPosition: [0, 4.5, 8.5] as [number, number, number],
  cameraFov: 55,
  mouseSensitivity: 0.35,
  mouseLerp: 0.04,

  // Bloom postprocessing
  bloomIntensity: 1.2,
  bloomThreshold: 0.15,
  bloomSmoothing: 0.3,
} as const;

/* ═══════════════════════════════════════════════════════════════════════════
   GLSL VERTEX SHADER
   ═══════════════════════════════════════════════════════════════════════════

   This shader handles two core calculations per particle:

   1. SCATTER STATE — The `position` attribute holds the random starfield
      coordinate, pre-distributed in a sphere.

   2. SPIRAL STATE — Computed dynamically using a logarithmic spiral equation.
      Each particle stores its spiral radius (aSpiralRadius) and arm base
      angle (aSpiralArm). The logarithmic spiral maps radius to angle:

          θ = armAngle + k × ln(r + ε)

      This naturally produces winding arms that space wider at larger radii,
      matching real galactic structure.

   The `uProgress` uniform (0→1) smoothly interpolates between these two
   states via mix(), creating the scatter-to-galaxy morphing animation.

   Additional effects:
   • Differential rotation — inner stars orbit faster (Kepler-like ∝ 1/√r)
   • Noise-based arm scatter — gives arms realistic fuzzy width
   • Vertical breathing — gentle sine-wave undulation over time
   • Distance-based coloring — computed here and passed as varying
   ═══════════════════════════════════════════════════════════════════════════ */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uPixelRatio;

  attribute float aSpiralRadius;
  attribute float aSpiralArm;
  attribute float aNoise;
  attribute float aScale;

  varying vec3 vColor;

  /* ── Logarithmic spiral position calculator ──
     Maps each particle's (radius, armAngle, noise) into a 3D position
     along a spiral arm with naturalistic galactic dispersion. */
  vec3 computeSpiralPosition(float r, float armAngle, float noise) {
    // Logarithmic spiral: θ = armAngle + k × ln(r + ε)
    // Larger k → tighter winding. The log naturally fans arms at distance.
    float spiralAngle = armAngle + 2.5 * log(r + 0.15);

    // Arm width scatter — grows linearly with radius so arms fan outward
    float armWidth = (noise - 0.5) * 0.25 * (0.12 + r * 0.055);
    float angle = spiralAngle + armWidth;

    // Differential rotation: angular velocity ∝ 1/√r (Kepler's 3rd law)
    // Inner stars orbit dramatically faster than outer ones, creating swirl.
    float rotSpeed = uTime * 0.15 / sqrt(max(r, 0.15));
    // Per-particle noise breaks mechanical lockstep
    rotSpeed += noise * 0.05 * uTime;
    angle += rotSpeed;

    float x = cos(angle) * r;
    float z = sin(angle) * r;

    // Thin galactic disc: height tapers off with radius
    float y = (noise - 0.5) * 0.12 * (1.0 - r / 6.0);
    // Subtle vertical breathing
    y += sin(uTime * 0.6 + noise * 6.283) * 0.02 * (1.0 - r / 6.0);

    return vec3(x, y, z);
  }

  /* ── 4-band radial color gradient ──
     white core → cyan inner → blue mid → dark navy outer */
  vec3 getGalaxyColor(float dist) {
    float t = clamp(dist / 5.5, 0.0, 1.0);

    vec3 core  = vec3(1.0, 1.0, 1.0);           // #ffffff
    vec3 inner = vec3(0.30, 0.79, 0.94);         // #4cc9f0  cyan
    vec3 mid   = vec3(0.23, 0.53, 1.0);          // #3a86ff  electric blue
    vec3 outer = vec3(0.04, 0.08, 0.25);          // #0a1440  dark navy

    vec3 col;
    if (t < 0.15) {
      col = mix(core, inner, t / 0.15);
    } else if (t < 0.45) {
      col = mix(inner, mid, (t - 0.15) / 0.30);
    } else {
      col = mix(mid, outer, (t - 0.45) / 0.55);
    }
    return col;
  }

  void main() {
    // ── Morph between scatter and spiral ──
    vec3 scatterPos = position;                                       // random starfield
    vec3 spiralPos = computeSpiralPosition(aSpiralRadius, aSpiralArm, aNoise);

    vec3 pos = mix(scatterPos, spiralPos, uProgress);

    // ── MVP transform ──
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Point size: DPI-normalized + distance-attenuated
    gl_PointSize = (aScale * 28.0 * uPixelRatio) / -mvPos.z;
    gl_PointSize = clamp(gl_PointSize, 0.5, 64.0);

    // ── Radial color ──
    float dist = length(pos.xz);
    vColor = getGalaxyColor(dist);

    // ~5% of particles are forced to bright white (foreground stars)
    if (aNoise > 0.95) {
      vColor = vec3(1.0, 1.0, 1.0);
    }
  }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   GLSL FRAGMENT SHADER
   ═══════════════════════════════════════════════════════════════════════════

   Creates bioluminescent, glowing star particles:
   • Draws soft circular discs (not default squares)
   • Dual-layer glow: broad outer halo + tight inner core peak
   • Mixes toward white at the centre for hot-star cores
   • Works with AdditiveBlending so overlapping stars intensify the glow
   ═══════════════════════════════════════════════════════════════════════════ */

const fragmentShader = /* glsl */ `
  varying vec3 vColor;

  void main() {
    float dist = length(gl_PointCoord - 0.5);

    // Circular disc — discard fragments outside the point radius
    if (dist > 0.5) discard;

    // Outer halo — broad, soft Gaussian-like falloff
    float halo = exp(-dist * dist * 20.0);

    // Inner core — tight, bright peak
    float core = exp(-dist * dist * 85.0);

    // Hot white centre fading into the structural galaxy color
    vec3 color = mix(vColor, vec3(1.0), core * 0.55);

    // Combined brightness drives both RGB and alpha for additive blend
    float brightness = halo * 0.5 + core * 0.5;

    gl_FragColor = vec4(color, brightness);
  }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   GALAXY PARTICLES — Inner R3F component (lives inside <Canvas>)
   ═══════════════════════════════════════════════════════════════════════════ */

function GalaxyParticles({ count = CONFIG.particleCount }) {
  const groupRef = useRef<THREE.Group>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  // Window-level mouse tracking (works regardless of canvas z-index)
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseSmooth = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  /* ── Pre-compute all particle attribute data ──
     This runs once. All heavy math happens on the CPU at init time.
     Frame-to-frame animation is handled entirely by the GPU (vertex shader). */
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();

    const positions = new Float32Array(count * 3); // scatter state
    const spiralRadii = new Float32Array(count);
    const spiralArms = new Float32Array(count);
    const noises = new Float32Array(count);
    const scales = new Float32Array(count);

    const numArms = CONFIG.spiralArms;
    const coreEnd = Math.floor(count * 0.10); // 10% → dense central bulge
    const armsEnd = Math.floor(count * 0.92); // 82% → spiral arm stars
    // remaining 8% → field/halo stars

    for (let i = 0; i < count; i++) {
      /* ── Scatter position (initial random starfield) ──
         Uniform spherical distribution using Marsaglia's method.
         √(uniform) for r gives uniform volume distribution. */
      const scatterR = Math.pow(Math.random(), 0.5) * CONFIG.scatterRadius;
      const phi = Math.random() * Math.PI * 2;
      const cosTheta = 2 * Math.random() - 1;
      const sinTheta = Math.sqrt(1 - cosTheta * cosTheta);

      positions[i * 3] = scatterR * sinTheta * Math.cos(phi);
      positions[i * 3 + 1] = scatterR * sinTheta * Math.sin(phi);
      positions[i * 3 + 2] = scatterR * cosTheta;

      /* ── Spiral target parameters ──
         Three populations with different radial distributions: */
      if (i < coreEnd) {
        // CORE: Dense central bulge — power distribution concentrates near center
        spiralRadii[i] = Math.pow(Math.random(), 3.0) * 0.5;
        spiralArms[i] = Math.random() * Math.PI * 2; // no arm preference
      } else if (i < armsEnd) {
        // ARMS: √(uniform) gives uniform-area radial distribution within the disc
        spiralRadii[i] = Math.sqrt(Math.random()) * CONFIG.maxRadius;
        // Assign to a random arm (evenly spaced)
        spiralArms[i] =
          (Math.floor(Math.random() * numArms) / numArms) * Math.PI * 2;
      } else {
        // FIELD: Sparse inter-arm and halo stars
        spiralRadii[i] = Math.pow(Math.random(), 0.7) * CONFIG.maxRadius * 1.1;
        spiralArms[i] = Math.random() * Math.PI * 2;
      }

      noises[i] = Math.random();
      // Power distribution: many small stars, fewer large ones
      scales[i] = 0.15 + Math.pow(Math.random(), 2.2) * 0.85;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSpiralRadius", new THREE.BufferAttribute(spiralRadii, 1));
    geo.setAttribute("aSpiralArm", new THREE.BufferAttribute(spiralArms, 1));
    geo.setAttribute("aNoise", new THREE.BufferAttribute(noises, 1));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    return geo;
  }, [count]);

  /* ── Uniforms — created once, values updated mutably in useFrame ── */
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    }),
    []
  );

  /* ── Animation Loop (runs every frame at 60fps) ── */
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    const mat = materialRef.current;
    const group = groupRef.current;

    // Update time
    mat.uniforms.uTime.value = time;

    // Morph progress: 0 → 1 over morphDuration seconds
    // Smoothstep easing: slow start, fast middle, slow finish
    const raw = Math.min(time / CONFIG.morphDuration, 1.0);
    mat.uniforms.uProgress.value = raw * raw * (3 - 2 * raw);

    // Damped mouse smoothing (lerp)
    const mx = mouseTarget.current;
    const ms = mouseSmooth.current;
    ms.x += (mx.x - ms.x) * CONFIG.mouseLerp;
    ms.y += (mx.y - ms.y) * CONFIG.mouseLerp;

    // Galaxy rotation: slow auto-spin + mouse-driven parallax tilt
    group.rotation.y = time * 0.04 + ms.x * CONFIG.mouseSensitivity;
    group.rotation.x = -0.3 + ms.y * 0.15;
  });

  return (
    <group ref={groupRef} rotation={[-0.3, 0, 0]}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CAMERA RIG — ensures camera looks at the galaxy centre
   ═══════════════════════════════════════════════════════════════════════════ */

function CameraRig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(0, 0, 0);
  }, [camera]);
  return null;
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN EXPORTED COMPONENT — R3F Canvas + Bloom postprocessing
   ═══════════════════════════════════════════════════════════════════════════ */

export default function CosmicGalaxy() {
  return (
    <div
      className="fixed inset-0 -z-10"
      style={{ background: "#020212" }}
    >
      <Canvas
        camera={{
          position: CONFIG.cameraPosition,
          fov: CONFIG.cameraFov,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        style={{ width: "100%", height: "100%" }}
      >
        {/* Deep space background */}
        <color attach="background" args={["#020212"]} />

        <CameraRig />
        <GalaxyParticles />

        {/* Bloom post-processing for luminous star glow */}
        <EffectComposer>
          <Bloom
            intensity={CONFIG.bloomIntensity}
            luminanceThreshold={CONFIG.bloomThreshold}
            luminanceSmoothing={CONFIG.bloomSmoothing}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
