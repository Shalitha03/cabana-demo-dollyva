"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const preHeadingRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);

  const headlineText = "Escape to the Edge of Nature.";
  const bgImages = [
    "/images/hero_bg.webp",
    "/images/cabana_interior.webp",
    "/images/glass_walls.webp",
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-switch slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % bgImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [bgImages.length]);

  // Buttery-smooth GSAP slide cross-dissolve & breathing zoom
  useEffect(() => {
    const slides = slidesRef.current;
    if (!slides || slides.length === 0) return;

    slides.forEach((slide, idx) => {
      if (!slide) return;

      if (idx === activeIdx) {
        // Bring in the active slide
        gsap.killTweensOf(slide);
        
        // 1. Fade opacity in smoothly
        gsap.to(slide, {
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
        });

        // 2. Slow breathing scale-down (starts slightly zoomed-in)
        gsap.fromTo(
          slide,
          { scale: 1.08, filter: "brightness(0.65)" },
          {
            scale: 1.0,
            filter: "brightness(0.55)",
            duration: 5.5,
            ease: "power1.out",
          }
        );
      } else {
        // Fade out inactive slides slowly to create a rich cross-dissolve overlap
        gsap.killTweensOf(slide);
        gsap.to(slide, {
          opacity: 0,
          duration: 2.0,
          ease: "power2.out",
        });
      }
    });
  }, [activeIdx]);

  // Initial load text reveals
  useEffect(() => {
    const words = headlineRef.current?.querySelectorAll(".hero-word");
    
    gsap.set(preHeadingRef.current, { opacity: 0, y: 15 });
    if (words) gsap.set(words, { y: "100%" });
    gsap.set(subtextRef.current, { opacity: 0, y: 15 });
    gsap.set(ctaRef.current, { opacity: 0, scale: 0.95 });

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.to(
      preHeadingRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
      },
      "+=0.2"
    )
      .to(
        words || [],
        {
          y: "0%",
          duration: 1.5,
          stagger: 0.08,
        },
        "-=0.9"
      )
      .to(
        subtextRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
        },
        "-=0.8"
      )
      .to(
        ctaRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "back.out(1.5)",
        },
        "-=0.6"
      );
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev - 1 + bgImages.length) % bgImages.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % bgImages.length);
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-forest-950 text-softwhite"
    >
      {/* Background Images Container with independent absolute slides */}
      <div className="absolute inset-0 overflow-hidden">
        {bgImages.map((src, idx) => (
          <div
            key={src}
            ref={(el) => {
              slidesRef.current[idx] = el;
            }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-0"
            style={{ backgroundImage: `url('${src}')` }}
          />
        ))}
      </div>

      {/* Subtle overlay gradient to ensure readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/40 via-transparent to-forest-950/30 pointer-events-none" />

      {/* Manual Switcher - Left & Right Minimalist Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 md:left-8 z-20 text-softwhite/60 hover:text-softwhite transition-all duration-300 w-12 h-12 flex items-center justify-center border border-softwhite/10 hover:border-softwhite/30 rounded-full bg-forest-950/10 hover:bg-forest-950/30 backdrop-blur-xs select-none cursor-pointer"
        aria-label="Previous background image"
      >
        <span className="text-lg font-light leading-none -translate-x-[1px]">←</span>
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 md:right-8 z-20 text-softwhite/60 hover:text-softwhite transition-all duration-300 w-12 h-12 flex items-center justify-center border border-softwhite/10 hover:border-softwhite/30 rounded-full bg-forest-950/10 hover:bg-forest-950/30 backdrop-blur-xs select-none cursor-pointer"
        aria-label="Next background image"
      >
        <span className="text-lg font-light leading-none translate-x-[1px]">→</span>
      </button>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-6 max-w-4xl flex flex-col items-center select-none">
        <p
          ref={preHeadingRef}
          className="text-xs md:text-sm tracking-[0.3em] uppercase text-sand-200 font-medium mb-4"
        >
          Disconnect to Reconnect
        </p>

        <h1
          ref={headlineRef}
          className="text-4xl sm:text-5xl md:text-7xl font-nordin font-bold tracking-tight mb-6 leading-tight"
        >
          {headlineText.split(" ").map((word, idx, arr) => (
            <span
              key={idx}
              className="inline-block overflow-hidden py-1"
              style={{
                paddingLeft: "6px",
                paddingRight: "6px",
                marginLeft: "-6px",
                marginRight: idx === arr.length - 1 ? "-6px" : "calc(0.25em - 6px)",
              }}
            >
              <span className="inline-block hero-word">{word}</span>
            </span>
          ))}
        </h1>

        <p
          ref={subtextRef}
          className="text-base sm:text-lg md:text-xl font-sans text-softwhite/85 max-w-2xl font-light mb-10 leading-relaxed"
        >
          A private, luxury cabana experience designed for absolute tranquility.
        </p>

        <div ref={ctaRef}>
          <a
            href="#pricing"
            className="inline-flex h-14 items-center justify-center bg-sand-200 text-forest-950 font-sans text-sm tracking-[0.15em] uppercase font-semibold px-10 hover:bg-forest-900 hover:text-softwhite hover:scale-105 transition-all duration-300 shadow-lg border border-transparent"
          >
            Reserve on Booking.com
          </a>
        </div>
      </div>

      {/* Manual Switcher - Minimal Indicator Dots */}
      <div className="absolute bottom-8 right-6 md:right-12 z-20 flex gap-2.5">
        {bgImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
              idx === activeIdx ? "bg-sand-200 w-6" : "bg-softwhite/30 hover:bg-softwhite/60"
            }`}
            aria-label={`Switch to image slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Subtle bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60 animate-bounce">
        <span className="text-[10px] tracking-[0.25em] uppercase font-light text-softwhite/80">Scroll</span>
        <div className="w-[1px] h-8 bg-softwhite/40"></div>
      </div>
    </section>
  );
}
