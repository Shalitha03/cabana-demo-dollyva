"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function PricingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reviewsWrapperRef = useRef<HTMLDivElement>(null);
  const reviewCardRef = useRef<HTMLDivElement>(null);

  const bookingUrl = "https://www.booking.com/index.en-gb.html?aid=304142&label=gen173nr-10CAEoggI46AdIM1gEaIUBiAEBmAEzuAEXyAEV2AED6AEB-AEBiAIBqAIBuAKcyrLSBsACAdICJGY1ODQ4M2Q2LTRiNGMtNDUyNy1hZmRiLTJmYjRiMGEyNzYzY9gCAeACAQ";

  const testimonials = [
    {
      quote: "An absolute masterpiece of design. Sleeping behind glass walls and waking up to the mist of Hanthana mountains was unforgettable. No Wi-Fi was the best gift we could give ourselves.",
      author: "Sarah & Marc",
      location: "London, UK",
    },
    {
      quote: "Hanthana Cabana is a true sanctuary. The outdoor rain shower and the steaming stone plunge pool overlooking the valley are pure luxury. Peaceful and extremely restorative.",
      author: "Elena",
      location: "Berlin, Germany",
    },
    {
      quote: "A perfect blend of minimalist elegance and untamed wilderness. The artisan breakfast basket was delicious, and the vinyl records collection had amazing selections.",
      author: "Devinda",
      location: "Colombo, Sri Lanka",
    },
  ];

  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  // Auto-switch testimonials in an endless loop every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // GSAP animation for transition between reviews
  useEffect(() => {
    const card = reviewCardRef.current;
    if (!card) return;

    gsap.fromTo(
      card,
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power2.out",
      }
    );
  }, [activeReviewIdx]);

  useEffect(() => {
    // Staggered ScrollTrigger animations for entering the viewport
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(
      card,
      { opacity: 0, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    const reviewsWrapper = reviewsWrapperRef.current;
    if (reviewsWrapper) {
      gsap.fromTo(
        reviewsWrapper,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: reviewsWrapper,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  const handlePrevReview = () => {
    setActiveReviewIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      ref={containerRef}
      id="pricing"
      className="relative w-full bg-sand-100 py-24 sm:py-36 overflow-hidden flex flex-col items-center justify-center border-t border-sand-200/50"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('/images/hero_bg.webp')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
      
      <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center">
        
        {/* Redesigned Premium Invitation-Style Card */}
        <div
          ref={cardRef}
          className="w-full bg-[#ebdcc9] text-forest-950 p-1 sm:p-2 rounded-3xl shadow-[0_30px_70px_rgba(21,42,30,0.12)] border border-sand-300/40"
        >
          {/* Inset Decorative Double-Line Border */}
          <div className="border border-forest-900/15 rounded-[22px] px-6 py-12 sm:px-16 sm:py-16 flex flex-col items-center text-center space-y-8 relative overflow-hidden">
            {/* Top decorative branch SVG */}
            <div className="text-forest-900/30 w-8 h-8 select-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253" />
              </svg>
            </div>

            <span className="text-xs tracking-[0.3em] uppercase text-forest-800 font-bold">
              Rates & Booking
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-forest-950 tracking-tight leading-tight max-w-xl">
              Your Private Escape Awaits.
            </h2>
            
            <div className="py-2 flex flex-col items-center">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-sans tracking-wide uppercase text-forest-800/70 font-semibold">From</span>
                <span className="text-5xl sm:text-6xl font-serif font-extrabold text-forest-950 tracking-tight">
                  $150
                </span>
              </div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-forest-800 font-bold mt-2">
                per night
              </span>
            </div>

            {/* Structured Inclusions Checklist */}
            <div className="w-full max-w-lg border-y border-forest-900/10 py-6 text-sm font-light text-forest-900/95 flex flex-col items-center space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-800 shrink-0" />
                <p>Complimentary artisan breakfast basket</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-800 shrink-0" />
                <p>Unlimited firewood supply</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-800 shrink-0" />
                <p>Exclusive access to the surrounding 5-acre estate</p>
              </div>
            </div>

            <div className="text-[10px] tracking-[0.1em] font-sans text-forest-800/80 uppercase font-semibold">
              * Minimum 2-night stay required on weekends
            </div>

            <div className="pt-4 w-full max-w-md">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full h-14 items-center justify-center bg-forest-900 text-softwhite font-sans text-sm tracking-[0.15em] uppercase font-semibold px-10 hover:bg-forest-950 hover:scale-103 transition-all duration-300 shadow-md rounded-lg"
              >
                Secure Your Dates on Booking.com
              </a>
            </div>
          </div>
        </div>

        {/* Testimonials Header */}
        <div ref={reviewsWrapperRef} className="mt-28 w-full flex flex-col items-center">
          <div className="mb-12 text-center max-w-2xl">
            <span className="text-xs tracking-[0.25em] uppercase text-forest-700 font-semibold mb-4 block">
              Guest Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-forest-900 tracking-tight">
              Verified Experiences.
            </h2>
          </div>

          {/* Endless Loop Single Testimonial Deck */}
          <div className="relative w-full max-w-3xl min-h-[260px] md:min-h-[220px] flex flex-col justify-between items-center text-center px-12 py-10 bg-[#ebdcc9]/30 rounded-2xl border border-sand-300/30 shadow-md group">
            
            {/* Left / Right Chevron Controls */}
            <button
              onClick={handlePrevReview}
              className="absolute left-2 text-forest-900/40 hover:text-forest-900 transition-colors w-10 h-10 flex items-center justify-center text-lg select-none cursor-pointer"
              aria-label="Previous review"
            >
              ‹
            </button>
            <button
              onClick={handleNextReview}
              className="absolute right-2 text-forest-900/40 hover:text-forest-900 transition-colors w-10 h-10 flex items-center justify-center text-lg select-none cursor-pointer"
              aria-label="Next review"
            >
              ›
            </button>

            {/* Testimonial Content (GSAP animated) */}
            <div ref={reviewCardRef} className="w-full flex flex-col items-center space-y-6">
              {/* Star Rating */}
              <div className="flex text-forest-800 gap-1 text-sm select-none">
                {"★★★★★".split("").map((star, sIdx) => (
                  <span key={sIdx}>{star}</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-base sm:text-lg font-serif italic text-forest-950 leading-relaxed max-w-2xl">
                "{testimonials[activeReviewIdx].quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-2 text-xs tracking-wider uppercase font-semibold text-forest-900 font-sans">
                <span>{testimonials[activeReviewIdx].author}</span>
                <span className="w-1.5 h-[1px] bg-forest-900/30" />
                <span className="text-charcoal/50 font-medium">{testimonials[activeReviewIdx].location}</span>
              </div>
            </div>

            {/* Indicator Dots */}
            <div className="flex gap-2.5 mt-8 select-none">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReviewIdx(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeReviewIdx ? "bg-forest-900 w-5" : "bg-forest-900/20 hover:bg-forest-900/40"
                  }`}
                  aria-label={`Switch to review ${idx + 1}`}
                />
              ))}
            </div>

          </div>
        </div>
        
      </div>
    </section>
  );
}
