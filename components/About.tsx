// components/About.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SectionKicker } from "@/components/ui";

const DETAILS = [
  { index: "01", label: "Focus", value: "Diversity, Inclusion & Equity" },
  { index: "02", label: "Framework", value: "The Principles of Kwanzaa" },
  { index: "03", label: "Format", value: "Weekly Guest Conversations" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".about-heading", {
        opacity: 0,
        y: 34,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 78%" },
      });
      gsap.from(".about-copy", {
        opacity: 0,
        y: 22,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 78%" },
      });
      gsap.utils.toArray<HTMLElement>(".about-detail").forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 90%",
          onEnter: () =>
            gsap.fromTo(
              item,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: "power3.out" }
            ),
          once: true,
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="relative w-full overflow-hidden bg-[#FBF8F2] py-32 sm:py-44">
      {/* faint branding texture, barely-there — luxury restraint, not decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-full w-[55%] opacity-[0.04]">
        <Image src="/images/bg.png" alt="" fill className="object-cover object-left" />
      </div>

      <div className="section-padding relative z-10">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-32">
          {/* Left: kicker + heading, pinned to top */}
          <div className="about-heading">
            <SectionKicker>About The Podcast</SectionKicker>
            <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[1.06] text-[#231F1C]">
              Educating through
              <br />
              diversity, <span className="italic text-[#8C1E23]">inclusion</span>
              <br />
              &amp; equity
            </h2>
          </div>

          {/* Right: copy + numbered detail list */}
<div className="flex flex-col items-start pt-3 pl-6 lg:pl-12">
            <p className="about-copy max-w-xl text-base leading-relaxed text-[#5C564C] sm:text-lg">
              The Jali Podcast is focused on educating others about diversity
              and inclusion while using the principles of Kwanzaa. Each week,
              host Melyssa Barrett sits down with a guest who has something
              special to share, or who is actively building solutions in
              this space.
            </p>

            <div className="mt-16 flex w-full flex-col divide-y divide-[#231F1C]/10 border-y border-[#231F1C]/10">
              {DETAILS.map((d) => (
                <div
                  key={d.label}
                  className="about-detail group grid grid-cols-[2rem_7rem_1fr] items-center gap-6 py-6 transition-colors hover:bg-[#8C1E23]/[0.03] sm:grid-cols-[2rem_8rem_1fr]"
                >
                  <span className="font-serif text-sm text-[#E8C87A]">{d.index}</span>
                  <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#A9791F]">
                    {d.label}
                  </span>
                  <span className="text-left font-serif text-lg text-[#231F1C] sm:text-xl">
                    {d.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}