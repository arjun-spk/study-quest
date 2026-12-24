"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

/**
 * Smooth numerical transition counter for metrics and Student Living Cost Estimator totals.
 * Updates instantaneously when `prefers-reduced-motion` is enabled.
 */
export function AnimatedCounter({
  value,
  duration = 0.7,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? value : 0);
  const prevValueRef = useRef(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView && !prefersReduced) return;

    if (prefersReduced) {
      prevValueRef.current = value;
      return;
    }

    const controls = animate(prevValueRef.current, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(latest);
      },
      onComplete: () => {
        prevValueRef.current = value;
      },
    });

    return () => controls.stop();
  }, [value, duration, isInView, prefersReduced]);

  const formatted = (prefersReduced ? value : displayValue).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
