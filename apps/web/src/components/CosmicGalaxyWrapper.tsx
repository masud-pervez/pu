"use client";

import dynamic from "next/dynamic";

/**
 * Dynamic import wrapper for the CosmicGalaxy component.
 * Prevents SSR since Three.js / WebGL requires browser APIs (canvas, window).
 */
const CosmicGalaxy = dynamic(() => import("./CosmicGalaxy"), {
  ssr: false,
});

export default function CosmicGalaxyWrapper() {
  return <CosmicGalaxy />;
}
