"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "bg-softwhite/95 backdrop-blur-md border-b border-sand-200/50 py-4 shadow-sm text-charcoal"
          : "bg-transparent py-6 border-b border-transparent text-softwhite"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12 relative z-50">
        {/* Logo */}
        <a
          href="#top"
          className={`text-lg font-serif tracking-[0.2em] font-semibold transition-colors duration-500 uppercase ${
            isScrolled ? "text-forest-900" : "text-softwhite"
          }`}
        >
          Hanthana Cabana
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.15em] uppercase font-medium">
          <a
            className={`transition-colors duration-500 ${
              isScrolled ? "text-charcoal/80 hover:text-forest-700" : "text-softwhite/90 hover:text-sand-200"
            }`}
            href="#philosophy"
          >
            Philosophy
          </a>
          <a
            className={`transition-colors duration-500 ${
              isScrolled ? "text-charcoal/80 hover:text-forest-700" : "text-softwhite/90 hover:text-sand-200"
            }`}
            href="#stays"
          >
            Stays
          </a>
          <a
            className={`transition-colors duration-500 ${
              isScrolled ? "text-charcoal/80 hover:text-forest-700" : "text-softwhite/90 hover:text-sand-200"
            }`}
            href="#experience"
          >
            Experience
          </a>
          <a
            className={`transition-colors duration-500 ${
              isScrolled ? "text-charcoal/80 hover:text-forest-700" : "text-softwhite/90 hover:text-sand-200"
            }`}
            href="#location"
          >
            Location
          </a>
          <a
            className={`transition-colors duration-500 ${
              isScrolled ? "text-charcoal/80 hover:text-forest-700" : "text-softwhite/90 hover:text-sand-200"
            }`}
            href="#pricing"
          >
            Pricing
          </a>
        </nav>

        {/* Desktop Action Button */}
        <div className="hidden md:block">
          <a
            href="#pricing"
            className={`inline-flex h-10 items-center justify-center border px-6 text-xs tracking-[0.1em] uppercase font-medium transition-all duration-500 ${
              isScrolled
                ? "border-forest-900/30 text-forest-900 hover:bg-forest-900 hover:text-softwhite"
                : "border-softwhite/30 text-softwhite hover:bg-softwhite hover:text-forest-950"
            }`}
          >
            Reserve
          </a>
        </div>

        {/* Mobile Menu Button - Hamburger icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden flex flex-col justify-center items-center w-8 h-8 focus:outline-none cursor-pointer transition-colors duration-500 ${
            isScrolled ? "text-forest-900" : "text-softwhite"
          }`}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5 w-6">
            <span
              className={`block h-[2px] w-full bg-current transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[8px]" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-full bg-current transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-full bg-current transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[8px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer menu */}
      <div
        className={`absolute top-full left-0 w-full bg-[#f8f7f4]/98 border-b border-sand-200/50 shadow-2xl transition-all duration-500 origin-top overflow-hidden md:hidden z-40 ${
          isOpen
            ? "opacity-100 scale-y-100 max-h-[420px] py-8 px-6"
            : "opacity-0 scale-y-0 max-h-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-6 text-xs tracking-[0.2em] uppercase font-semibold text-forest-900 text-center">
          <a
            onClick={() => setIsOpen(false)}
            className="hover:text-forest-700 transition-colors py-1.5"
            href="#philosophy"
          >
            Philosophy
          </a>
          <a
            onClick={() => setIsOpen(false)}
            className="hover:text-forest-700 transition-colors py-1.5"
            href="#stays"
          >
            Stays
          </a>
          <a
            onClick={() => setIsOpen(false)}
            className="hover:text-forest-700 transition-colors py-1.5"
            href="#experience"
          >
            Experience
          </a>
          <a
            onClick={() => setIsOpen(false)}
            className="hover:text-forest-700 transition-colors py-1.5"
            href="#location"
          >
            Location
          </a>
          <a
            onClick={() => setIsOpen(false)}
            className="hover:text-forest-700 transition-colors py-1.5"
            href="#pricing"
          >
            Pricing
          </a>
          <div className="pt-2 px-4">
            <a
              onClick={() => setIsOpen(false)}
              href="#pricing"
              className="inline-flex w-full h-12 items-center justify-center border border-forest-900/30 text-xs tracking-[0.1em] uppercase font-bold text-forest-900 hover:bg-forest-900 hover:text-softwhite transition-all duration-300"
            >
              Reserve
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
