"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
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
  /** Enables dynamic specular pointer spotlight sheen on hover. */
  spotlight?: boolean;
  /** Max tilt angle in degrees (kept restrained for trust & legibility). */
  maxTilt?: number;
  /** Optional contextual cursor label (e.g. "Explore", "View"). */
  cursorLabel?: string;
}

/**
 * Interactive card with 3D pointer tilt, specular radial spotlight sheen,
 * and smooth hover elevation. Automatically disables tilt/spotlight on touch
 * devices and when reduced motion is enabled.
 */
export function AnimatedCard({
  children,
  className = "",
  tilt = true,
  spotlight = true,
  maxTilt = 4.5,
  cursorLabel,
}: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const enableInteractive = !prefersReduced && !isTouch;
  const enableTilt = tilt && enableInteractive;
  const enableSpotlight = spotlight && enableInteractive;

  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]),
    MOTION_SPRING.soft
  );
  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]),
    MOTION_SPRING.soft
  );

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, rgba(140, 195, 245, 0.2), rgba(30, 115, 190, 0.06) 45%, transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!enableInteractive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    if (enableTilt) {
      x.set(nx - 0.5);
      y.set(ny - 0.5);
    }
    if (enableSpotlight) {
      spotX.set(nx * 100);
      spotY.set(ny * 100);
    }
  }

  function handleMouseEnter() {
    if (enableInteractive) setHovered(true);
  }

  function handleMouseLeave() {
    setHovered(false);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      data-cursor={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt
          ? { rotateX, rotateY, transformPerspective: 950 }
          : undefined
      }
      whileHover={prefersReduced ? undefined : { y: -5, scale: 1.008 }}
      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${className}`}
    >
      {children}
      {enableSpotlight && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      )}
    </motion.div>
  );
}
