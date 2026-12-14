// components/Hero.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { initLenis, scrollToSection } from "@/lib/lenis";
import { MagneticButton } from "@/components/ui";

const TAGS = ["Diversity", "Inclusion", "Equity", "Kwanzaa"];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initLenis();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(".hero-kicker", { y: 14, opacity: 0, duration: 0.6, ease: "power3.out" })
        .from(".hero-wordmark", { y: "40%", opacity: 0, duration: 1, ease: "power4.out" }, "-=0.25")
        .from(".hero-sub", { y: 16, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(".hero-tags span", { y: 10, opacity: 0, stagger: 0.05, duration: 0.4 }, "-=0.4")
        .from(".hero-cta", { y: 16, opacity: 0, duration: 0.6 }, "-=0.35")
        .from(portraitRef.current, { opacity: 0, scale: 1.06, duration: 1.2, ease: "power3.out" }, "-=0.9");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex w-full flex-col overflow-hidden bg-[#FBF8F2]"
    >
     {/* bg.png as the hero atmosphere, darkened with an overlay */}
<div className="absolute inset-0">
  <Image src="/images/bg.png" alt="" fill priority className="object-cover object-center" />
</div>
<div className="absolute inset-0 bg-[#231F1C]/45" />
<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(169,121,31,0.12)_0%,transparent_50%)]" />
<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_100%,rgba(0,0,0,0.25)_0%,transparent_55%)]" />

      {/* Ghost glyph — quiet branding texture behind the portrait */}
      <div className="hero-glyph pointer-events-none absolute -right-[6vw] top-1/2 -translate-y-1/2 select-none font-serif text-[38vw] italic leading-none text-[#A9791F]/[0.06] sm:text-[28vw] lg:text-[22vw]">
        J
      </div>

      {/* Content — sized to itself, no forced viewport height */}
      <div className="section-padding relative z-10 grid w-full grid-cols-1 items-center gap-10 pb-16 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-20 lg:pt-32">
        {/* Copy column */}
        <div className="order-2 lg:order-1">
          {/* Hosted by — big, bold, eye-catching statement */}
          <p className="hero-kicker mb-0 flex items-center gap-4 font-serif text-[clamp(1.6rem,3vw,2.4rem)] italic tracking-wide text-[#E8C87A]">
  <span className="h-px w-12 bg-[#E8C87A]/50" />
  Hosted by <span className="not-italic font-semibold text-[#FBF8F2]">Melyssa Barrett</span>
</p>
        {/* jali.png — cropped to trim the transparent top padding, but full logo intact */}
<div className="hero-wordmark relative -ml-1 -mt-2 h-[220px] w-full max-w-[820px] overflow-hidden sm:h-[260px] lg:h-[300px]">
  <div className="absolute left-0 top-1/2 h-[200%] w-full -translate-y-[50%]">
    <Image
      src="/images/jali.png"
      alt="The Jali Podcast"
      fill
      priority
      className="object-contain object-left"
    />
  </div>
</div>

          <p className="hero-sub mt-3 max-w-lg text-base leading-relaxed text-[#D8D2C4] sm:text-lg">
            A weekly conversation around diversity, inclusion, and equity —
            exploring African American history and culture through the
            principles of Kwanzaa.
          </p>

          <div className="hero-tags mt-5 flex flex-wrap gap-3">
            {TAGS.map((tag) => (
              <span
  key={tag}
  className="rounded-full border border-[#FBF8F2]/20 px-4 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#D8D2C4]"
>
                {tag}
              </span>
            ))}
          </div>

          <div className="hero-cta mt-7 flex flex-wrap items-center gap-5">
            <MagneticButton variant="gold" onClick={() => scrollToSection("#episodes")}>
              Listen to Episodes
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => scrollToSection("#story")}>
              Our Story
            </MagneticButton>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative order-1 flex justify-center lg:order-2 lg:justify-end">
<div
  ref={portraitRef}
  className="relative aspect-[4/5] w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[440px]"
>
  {/* Ambient glow behind the card */}
  <div className="absolute -inset-6 rounded-[2.25rem] bg-gradient-to-t from-[#A9791F]/30 via-[#E8C87A]/18 to-transparent blur-3xl" />

  {/* Detached hairline frame — sits offset behind the card for depth */}
  <div className="absolute -inset-3 rounded-[1.75rem] border border-[#E8C87A]/40" />

  {/* Main card */}
  <div className="relative h-full w-full rounded-[1.5rem] bg-[#F3E9D2] p-3 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.5)] ring-1 ring-[#E8C87A]/25">
    {/* Subtle textured pattern inside the cream mat, not flat */}
    <div
      className="absolute inset-3 rounded-[1rem] opacity-[0.06]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #8C1E23 0px, transparent 1px, transparent 6px)",
      }}
    />

    <div className="relative h-full w-full overflow-hidden rounded-[1rem]">
      <Image
        src="/images/melyssa.png"
        alt="Melyssa Barrett, host of The Jali Podcast"
        fill
        priority
        className="object-cover object-top"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#231F1C]/20 to-transparent" />

      {/* Corner accent mark — small gold bracket, top-left */}
      <div className="absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-[#E8C87A]/70 rounded-tl-md" />
      {/* Corner accent mark — bottom-right, mirrored */}
      <div className="absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-[#E8C87A]/70 rounded-br-md" />
    </div>

    {/* Floating "On Air" style badge, bottom-left, overlapping the card edge */}
    <div className="absolute -bottom-4 left-6 flex items-center gap-2 rounded-full bg-[#8C1E23] px-4 py-2 shadow-[0_10px_25px_-6px_rgba(140,30,35,0.5)]">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E8C87A]" />
      <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[#FBF8F2]">
        Host
      </span>
    </div>
  </div>
</div>
      </div>

      {/* Close content grid */}
    </div>

      {/* Bottom strip — directly follows content, no gap before it */}
      <div className="hero-strip relative z-10 border-t border-[#FBF8F2]/15">
  <div className="section-padding flex flex-col items-center gap-2 py-4 sm:flex-row sm:justify-between">
    <span className="text-xs uppercase tracking-[0.3em] text-[#D8D2C4]">
      New episodes weekly
    </span>
    <span className="text-xs uppercase tracking-[0.3em] text-[#D8D2C4]">
      Apple Podcasts · Spotify · iHeartRadio
    </span>
  </div>
</div>
    </section>
  );
}