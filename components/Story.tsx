// components/Story.tsx
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { SectionKicker } from "@/components/ui";

const PARAGRAPHS = [
  "Although storytelling is well versed in the history of many cultures, we specialize in African American history. Genealogical research, personal experience, superior communication, and performing arts skills combine to bring the audience a sense of awareness and education about people and culture.",
  "The contribution of African and African American history has played a significant role in America. In an effort to promote diversity and education of the African American experience, Jali Enterprises seeks to influence others by bridging differences between cultures while promoting tolerance.",
  "Adults and children from many cultures and nationalities have only heard select segments of African and African American history. The Jali Podcast seeks to expand the dialogue, educate, and culture people about the contributions of Africans throughout the world.",
];

export default function Story() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".story-para").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 32,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      gsap.from(".story-mark", {
        opacity: 0,
        x: -44,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="story" className="relative w-full bg-white">
      <div className="grid w-full grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
        {/* Left: sticky oversized mark, dark charcoal, matches hero mood */}
        <div className="relative flex items-start justify-start bg-[#1A1613] px-8 py-20 sm:px-14 lg:sticky lg:top-0 lg:h-screen lg:items-center lg:py-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(232,200,122,0.08)_0%,transparent_55%)]" />
          <div className="story-mark relative z-10">
            <SectionKicker>Our Story</SectionKicker>
            <p className="font-serif text-[clamp(3rem,9vw,7rem)] italic leading-[0.95] text-[#FBF8F2]">
              A tradition
              <br />
              carried
              <br />
              <span className="text-[#E8C87A]">forward.</span>
            </p>
          </div>
        </div>

        {/* Right: full-width running text, generous rhythm, no card/box */}
        <div className="flex flex-col justify-center gap-14 px-8 py-24 sm:px-14 lg:px-24">
          {PARAGRAPHS.map((p, i) => (
            <p
              key={i}
              className="story-para max-w-2xl text-[clamp(1.05rem,1.6vw,1.35rem)] leading-relaxed text-[#3A352F]"
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}