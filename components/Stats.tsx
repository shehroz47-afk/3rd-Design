// components/Stats.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

const STATS = [
  { value: 100, suffix: "+", label: "Episodes Recorded" },
  { value: 50, suffix: "K+", label: "Listeners Reached" },
  { value: 7, suffix: "", label: "Principles of Kwanzaa" },
  { value: 5, suffix: "★", label: "Average Rating" },
];

export default function Stats() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stat-number").forEach((el) => {
        const target = Number(el.dataset.value);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
          onUpdate: () => (el.textContent = Math.floor(counter.val).toString()),
        });
      });
      gsap.from(".stat-item", {
        y: 26,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-[#1A1613] py-24">
      {/* faint branding texture — dark band variety, echoes Universe section */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <Image src="/images/bg.png" alt="" fill className="object-cover object-center" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1613] via-transparent to-[#1A1613]" />

      <div className="relative z-10 grid grid-cols-2 divide-x divide-y divide-[#FBF8F2]/10 border-y border-[#FBF8F2]/10 sm:grid-cols-4 sm:divide-y-0">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat-item px-8 py-14 text-center sm:text-left">
            <p className="font-serif text-[clamp(2.5rem,5.5vw,4rem)] font-medium text-[#E8C87A]">
              <span className="stat-number" data-value={stat.value}>0</span>
              {stat.suffix}
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-[#D8D2C4]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}