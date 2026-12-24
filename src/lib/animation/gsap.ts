"use client";

/**
 * Lazy-loaded GSAP + ScrollTrigger utility.
 * Keeps heavy animation libraries out of the initial critical bundle
 * and ensures safe cleanup & reduced-motion handling.
 */
export async function loadGsapWithScrollTrigger() {
  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  gsap.registerPlugin(ScrollTrigger);

  return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
