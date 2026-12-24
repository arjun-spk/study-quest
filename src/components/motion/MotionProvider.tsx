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
 * - Initializes Lenis smooth scrolling only when `prefers-reduced-motion` is false.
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
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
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
