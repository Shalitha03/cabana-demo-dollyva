"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Heading animation: fade-in and translate slightly on Y-axis
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Body text fade-in
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Parallax effect on the portrait image
    gsap.fromTo(
      imageRef.current,
      { yPercent: -15 },
      {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: imageWrapperRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative w-full bg-softwhite py-24 sm:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs tracking-[0.25em] uppercase text-forest-700 font-semibold mb-6">
              The Philosophy
            </span>
            <h2
              ref={headingRef}
              className="text-3xl sm:text-4xl md:text-5xl font-serif text-forest-900 tracking-tight leading-tight mb-8"
            >
              Where Minimalist Luxury Meets Untamed Wilderness.
            </h2>
            <div ref={textRef} className="space-y-6 text-charcoal/80 font-sans leading-relaxed text-base md:text-lg font-light">
              <p>
                Hanthana Cabana was built on a simple premise: nature shouldn't be viewed
                through a window; it should be felt.
              </p>
              <p>
                Crafted with sustainable materials and designed to blur the lines
                between indoors and out, every inch of this space is curated for your
                peace of mind.
              </p>
            </div>
          </div>

          {/* Right Column: Tall portrait image with parallax container */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              ref={imageWrapperRef}
              className="relative w-full max-w-md h-[550px] sm:h-[650px] overflow-hidden shadow-2xl border border-sand-200/30"
            >
              {/* Scaled-up image to allow for parallax movement without showing empty bounds */}
              <img
                ref={imageRef}
                src="/images/cabana_interior.webp"
                alt="Minimalist Cabana Interior"
                className="absolute inset-0 w-full h-[130%] object-cover"
              />
              <div className="absolute inset-0 bg-forest-950/10 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
