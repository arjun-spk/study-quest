"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/hooks/useMotionPreferences";
import { MOTION_SPRING } from "@/lib/animation/presets";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  /** Enables subtle 3D pointer tilt on non-touch desktop devices. */
  tilt?: boolean;
  /** Max tilt angle in degrees (kept restrained for trust & legibility). */
  maxTilt?: number;
}

/**
 * Interactive card with subtle hover elevation and optional 3D pointer tilt.
 * Automatically disables tilt on touch devices and when reduced motion is enabled.
 */
export function AnimatedCard({
  children,
  className = "",
  tilt = true,
  maxTilt = 4,
}: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const enableTilt = tilt && !prefersReduced && !isTouch;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]),
    MOTION_SPRING.soft
  );
  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]),
    MOTION_SPRING.soft
  );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!enableTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt
          ? { rotateX, rotateY, transformPerspective: 900 }
          : undefined
      }
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
