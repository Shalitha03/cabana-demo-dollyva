"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headline = headlineRef.current;
    const links = linksRef.current;
    if (!headline || !links) return;

    gsap.fromTo(
      [headline, links],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <footer
      ref={footerRef}
      className="sticky bottom-0 z-0 w-full min-h-[350px] bg-forest-950 text-softwhite flex flex-col justify-between px-6 py-16 md:px-12 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl flex flex-col justify-between h-full space-y-12">
        {/* Large Bold Center Headline */}
        <div className="flex-1 flex items-center justify-center text-center py-8">
          <h2
            ref={headlineRef}
            className="text-4xl sm:text-5xl md:text-7xl font-serif text-sand-200 tracking-tight max-w-3xl leading-tight"
          >
            Ready to disappear for a while?
          </h2>
        </div>

        {/* Footer Links & Info */}
        <div
          ref={linksRef}
          className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-softwhite/10 pt-8 text-xs tracking-wider uppercase text-softwhite/60 font-light"
        >
          {/* Copyright / Email */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="font-sans">
              Contact:{" "}
              <a
                href="mailto:hello@auracabana.com"
                className="text-sand-200 hover:text-softwhite hover:underline transition-all"
              >
                hello@auracabana.com
              </a>
            </p>
            <p className="text-[10px] text-softwhite/40">
              © {new Date().getFullYear()} Hanthana Cabana. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a href="#" className="hover:text-sand-200 transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-sand-200 transition-colors">
              Privacy Policy
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-sand-200 transition-colors">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-sand-200 transition-colors">
              Facebook
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
