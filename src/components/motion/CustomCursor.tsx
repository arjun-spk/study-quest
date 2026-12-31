"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/hooks/useMotionPreferences";

/**
 * Agency-Grade Dual-Layer Desktop Cursor.
 * - Precision inner dot (fast spring) + fluid trailing outer ring (soft spring).
 * - Contextual micro-label pill when hovering elements with `data-cursor="..."` or 3D canvases.
 * - Soft ambient radial aura and tactile press feedback.
 * - Automatically disabled on touch devices and when `prefers-reduced-motion` is active.
 */
export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  // Fast inner precision dot
  const dotX = useSpring(mouseX, { stiffness: 760, damping: 36, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 760, damping: 36, mass: 0.25 });

  // Fluid trailing outer ring
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.45 });

  // Soft ambient aura
  const auraX = useSpring(mouseX, { stiffness: 140, damping: 26, mass: 0.7 });
  const auraY = useSpring(mouseY, { stiffness: 140, damping: 26, mass: 0.7 });

  useEffect(() => {
    if (isTouch || prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labeledEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const label = labeledEl?.getAttribute("data-cursor") ?? null;

      if (label) {
        setCursorLabel(label);
        setIsInteractive(true);
        return;
      }

      if (target?.closest("canvas")) {
        setCursorLabel("Drag 3D");
        setIsInteractive(true);
        return;
      }

      setCursorLabel(null);
      const interactiveEl = target?.closest(
        'a, button, [role="button"], [role="tab"], input, select, textarea'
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

  const ringScale = isPressed ? 0.8 : cursorLabel ? 1 : isInteractive ? 1.55 : 1;

  return (
    <>
      {/* Subtle Ambient Pointer Aura */}
      <motion.div
        aria-hidden="true"
        style={{
          x: auraX,
          y: auraY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isInteractive ? 0.22 : 0.12,
          scale: isInteractive ? 1.25 : 1,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="pointer-events-none fixed left-0 top-0 z-[93] h-32 w-32 rounded-full bg-radial from-[#7CC0FA]/45 via-sq-cobalt/15 to-transparent blur-xl"
      />

      {/* Fluid Outer Ring / Contextual Label Pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: ringScale,
          width: cursorLabel ? "auto" : 34,
          height: cursorLabel ? 30 : 34,
          paddingLeft: cursorLabel ? 12 : 0,
          paddingRight: cursorLabel ? 12 : 0,
          opacity: isInteractive ? 0.95 : 0.55,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full border transition-colors ${
          cursorLabel
            ? "border-sq-white/35 bg-sq-navy/90 text-sq-white shadow-[0_8px_24px_rgba(11,31,58,0.35)] backdrop-blur-md"
            : isInteractive
              ? "border-sq-cobalt bg-sq-cobalt/15 backdrop-blur-[1px]"
              : "border-sq-cobalt/75 bg-sq-cobalt/5"
        }`}
      >
        <AnimatePresence mode="wait">
          {cursorLabel && (
            <motion.span
              key={cursorLabel}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.14 }}
              className="whitespace-nowrap font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precision Inner Dot (hidden when label pill is active) */}
      {!cursorLabel && (
        <motion.div
          aria-hidden="true"
          style={{
            x: dotX,
            y: dotY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            scale: isPressed ? 0.65 : isInteractive ? 0.55 : 1,
            opacity: isInteractive ? 0.9 : 0.85,
          }}
          transition={{ duration: 0.12 }}
          className="pointer-events-none fixed left-0 top-0 z-[96] h-1.5 w-1.5 rounded-full bg-sq-cobalt shadow-[0_0_8px_rgba(30,115,190,0.8)]"
        />
      )}
    </>
  );
}
