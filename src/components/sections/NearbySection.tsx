"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function NearbySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const landmarks = [
    {
      name: "Temple of the Sacred Tooth Relic",
      distance: "15 mins drive",
      type: "Cultural Heritage",
      description: "Sri Lanka's most important Buddhist shrine, housing the sacred tooth relic of the Buddha inside Kandy's royal palace complex.",
    },
    {
      name: "Kandy Lake",
      distance: "12 mins drive",
      type: "Nature Scenic Walk",
      description: "A peaceful, artificial lake built in 1807 by the last king of Sri Lanka. Perfect for calm evening strolls under shade trees.",
    },
    {
      name: "Royal Botanical Gardens Peradeniya",
      distance: "25 mins drive",
      type: "Botanical Forest",
      description: "Renowned for its collection of orchids, giant bamboo, and avenue of double coconuts, spanning over 147 acres of lush plant life.",
    },
    {
      name: "Bahirawakanda Buddha Statue",
      distance: "18 mins drive",
      type: "Religious Landmark",
      description: "An impressive 88-foot tall seated Buddha statue overlooking Kandy city, offering panoramic mountain views from its hillcrest.",
    },
    {
      name: "Udawatte Kele Forest Sanctuary",
      distance: "10 mins drive",
      type: "Eco Sanctuary",
      description: "A historic rain forest sanctuary once reserved as a pleasure garden for Kandy's royalty. Excellent for bird watching and hiking.",
    },
    {
      name: "Ceylon Tea Museum",
      distance: "20 mins drive",
      type: "Historical Exhibit",
      description: "Housed in a 1925 vintage tea factory, showcasing early machinery, tea cultivation history, and tasting rooms overlooking tea hills.",
    },
  ];

  useEffect(() => {
    const items = gridRef.current?.querySelectorAll(".landmark-card");
    if (!items) return;

    gsap.fromTo(
      items,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.1,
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
      id="nearby"
      className="relative w-full bg-softwhite py-24 sm:py-36 overflow-hidden border-t border-sand-200/50"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <span className="text-xs tracking-[0.25em] uppercase text-forest-700 font-semibold mb-4 block">
            Local Guide
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-forest-900 tracking-tight leading-tight">
            Things to Do Nearby.
          </h2>
          <p className="mt-4 text-sm sm:text-base font-light text-charcoal/70 leading-relaxed font-sans">
            Explore the rich cultural history and natural beauty of Kandy, Sri Lanka. Real local attractions situated just a short drive from the estate.
          </p>
        </div>

        {/* Landmarks Alternating Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {landmarks.map((item, idx) => {
            const isDark = idx % 2 === 1;
            return (
              <div
                key={idx}
                className={`landmark-card p-8 sm:p-10 rounded-2xl border flex flex-col justify-between space-y-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden ${
                  isDark
                    ? "bg-forest-900 text-softwhite border-forest-950/20"
                    : "bg-[#ebdcc9] text-forest-950 border-sand-300/40"
                }`}
              >
                {/* Large Background Index Number */}
                <div
                  className={`absolute right-6 top-4 font-serif text-7xl font-bold opacity-[0.07] select-none transition-transform duration-700 group-hover:scale-110 ${
                    isDark ? "text-softwhite" : "text-forest-950"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </div>

                <div className="space-y-6 relative z-10">
                  <div className="flex justify-between items-center gap-4">
                    <span
                      className={`text-[9px] tracking-wider uppercase font-semibold px-2.5 py-1 rounded ${
                        isDark ? "bg-softwhite/10 text-sand-200" : "bg-forest-900/10 text-forest-800"
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="text-xs font-light font-sans opacity-70">
                      {item.distance}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold tracking-tight leading-snug">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm font-sans font-light leading-relaxed opacity-85">
                    {item.description}
                  </p>
                </div>

                {/* Bottom link */}
                <div
                  className={`pt-4 border-t flex items-center justify-between text-xs tracking-wider font-semibold font-sans relative z-10 ${
                    isDark ? "border-softwhite/10 text-sand-200" : "border-forest-950/10 text-forest-900"
                  }`}
                >
                  <span>Explore Location</span>
                  <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
