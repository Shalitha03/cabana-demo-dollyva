"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AmenitiesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".bento-card");
    if (!cards) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section id="experience" className="w-full bg-softwhite py-24 sm:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="text-xs tracking-[0.25em] uppercase text-forest-700 font-semibold mb-4 block">
            The Experience
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-forest-900 tracking-tight">
            Restoration, Curated.
          </h2>
        </div>

        {/* Bento Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]"
        >
          {/* Card 1: Title Card (Text only) */}
          <div className="bento-card md:col-span-1 md:row-span-1 bg-forest-900 text-softwhite flex flex-col justify-between p-8 rounded-lg shadow-md border border-forest-950/20">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-sand-200/80 font-light">
                Space & Comfort
              </span>
              <h3 className="text-2xl font-serif tracking-tight text-sand-200">
                The Amenities
              </h3>
            </div>
            <p className="text-sm font-sans font-light text-softwhite/80 leading-relaxed">
              Every detail is chosen to facilitate true reconnection. A blending of luxury craft and minimal footprint.
            </p>
          </div>

          {/* Card 2: Private Plunge Pool (Image + text overlay) */}
          <div className="bento-card group md:col-span-2 md:row-span-1 relative overflow-hidden rounded-lg shadow-md border border-sand-200/20">
            {/* Background Image with Hover Scale */}
            <img
              src="/images/plunge_pool.webp"
              alt="Private Plunge Pool"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent" />
            
            {/* Text Overlay */}
            <div className="absolute bottom-0 left-0 p-8 text-softwhite space-y-2">
              <h4 className="text-xl font-serif text-sand-200">Private Plunge Pool</h4>
              <p className="text-sm font-light text-softwhite/90 max-w-md">
                Heated year-round, overlooking the valley.
              </p>
            </div>
          </div>

          {/* Card 3: Panoramic Glass Walls (Image + text overlay, tall/double row) */}
          <div className="bento-card group md:col-span-2 md:row-span-2 relative overflow-hidden rounded-lg shadow-md border border-sand-200/20">
            {/* Background Image with Hover Scale */}
            <img
              src="/images/glass_walls.webp"
              alt="Panoramic Glass Walls"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
            
            {/* Text Overlay */}
            <div className="absolute bottom-0 left-0 p-8 text-softwhite space-y-2">
              <h4 className="text-2xl font-serif text-sand-200">Panoramic Glass Walls</h4>
              <p className="text-sm md:text-base font-light text-softwhite/90 max-w-lg">
                Wake up to the sunrise without leaving the bed. Designed to blur boundaries.
              </p>
            </div>
          </div>

          {/* Card 4: Outdoor Rain Shower (Image + text overlay, tall/double row) */}
          <div className="bento-card group md:col-span-1 md:row-span-2 relative overflow-hidden rounded-lg shadow-md border border-sand-200/20">
            {/* Background Image with Hover Scale */}
            <img
              src="/images/rain_shower.webp"
              alt="Outdoor Rain Shower"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
            
            {/* Text Overlay */}
            <div className="absolute bottom-0 left-0 p-8 text-softwhite space-y-2">
              <h4 className="text-xl font-serif text-sand-200">Outdoor Rain Shower</h4>
              <p className="text-sm font-light text-softwhite/90">
                Hot water, open air, total privacy.
              </p>
            </div>
          </div>

          {/* Card 5: Unplugged Setup (Text left, Image right) */}
          <div className="bento-card md:col-span-3 md:row-span-1 bg-[#ebdcc9] text-forest-900 rounded-lg shadow-md border border-sand-300/40 p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-6 overflow-hidden relative">
            <div className="md:max-w-xl space-y-4 relative z-10">
              <span className="text-[10px] tracking-[0.2em] uppercase text-forest-800 font-semibold">
                Digital Detox
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif text-forest-950 tracking-tight">
                Unplugged Setup
              </h4>
              <p className="text-sm sm:text-base font-light text-forest-900/90 leading-relaxed">
                No Wi-Fi by design. Premium vinyl record player and curated library included. Reconnect with physical media.
              </p>
            </div>
            
            {/* Right side image - Record player */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-inner shrink-0 group border-2 border-forest-900/10">
              <img
                src="/images/vinyl_player.webp"
                alt="Vinyl Record Player"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
