"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";
import { MOTION_EASE } from "@/lib/animation/presets";

const SESSION_KEY = "sq_intro_seen_v1";

/**
 * Refined, lightweight introductory logo reveal.
 * - Runs at most once per browser session (never replays on subsequent navigations).
 * - Never imposes artificial loading delays (~650ms total reveal).
 * - Skips immediately when `prefers-reduced-motion` is enabled.
 */
export function BrandIntroLoader() {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in strict privacy modes
      return;
    }

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 680);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Study Quest"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: MOTION_EASE.outExpo } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-sq-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: MOTION_EASE.outExpo }}
          >
            <BrandLogo variant="loader" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE.outExpo }}
            style={{ transformOrigin: "0% 50%" }}
            className="mt-5 h-[2px] w-36 rounded-full bg-gradient-to-r from-sq-navy via-sq-royal to-sq-cobalt"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
