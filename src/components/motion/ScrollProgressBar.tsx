"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

/**
 * Subtle top hairline scroll progress indicator in official brand blues.
 */
export function ScrollProgressBar() {
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-gradient-to-r from-sq-navy via-sq-royal to-sq-cobalt"
    />
  );
}
