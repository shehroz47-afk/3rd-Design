// components/PodcastUniverse.tsx
"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SectionKicker } from "@/components/ui";

const PLATFORMS = [
  { index: "01", name: "Apple Podcasts", href: "https://embed.podcasts.apple.com/us/podcast/the-jali-host-melyssa-barrett/id1534530322" },
  { index: "02", name: "Spotify", href: "https://open.spotify.com/show/64t64PatMVV9XFjln9adXE" },
  { index: "03", name: "iHeartRadio", href: "https://www.iheart.com/podcast/1323-the-jali-host-melyssa-bar-215990917/" },
];

const BAR_HEIGHTS = [40, 65, 30, 80, 50, 90, 35, 70, 45, 85, 55, 60];

function SoundWave() {
  return (
    <div className="flex h-14 items-end gap-1.5">
      {BAR_HEIGHTS.map((h, i) => (
        <span
          key={i}
          className="wave-bar w-1.5 rounded-full bg-[#E8C87A]"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

export default function PodcastUniverse() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".wave-bar", {
        scaleY: () => gsap.utils.random(0.4, 1.1),
        transformOrigin: "bottom",
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.08, repeat: -1 },
        ease: "sine.inOut",
      });

      gsap.from(".universe-heading", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });

      gsap.utils.toArray<HTMLElement>(".platform-row").forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 90%",
          onEnter: () =>
            gsap.fromTo(
              row,
              { opacity: 0, x: -28 },
              { opacity: 1, x: 0, duration: 0.8, delay: i * 0.1, ease: "power3.out" }
            ),
          once: true,
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="universe"
      className="relative w-full overflow-hidden bg-[#1A1613] py-32 sm:py-44"
    >
      {/* dark section — mirrors the hero's mood, breaks the rhythm of light sections */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(232,200,122,0.06)_0%,transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_100%,rgba(140,30,35,0.08)_0%,transparent_55%)]" />

      <div className="section-padding relative z-10 flex flex-col gap-16">
        <div className="universe-heading flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionKicker light>Podcast Universe</SectionKicker>
            <h2 className="font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] text-[#FBF8F2]">
              Listen wherever the
              <br />
              conversation finds you
            </h2>
          </div>
          <SoundWave />
        </div>

        {/* Full-width platform rows with numbered index — Bentley-style confident type */}
        <div className="flex flex-col divide-y divide-[#FBF8F2]/10 border-y border-[#FBF8F2]/10">
          {PLATFORMS.map((platform) => (
            <a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="platform-row group flex items-center gap-6 py-9 transition-colors hover:bg-[#E8C87A]/[0.04] sm:gap-10"
            >
              <span className="font-serif text-sm text-[#E8C87A]/70 sm:text-base">
                {platform.index}
              </span>
              <span className="font-serif text-2xl text-[#FBF8F2] transition-colors group-hover:text-[#E8C87A] sm:text-4xl">
                {platform.name}
              </span>
              <span className="ml-auto flex items-center gap-3 text-xs uppercase tracking-widest text-[#D8D2C4]/70 transition-colors group-hover:text-[#E8C87A]">
                Listen Now
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}