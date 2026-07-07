"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function FacilitiesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const categories = [
    {
      title: "Comfort & Space",
      items: [
        "Panoramic Glass Walls",
        "Low-Profile Platform Beds",
        "Earthy Linen Bedding",
        "Lounge Seating Area",
        "Natural Oak Woodwork",
      ],
    },
    {
      title: "Outdoors & Seclusion",
      items: [
        "Private Steaming Plunge Pool",
        "Rustic Wood Decking",
        "Outdoor Open-Air Rain Shower",
        "5-Acre Highland Estate Access",
        "Panoramic Valley Views",
      ],
    },
    {
      title: "Food & Drink",
      items: [
        "Artisan Breakfast Basket",
        "Fresh Sourdough & Honey",
        "Complimentary Local Tea & Coffee",
        "Glass-Front Dining Nook",
        "Outdoor Seating Set",
      ],
    },
    {
      title: "Unplugged Living",
      items: [
        "Zero Wi-Fi Digital Detox",
        "Vintage Record Player",
        "Curated Vinyl Library",
        "Curated Reading Books",
        "Unlimited Firewood Setup",
      ],
    },
  ];

  useEffect(() => {
    const columns = gridRef.current?.querySelectorAll(".facility-column");
    if (!columns) return;

    gsap.fromTo(
      columns,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      id="facilities"
      className="relative w-full bg-sand-50 py-24 sm:py-32 overflow-hidden border-t border-sand-200/50"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <span className="text-xs tracking-[0.25em] uppercase text-forest-700 font-semibold mb-4 block">
            Details & Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-forest-900 tracking-tight leading-tight">
            Amenities & Facilities.
          </h2>
          <p className="mt-4 text-sm sm:text-base font-light text-charcoal/70 leading-relaxed font-sans">
            A scannable overview of the comforts, outdoor installations, culinary provisions, and analog setups available at the estate.
          </p>
        </div>

        {/* 4-Category Columns Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="facility-column bg-sand-100 p-8 rounded-xl border border-sand-200/30 flex flex-col space-y-6"
            >
              <h3 className="text-lg font-serif font-bold text-forest-900 tracking-tight border-b border-forest-900/10 pb-4">
                {cat.title}
              </h3>
              
              <ul className="space-y-4 font-sans text-sm font-light text-charcoal/90">
                {cat.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3">
                    <span className="shrink-0 mt-0.5 w-4 h-4 flex items-center justify-center rounded-full bg-forest-900/5 text-forest-800">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-3 h-3"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
