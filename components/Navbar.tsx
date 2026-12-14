// components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import { scrollToSection } from "@/lib/lenis";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Story", href: "#story" },
  { label: "Universe", href: "#universe" },
  { label: "Episodes", href: "#episodes" },
  { label: "Speaking", href: "#speaking" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
   <div className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6">
  <nav
    className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border transition-all duration-700 ${
      scrolled
        ? "border-[#231F1C]/10 bg-white/90 px-8 py-3.5 shadow-[0_8px_30px_rgba(35,31,28,0.12)] backdrop-blur-xl sm:px-10"
        : "border-white/15 bg-[#14100D]/40 px-8 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:px-10"
    }`}
  >
      
        <button onClick={() => scrollToSection("body")} className="group flex items-baseline gap-[2px]">
          <span className={`font-serif text-[1.5rem] tracking-[0.02em] transition-colors duration-500 ${scrolled ? "text-[#231F1C]" : "text-[#FBF8F2]"}`}>Jali</span>
          <span className="ml-2 text-[0.65rem] font-medium uppercase tracking-[0.35em] text-[#A9791F]">
            Podcast
          </span>
        </button>

        <ul className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => scrollToSection(link.href)}
                className={`relative text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full ${scrolled ? "text-[#5C564C] hover:text-[#8C1E23]" : "text-[#FBF8F2]/85 hover:text-[#E8C87A]"}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => scrollToSection("#episodes")}
          className="rounded-full border border-[#8C1E23] bg-[#8C1E23] px-6 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#FBF8F2] transition-all duration-500 hover:scale-105"
        >
          Listen Now
        </button>
    </nav>
    </div>
  );
}