"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

interface MotionProviderProps {
  children: ReactNode;
  /** Enable Lenis smooth scrolling when reduced motion is not requested. */
  smoothScroll?: boolean;
}

/**
 * Global Motion & Smooth Scroll Provider for Study Quest.
 * - Enforces `<MotionConfig reducedMotion="user">` across all Framer Motion components.
 * - Uses silky Lenis lerp interpolation for natural, responsive scroll deceleration.
 * - Cleans up animation frame loop and Lenis instance reliably on unmount.
 */
export function MotionProvider({
  children,
  smoothScroll = true,
}: MotionProviderProps) {
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!smoothScroll || prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
    });

    // Keep GSAP ScrollTrigger synchronized with Lenis smooth scroll if loaded
    let scrollTriggerRef: { update: () => void } | null = null;
    void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      scrollTriggerRef = ScrollTrigger;
    });

    lenis.on("scroll", () => {
      scrollTriggerRef?.update();
    });

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [smoothScroll, prefersReduced]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
