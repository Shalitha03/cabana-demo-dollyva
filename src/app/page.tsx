import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { StaysSection } from "@/components/sections/StaysSection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { AmenitiesSection } from "@/components/sections/AmenitiesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { LocationSection } from "@/components/sections/LocationSection";
import { NearbySection } from "@/components/sections/NearbySection";
import { PricingSection } from "@/components/sections/PricingSection";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col font-sans selection:bg-[#ebdcc9] selection:text-[#152a1e]">
      <Header />

      {/* Main wrapper content overlaying the sticky footer */}
      <main className="relative z-10 bg-softwhite shadow-[0_15px_40px_rgba(0,0,0,0.08)]">
        <HeroSection />
        <PhilosophySection />
        <StaysSection />
        <FacilitiesSection />
        <AmenitiesSection />
        <GallerySection />
        <LocationSection />
        <NearbySection />
        <PricingSection />
      </main>

      <Footer />
    </div>
  );
}
