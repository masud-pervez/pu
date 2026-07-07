import CosmicGalaxyWrapper from "@/components/CosmicGalaxyWrapper";

export default function Homepage() {
  return (
    <section className="relative min-h-screen w-full">
      {/* Galaxy renders as a fixed full-viewport background behind all content */}
      <CosmicGalaxyWrapper />

      {/* Hero content overlay — centered on the viewport */}
      {/* Add any hero text / CTA here in the future */}
    </section>
  );
}