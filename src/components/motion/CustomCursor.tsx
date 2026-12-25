"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/hooks/useMotionPreferences";

/**
 * Refined Desktop Cursor Halo Effect.
 * - Trails the native pointer smoothly using GPU-only transform springs.
 * - Expands softly over interactive links, buttons, tabs, and inputs.
 * - Automatically disabled on touch devices and when `prefers-reduced-motion` is active.
 */
export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (isTouch || prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, [role="button"], [role="tab"], input, select, textarea, canvas'
      );
      setIsInteractive(Boolean(interactiveEl));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isTouch, prefersReduced, mouseX, mouseY]);

  if (isTouch || prefersReduced || !visible) return null;

  const scale = isPressed ? 0.8 : isInteractive ? 1.55 : 1;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: ringX,
        y: ringY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale,
        opacity: isInteractive ? 0.75 : 0.45,
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="pointer-events-none fixed left-0 top-0 z-[95] h-8 w-8 rounded-full border-[1.5px] border-sq-cobalt bg-sq-cobalt/10 backdrop-blur-[1px]"
    />
  );
}
