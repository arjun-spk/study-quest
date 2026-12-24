"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  DEFAULT_VIEWPORT,
  MOTION_VARIANTS,
  type RevealVariant,
} from "@/lib/animation/presets";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

interface RevealOnScrollProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  amount?: "some" | "all" | number;
}

/**
 * Reusable scroll-triggered reveal wrapper.
 * Ensures content is never permanently hidden under reduced-motion preferences.
 */
export function RevealOnScroll({
  children,
  variant = "up",
  delay = 0,
  className = "",
  amount = DEFAULT_VIEWPORT.amount,
}: RevealOnScrollProps) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={MOTION_VARIANTS[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
