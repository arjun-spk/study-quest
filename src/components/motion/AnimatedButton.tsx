"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/hooks/useMotionPreferences";
import { MOTION_SPRING } from "@/lib/animation/presets";

type ButtonVariant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-sq-royal text-sq-white shadow-sm hover:bg-sq-cobalt focus-visible:ring-2 focus-visible:ring-sq-cobalt/40",
  secondary:
    "bg-sq-ice text-sq-navy hover:bg-sq-ice/80 focus-visible:ring-2 focus-visible:ring-sq-royal/30",
  ghost:
    "bg-transparent text-sq-royal hover:bg-sq-ice/60 focus-visible:ring-2 focus-visible:ring-sq-royal/30",
};

interface AnimatedButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  magnetic?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
}

/**
 * Consistent interactive button/link component with subtle scale/tap feedback
 * and optional restrained magnetic pointer pull on desktop devices.
 */
export function AnimatedButton({
  children,
  href,
  onClick,
  variant = "primary",
  magnetic = false,
  className = "",
  type = "button",
  disabled = false,
  "aria-label": ariaLabel,
}: AnimatedButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const enableMagnetic = magnetic && !prefersReduced && !isTouch && !disabled;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, MOTION_SPRING.snappy);
  const y = useSpring(my, MOTION_SPRING.snappy);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!enableMagnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    mx.set(dx * 0.14);
    my.set(dy * 0.14);
  }

  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  const baseClasses =
    "group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

  const content = href ? (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </Link>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enableMagnetic ? { x, y } : undefined}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.98 }}
      className="inline-flex"
    >
      {content}
    </motion.div>
  );
}
