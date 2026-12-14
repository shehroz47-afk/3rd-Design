"use client";

import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

let lenisInstance: Lenis | null = null;

/**
 * Initializes Lenis smooth scrolling and syncs it with GSAP's ticker
 * so ScrollTrigger stays perfectly in step with scroll position.
 * Safe to call once; subsequent calls return the existing instance.
 */
export function initLenis(): Lenis {
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.2,
  });

  // Keep ScrollTrigger's cached positions live and in sync with every Lenis scroll tick
  lenisInstance.on("scroll", ScrollTrigger.update);

  // Drive Lenis off GSAP's own ticker (single source of truth, no duplicate raf loop)
  gsap.ticker.add((time: number) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Re-measure ScrollTrigger positions once fonts/images have actually
  // settled — otherwise trigger points get calculated against a
  // shorter page and cards fade in at the wrong scroll offset,
  // leaving blank gaps until you scroll further.
  if (typeof document !== "undefined" && document.fonts) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh());

  return lenisInstance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Smoothly scrolls to a section via Lenis. Accepts a selector
 * ("#hero", "#contact") or "body" to scroll to the very top.
 */
export function scrollToSection(target: string): void {
  const el = target === "body" ? document.body : document.querySelector(target);
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target === "body" ? 0 : (el as HTMLElement), {
      offset: 0,
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function destroyLenis(): void {
  lenisInstance?.destroy();
  lenisInstance = null;
}