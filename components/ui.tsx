// components/ui.tsx
"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/* ---------------- Magnetic Button ---------------- */

type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "gold" | "crimson" | "ghost";
};

export function MagneticButton({
  children,
  className,
  variant = "gold",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: x * 0.2, y: y * 0.2, duration: 0.5, ease: "power3.out" });
  };

  const handleLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
  };

  const styles = {
    gold: "bg-[#A9791F] text-[#FBF8F2] shadow-[0_8px_24px_-6px_rgba(169,121,31,0.5)] hover:shadow-[0_10px_30px_-4px_rgba(169,121,31,0.6)] hover:bg-[#96691A]",
    crimson:
      "border border-[#8C1E23]/40 bg-[#8C1E23]/5 text-[#231F1C] hover:bg-[#8C1E23]/10 hover:border-[#8C1E23]/60",
    ghost:
      "border border-black/10 text-[#5C564C] hover:border-[#A9791F]/50 hover:text-[#231F1C] hover:bg-[#A9791F]/5",
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "magnetic-btn relative overflow-hidden rounded-full px-8 py-3.5 text-sm font-medium tracking-wide transition-all duration-300",
        styles[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}

/* ---------------- Section Kicker (supports light-on-dark) ---------------- */

export function SectionKicker({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={cn(
        "mb-4 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em]",
        light ? "text-[#E8C87A]" : "text-[#A9791F]"
      )}
    >
      <span
        className={cn(
          "h-px w-8 bg-gradient-to-r to-transparent",
          light ? "from-[#E8C87A]" : "from-[#A9791F]"
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  children,
  className,
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <h2
      className={cn(
        "font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.05]",
        light ? "text-[#FBF8F2]" : "text-[#231F1C]",
        className
      )}
    >
      {children}
    </h2>
  );
}

/* ---------------- Glass Card ---------------- */

export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-3xl border border-black/5 bg-white/70 backdrop-blur-xl",
        "shadow-[0_8px_30px_rgba(35,31,28,0.06)] transition-all duration-500",
        "hover:-translate-y-1 hover:border-[#A9791F]/30 hover:shadow-[0_16px_40px_rgba(35,31,28,0.1)]",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ---------------- Ambient Glow ---------------- */

export function AmbientGlow({
  className,
  color = "gold",
}: {
  className?: string;
  color?: "gold" | "crimson";
}) {
  const bg =
    color === "gold"
      ? "bg-[radial-gradient(circle,rgba(169,121,31,0.14)_0%,transparent_72%)]"
      : "bg-[radial-gradient(circle,rgba(140,30,35,0.10)_0%,transparent_72%)]";
  return (
    <div
      aria-hidden
      className={cn(
        "animate-drift-slow pointer-events-none absolute rounded-full blur-3xl",
        bg,
        className
      )}
    />
  );
}