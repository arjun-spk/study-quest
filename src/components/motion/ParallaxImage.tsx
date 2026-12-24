"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

interface ParallaxImageProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * GPU-accelerated scroll-linked parallax wrapper (`transform: translateY` only).
 * Automatically becomes static under `prefers-reduced-motion: reduce`.
 */
export function ParallaxImage({
  children,
  offset = 28,
  className = "",
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={prefersReduced ? undefined : { y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
