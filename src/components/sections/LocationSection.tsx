"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function LocationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const map = mapRef.current;
    const content = contentRef.current;
    if (!map || !content) return;

    gsap.fromTo(
      [map, content],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      id="location"
      className="relative w-full bg-forest-950 text-softwhite py-24 sm:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Stylized Minimal Map */}
          <div ref={mapRef} className="lg:col-span-6 w-full flex justify-center">
            <div className="relative w-full max-w-md h-[350px] sm:h-[450px] overflow-hidden rounded-lg shadow-2xl border border-forest-800/50 bg-forest-900/40">
              <img
                src="/images/stylized_map.webp"
                alt="Stylized Map of Aura Cabana Region"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-forest-950/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Travel Details */}
          <div ref={contentRef} className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <span className="text-xs tracking-[0.25em] uppercase text-sand-200 font-semibold">
              Location & Logistics
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-sand-200 tracking-tight leading-tight">
              Hidden, But Reachable.
            </h2>
            
            <div className="space-y-4 text-softwhite/80 font-sans leading-relaxed text-base sm:text-lg font-light">
              <div className="border-l border-sand-200/30 pl-4 py-1">
                <p className="font-semibold text-sand-200 uppercase tracking-wider text-xs">The Location</p>
                <p className="mt-1">Nestled in the southern highlands.</p>
              </div>
              
              <div className="border-l border-sand-200/30 pl-4 py-1">
                <p className="font-semibold text-sand-200 uppercase tracking-wider text-xs">The Journey</p>
                <p className="mt-1">
                  Just a 2-hour drive from the city center. Exact coordinates are provided upon booking to ensure the privacy of our guests.
                </p>
              </div>

              <div className="border-l border-sand-200/30 pl-4 py-1">
                <p className="font-semibold text-sand-200 uppercase tracking-wider text-xs">Special Advice</p>
                <p className="mt-1">
                  4x4 vehicles are recommended during the rainy season.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
