"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function GallerySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const images = [
    {
      src: "/images/hero_bg.webp",
      num: "I",
      concept: "Seclusion",
      title: "Cabana Exterior at Dusk",
      narrative: "A private, architectural sanctuary hidden deep within the mist-veiled Hanthana mountain range.",
    },
    {
      src: "/images/cabana_interior.webp",
      num: "II",
      concept: "Craftsmanship",
      title: "Minimalist Living Spaces",
      narrative: "Designed with raw sustainable oak, linen, and organic ceramics to restore mental clarity.",
    },
    {
      src: "/images/plunge_pool.webp",
      num: "III",
      concept: "Restoration",
      title: "Steaming Stone Plunge Pool",
      narrative: "Heated year-round, overflowing into a vast valley of virgin forest canopy.",
    },
    {
      src: "/images/glass_walls.webp",
      num: "IV",
      concept: "Awakening",
      title: "Panoramic Glass Bedroom",
      narrative: "Wake up to golden rays slicing through the morning fog without ever leaving the bed.",
    },
    {
      src: "/images/rain_shower.webp",
      num: "V",
      concept: "Purity",
      title: "Open-Air Outdoor Shower",
      narrative: "Warm water falling beneath a canopy of ferns. Total privacy, absolute wilderness.",
    },
    {
      src: "/images/vinyl_player.webp",
      num: "VI",
      concept: "Presence",
      title: "Analog Listening Nook",
      narrative: "A strict digital detox featuring a premium vinyl player and curated local literature.",
    },
    {
      src: "/images/breakfast_basket.webp",
      num: "VII",
      concept: "Nourishment",
      title: "Artisan Breakfast Basket",
      narrative: "Warm, fresh sourdough, local highland honey, and wild berries delivered to your deck.",
    },
  ];

  useEffect(() => {
    const scrollEl = scrollRef.current;
    const containerEl = containerRef.current;
    if (!scrollEl || !containerEl) return;

    const timer = setTimeout(() => {
      const scrollAmount = scrollEl.scrollWidth - window.innerWidth;
      
      if (scrollAmount <= 0) return;

      const pinAnim = gsap.to(scrollEl, {
        x: -scrollAmount - 80,
        ease: "none",
        scrollTrigger: {
          trigger: containerEl,
          start: "top top",
          end: () => `+=${scrollAmount}`,
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        pinAnim.scrollTrigger?.kill();
        pinAnim.kill();
      };
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} id="gallery" className="relative bg-softwhite">
      {/* Sticky container that remains on screen during horizontal scroll */}
      <div className="h-screen overflow-hidden flex flex-col justify-between pt-24 pb-12 md:pt-32 md:pb-16 relative">
        
        {/* Heading */}
        <div className="pl-6 md:pl-12 z-20 flex-shrink-0">
          <span className="text-xs tracking-[0.25em] uppercase text-forest-700 font-semibold mb-2 block">
            The Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-forest-900 tracking-tight">
            A Glimpse of Serenity.
          </h2>
        </div>

        {/* Horizontal Strip of Images */}
        <div
          ref={scrollRef}
          className="flex gap-8 pl-6 md:pl-12 pr-24 items-center w-max flex-grow"
        >
          {images.map((img, index) => (
            <div
              key={index}
              className="relative shrink-0 w-[80vw] sm:w-[480px] h-[48vh] sm:h-[52vh] md:h-[55vh] max-h-[550px] min-h-[280px] overflow-hidden rounded-xl shadow-2xl border border-sand-200/25 group"
            >
              {/* Image background */}
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
              
              {/* Vignette Overlay (Top and Bottom Gradient for maximum text legibility) */}
              <div className="absolute inset-0 bg-gradient-to-b from-forest-950/60 via-transparent to-forest-950/75" />

              {/* Top Text Overlay: Chapter / Concept */}
              <div className="absolute top-6 left-6 text-sand-200 flex items-center gap-2 select-none">
                <span className="font-serif italic text-lg">{img.num}</span>
                <span className="w-4 h-[1px] bg-sand-200/40" />
                <span className="text-[10px] tracking-[0.25em] uppercase font-medium">{img.concept}</span>
              </div>

              {/* Bottom Text Overlay: Title & Narrative Story */}
              <div className="absolute bottom-8 left-8 right-8 text-softwhite space-y-2.5">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-sand-200 tracking-tight leading-none">
                  {img.title}
                </h3>
                <p className="text-xs sm:text-sm font-sans font-light text-softwhite/80 leading-relaxed max-w-sm">
                  {img.narrative}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
