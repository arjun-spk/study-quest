"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import { STUDY_JOURNEY_STEPS } from "@/data/homepage";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";
import { MOTION_EASE } from "@/lib/animation/presets";

const STEP_THRESHOLDS = [0.05, 0.34, 0.64, 0.88] as const;

/**
 * Scroll-Linked Animated Consultation Journey Timeline.
 * - Connecting line smoothly draws left-to-right as the user scrolls past the section.
 * - Step badges (01–04) progressively illuminate and elevate as the scroll line reaches them.
 * - Fully static and legible when `prefers-reduced-motion: reduce` is enabled.
 */
export function StudyJourneyTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(prefersReduced ? 3 : 0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const lineScaleX = useTransform(smoothProgress, [0.05, 0.92], [0, 1]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReduced) return;
    let nextActive = 0;
    for (let i = 0; i < STEP_THRESHOLDS.length; i++) {
      if (latest >= STEP_THRESHOLDS[i]) nextActive = i;
    }
    setActiveIndex(nextActive);
  });

  const effectiveActive = prefersReduced ? 3 : activeIndex;

  return (
    <div ref={sectionRef} className="relative mt-12">
      {/* Desktop Base Track Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 right-10 top-10 hidden h-[3px] rounded-full bg-sq-ice lg:block"
      />
      {/* Desktop Scroll-Drawn Active Line */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReduced
            ? { scaleX: 1, transformOrigin: "0% 50%" }
            : { scaleX: lineScaleX, transformOrigin: "0% 50%" }
        }
        className="pointer-events-none absolute left-10 right-10 top-10 hidden h-[3px] rounded-full bg-gradient-to-r from-sq-navy via-sq-royal to-sq-cobalt lg:block"
      />

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {STUDY_JOURNEY_STEPS.map((item, idx) => {
          const isReached = idx <= effectiveActive;
          const isCurrent = idx === effectiveActive && !prefersReduced;

          return (
            <motion.div
              key={item.step}
              initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: MOTION_EASE.outExpo,
              }}
              className="relative flex h-full flex-col"
            >
              {/* Animated Step Node */}
              <div className="relative z-10 flex items-center gap-3">
                <motion.span
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: isCurrent ? 1.08 : 1,
                        }
                  }
                  transition={{ duration: 0.28, ease: MOTION_EASE.outExpo }}
                  className={`relative inline-flex h-20 w-20 items-center justify-center rounded-2xl border font-mono text-2xl font-bold transition-all duration-300 ${
                    isReached
                      ? "border-sq-royal bg-gradient-to-br from-sq-navy to-sq-royal text-sq-white shadow-lg shadow-sq-royal/25"
                      : "border-sq-ice bg-sq-white text-sq-royal shadow-sq-card"
                  }`}
                >
                  {isReached && idx < effectiveActive ? (
                    <Check className="h-7 w-7" strokeWidth={2.5} />
                  ) : (
                    item.step
                  )}

                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-[1.15rem] border-2 border-sq-cobalt/35"
                    />
                  )}
                </motion.span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-sq-royal/70 lg:hidden">
                  Step {item.step}
                </span>
              </div>

              {/* Step Copy Card */}
              <div
                className={`mt-6 flex-1 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-sq-card-hover ${
                  isReached
                    ? "border-sq-royal/25 bg-sq-white shadow-sq-card"
                    : "border-sq-ice/70 bg-sq-white/75 hover:border-sq-royal/20 hover:bg-sq-white"
                }`}
              >
                <h3
                  className={`text-xl font-bold transition-colors duration-300 ${
                    isReached ? "text-sq-navy" : "text-sq-navy/75"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sq-navy/70">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Subtle Bottom Scroll Status Indicator */}
      <div className="mt-8 hidden items-center justify-center gap-2 lg:flex">
        {STUDY_JOURNEY_STEPS.map((item, idx) => (
          <span
            key={item.step}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx <= effectiveActive
                ? idx === effectiveActive
                  ? "w-8 bg-sq-royal"
                  : "w-3 bg-sq-cobalt/60"
                : "w-2 bg-sq-ice"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
