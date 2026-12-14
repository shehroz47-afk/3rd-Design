// components/Speaking.tsx
"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger, gsap } from "@/lib/gsap";
import { SectionKicker } from "@/components/ui";

const TOPICS = [
  {
    title: "Diversity, Inclusion & Equity",
    copy: "Conversations that educate and challenge audiences on building real, lasting solutions across cultures and communities.",
  },
  {
    title: "The Principles of Kwanzaa",
    copy: "Using the seven principles as a framework for understanding heritage, unity, and purpose in everyday life.",
  },
  {
    title: "African American Storytelling",
    copy: "Genealogical research, personal experience, and performing arts combined to bring awareness and education about culture and history.",
  },
];

export default function Speaking() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>(".speaking-row, .speaking-intro");
    const triggers = Array.from(targets).map((t, i) =>
      ScrollTrigger.create({
        trigger: t,
        start: "top 90%",
        onEnter: () =>
          gsap.fromTo(
            t,
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.75, delay: (i % 4) * 0.07, ease: "power3.out" }
          ),
        once: true,
      })
    );
    return () => triggers.forEach((tr) => tr.kill());
  }, []);

  return (
    <section id="speaking" ref={ref} className="relative w-full bg-[#231F1C] py-32 sm:py-44">
      <div className="section-padding">
        <div className="speaking-intro grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <SectionKicker>Speaking & Engagement</SectionKicker>
            <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[1.05] text-[#F5EFE0]">
              Bringing the conversation
              <br />
              to your stage
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#C8C1B5] sm:text-lg lg:justify-self-end">
            Melyssa brings the same depth and candor from The Jali Podcast to
            live audiences — bridging differences between cultures while
            promoting tolerance, awareness, and education through the
            performing arts.
          </p>
        </div>

        <div className="mt-20 flex flex-col divide-y divide-[#F5EFE0]/10 border-y border-[#F5EFE0]/10">
          {TOPICS.map((topic, i) => (
            <div
              key={topic.title}
              className="speaking-row group grid grid-cols-1 gap-4 py-10 transition-colors hover:bg-[#E8C87A]/[0.03] sm:grid-cols-[80px_1fr] sm:gap-10"
            >
              <span className="font-serif text-2xl text-[#E8C87A]/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="max-w-xl">
                <h3 className="font-serif text-2xl text-[#F5EFE0] transition-colors group-hover:text-[#E8C87A]">
                  {topic.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C8C1B5] sm:text-base">{topic.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}