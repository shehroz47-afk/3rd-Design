"use client";

import { useRef } from "react";

export default function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number; // kept for prop compatibility; unused in the elegant variant
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className={`tilt-card group transition-all duration-500 ease-out hover:-translate-y-1.5 ${className}`}
      style={{
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className="transition-shadow duration-500 group-hover:shadow-[0_20px_45px_-12px_rgba(35,31,28,0.18)]">
        {children}
      </div>
    </div>
  );
}