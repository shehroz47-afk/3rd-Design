// components/BrandBreak.tsx
"use client";

import Image from "next/image";

export default function BrandBreak() {
  return (
    <section className="relative flex h-[70vh] w-full items-center justify-center overflow-hidden sm:h-[85vh]">
      <Image
        src="/images/bg.png"
        alt=""
        fill
        className="object-cover"
        aria-hidden
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1613]/60 via-[#1A1613]/35 to-[#1A1613]/70" />
      <div className="relative z-10 max-w-3xl px-6 text-center">
        <span className="mb-6 block h-px w-16 mx-auto bg-gradient-to-r from-transparent via-[#E8C87A] to-transparent" />
        <p className="font-serif text-[clamp(1.85rem,4.5vw,3.75rem)] italic leading-tight text-[#FBF8F2]">
          "Storytelling is how we carry history forward — one conversation
          at a time."
        </p>
        <span className="mt-8 inline-block text-xs uppercase tracking-[0.35em] text-[#E8C87A]">
          Melyssa Barrett
        </span>
      </div>
    </section>
  );
}