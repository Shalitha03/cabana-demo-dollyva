"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function StaysSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const stays = [
    {
      title: "Double Room",
      price: 150,
      description: "Cozy luxury platform bed with glass windows framing the surrounding wilderness.",
      image: "/images/glass_walls.webp",
      features: ["King Bed", "Garden View", "Rain Shower"],
    },
    {
      title: "Cabana",
      price: 180,
      description: "Our signature A-frame cabana featuring custom wooden crafts and forest surroundings.",
      image: "/images/hero_bg.webp",
      features: ["Platform Bed", "Forest View", "Vinyl Player"],
    },
    {
      title: "Family Room with Balcony",
      price: 220,
      description: "Spacious family layout with a private elevated balcony opening to the forest canopy.",
      image: "/images/family_balcony.webp",
      features: ["2 Queen Beds", "Forest Canopy View", "Spacious Balcony"],
    },
    {
      title: "Romantic Cabin river view",
      price: 250,
      description: "A peaceful couples retreat with sweeping river views through floor-to-ceiling glass.",
      image: "/images/romantic_cabin.webp",
      features: ["King Bed", "River View", "Hot Tub access"],
    },
    {
      title: "Royal Cabin river view",
      price: 320,
      description: "Elevated design, premium sand-toned interiors, and stunning views of the river bank.",
      image: "/images/cabana_interior.webp",
      features: ["King Bed", "River View", "Premium Sound System"],
    },
    {
      title: "Royal Two-Bedroom Villa",
      price: 450,
      description: "The ultimate private retreat. Two master bedrooms, private stone terrace, and total seclusion.",
      image: "/images/royal_villa.webp",
      features: ["2 King Bedrooms", "Terrace & Forest View", "Private butler service"],
    },
  ];

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".stay-card");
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
    <section
      ref={containerRef}
      id="stays"
      className="relative w-full bg-softwhite py-24 sm:py-36 overflow-hidden border-t border-sand-200/50"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <span className="text-xs tracking-[0.25em] uppercase text-forest-700 font-semibold mb-4 block">
            Accommodation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-forest-900 tracking-tight leading-tight">
            Choose Your Stay.
          </h2>
          <p className="mt-4 text-sm sm:text-base font-light text-charcoal/70 leading-relaxed font-sans">
            Select from our range of luxury cabanas, cabins, and suites designed for deep rest and natural connection.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {stays.map((stay, idx) => (
            <div
              key={idx}
              className="stay-card group bg-sand-100 rounded-xl overflow-hidden shadow-lg border border-sand-200/30 flex flex-col justify-between"
            >
              {/* Image Header (Without absolute price badge) */}
              <div className="relative h-[240px] w-full overflow-hidden shrink-0">
                <img
                  src={stay.image}
                  alt={stay.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-forest-950/10 pointer-events-none" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Title & Price Next to Each Other */}
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-900 tracking-tight leading-tight group-hover:text-forest-700 transition-colors duration-300">
                      {stay.title}
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="text-xl font-serif font-bold text-forest-800">${stay.price}</span>
                      <span className="text-[10px] tracking-wider uppercase text-charcoal/50 block font-sans font-medium">per night</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-sans font-light text-charcoal/80 leading-relaxed">
                    {stay.description}
                  </p>
                </div>

                {/* Features List */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-forest-900/10">
                  {stay.features.map((feature, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-[10px] tracking-wider uppercase bg-forest-900/5 text-forest-800 px-2.5 py-1 rounded font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="pt-2">
                  <a
                    href="#pricing"
                    className="inline-flex w-full h-12 items-center justify-center border border-forest-900/25 text-xs tracking-[0.1em] uppercase font-semibold text-forest-900 bg-transparent hover:bg-forest-900 hover:text-softwhite transition-all duration-300 rounded"
                  >
                    Select Room
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
