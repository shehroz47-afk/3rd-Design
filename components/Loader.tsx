// components/Loader.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { initLenis } from "@/lib/lenis";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        const cleanupLenis = initLenis();
        gsap.to(wrapRef.current, {
          yPercent: -100,
          duration: 1,
          ease: "power4.inOut",
          delay: 0.25,
          onComplete: () => setDone(true),
        });
        return cleanupLenis;
      },
    });

    tl.to(
      { val: 0 },
      {
        val: 100,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: function () {
          setProgress(Math.round(this.targets()[0].val));
        },
      }
    );

    // jali.png as the actual reveal moment — large wordmark, not a tiny badge
    gsap.fromTo(
      wordmarkRef.current,
      { opacity: 0, y: 14, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }
    );

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (barRef.current) {
      gsap.to(barRef.current, { width: `${progress}%`, duration: 0.3, ease: "power1.out" });
    }
  }, [progress]);

  if (done) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[9998] flex flex-col items-center justify-center overflow-hidden bg-[#1A1613]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(232,200,122,0.08)_0%,transparent_60%)]" />

      <div
        ref={wordmarkRef}
        className="relative w-full max-w-[420px] px-10 sm:max-w-[520px]"
      >
        <Image
          src="/images/jali.png"
          alt="The Jali Podcast"
          width={1000}
          height={340}
          priority
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="relative mt-10 flex flex-col items-center gap-4">
        <span className="font-serif text-xs uppercase tracking-[0.4em] text-[#D8D2C4]">
          Hosted by Melyssa Barrett
        </span>
        <div className="h-[2px] w-56 overflow-hidden rounded-full bg-[#FBF8F2]/10">
          <div ref={barRef} className="h-full w-0 rounded-full bg-[#E8C87A]" />
        </div>
        <span className="font-sans text-xs tracking-[0.2em] text-[#E8C87A] tabular-nums">
          {progress}%
        </span>
      </div>
    </div>
  );
}