"use client";

import dynamic from "next/dynamic";

const ParticleGalaxyHero = dynamic(
  () => import("@/components/ParticleGalaxyHero"),
  { ssr: false }
);

export default function Homepage() {
  return <ParticleGalaxyHero />;
}