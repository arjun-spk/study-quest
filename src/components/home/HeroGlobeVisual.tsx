"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Globe2, MapPin, Pause } from "lucide-react";
import { DestinationArtwork } from "@/components/ui/DestinationArtwork";
import { DESTINATION_STUDY_BASELINES } from "@/data/estimator";
import { formatCurrencyCodeAmount } from "@/lib/estimator/calculate";
import {
  useIsTouchDevice,
  usePrefersReducedMotion,
} from "@/hooks/useMotionPreferences";
import { DESTINATIONS } from "@/lib/brand";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/animation/presets";

const AUTO_ADVANCE_MS = 2500;

/**
 * Luxury Automatic Hero Destination Carousel (single source of truth: `DESTINATIONS`).
 * - Fixed outer dimensions so card size never shifts between destinations.
 * - Auto-advances every 2.5 seconds with smooth crossfade + subtle zoom.
 * - Resets timer on manual selection; pauses on hover or keyboard focus inside the card.
 * - Subtle 3D perspective tilt on desktop hover (disabled on touch & reduced motion).
 */
export function HeroGlobeVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [cycleSeed, setCycleSeed] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  const isPaused = prefersReduced || isHovered || isFocusWithin;
  const active = DESTINATIONS[activeIndex] ?? DESTINATIONS[0];

  const enableTilt = !prefersReduced && !isTouch;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(my, [-0.5, 0.5], [4, -4]),
    MOTION_SPRING.soft
  );
  const rotateY = useSpring(
    useTransform(mx, [-0.5, 0.5], [-5, 5]),
    MOTION_SPRING.soft
  );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeaveCard() {
    setIsHovered(false);
    mx.set(0);
    my.set(0);
  }

  const handleSelectIndex = useCallback((idx: number) => {
    setActiveIndex(idx);
    setCycleSeed((s) => s + 1);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DESTINATIONS.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, cycleSeed]);

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeaveCard}
      onMouseMove={handleMouseMove}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      style={
        enableTilt
          ? { rotateX, rotateY, transformPerspective: 1100 }
          : undefined
      }
      className="relative mx-auto w-full max-w-[500px]"
    >
      {/* Soft ambient outer lighting glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-sq-cobalt/30 via-sq-royal/15 to-transparent opacity-70 blur-2xl"
      />
      {/* Layered architectural backing frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3.5 -right-3.5 h-full w-full rounded-[1.75rem] border border-sq-white/15 bg-sq-cobalt/15"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-sq-white/25 bg-gradient-to-b from-[#0E2B52]/95 via-[#0B1F3A]/98 to-[#0B1F3A] shadow-[0_24px_60px_rgba(11,31,58,0.55)]">
        {/* Top Interactive Destination Tabs + 2.5s Progress Bar */}
        <div
          role="tablist"
          aria-label="Study destinations carousel"
          className="flex items-center gap-1 border-b border-sq-white/12 bg-sq-navy/95 p-2"
        >
          {DESTINATIONS.map((dest, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={dest.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show ${dest.name}`}
                onClick={() => handleSelectIndex(idx)}
                className={`relative flex-1 overflow-hidden rounded-xl px-2 py-2 text-xs font-bold tracking-wide transition-colors ${
                  isSelected
                    ? "text-sq-navy"
                    : "text-sq-white/70 hover:bg-sq-white/5 hover:text-sq-white"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="sq-hero-dest-pill"
                    transition={{ duration: 0.28, ease: MOTION_EASE.outExpo }}
                    className="absolute inset-0 rounded-xl bg-sq-white shadow-sm"
                  />
                )}
                <span className="relative z-10">{dest.code}</span>
                {isSelected && !isPaused && (
                  <motion.span
                    key={`${dest.slug}-${cycleSeed}`}
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: AUTO_ADVANCE_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="absolute bottom-0 left-1.5 right-1.5 z-10 h-[2.5px] rounded-full bg-sq-royal"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Fixed-Height Image Stage (crossfade without collapse) */}
        <div className="relative h-60 w-full overflow-hidden sm:h-68">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={active.slug}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.05 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: MOTION_EASE.outExpo }}
              className="absolute inset-0 h-full w-full"
            >
              <DestinationArtwork
                slug={active.slug}
                priority={active.slug === "australia"}
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </motion.div>
          </AnimatePresence>

          {/* Soft editorial gradient scrim keeping photos vibrant */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/20 to-transparent"
          />

          {/* Top-Left Region Pill */}
          <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-sq-white/20 bg-sq-navy/75 px-3 py-1 text-[11px] font-semibold text-sq-ice backdrop-blur-md">
            {active.isRegional ? (
              <Globe2 className="h-3.5 w-3.5 text-[#8CC3F5]" />
            ) : (
              <MapPin className="h-3.5 w-3.5 text-[#8CC3F5]" />
            )}
            <span>{active.regionLabel}</span>
          </div>

          {/* Top-Right Currency Badge + Pause Indicator */}
          <div className="absolute right-4 top-4 z-20 flex items-center gap-2">
            {(isHovered || isFocusWithin) && !prefersReduced && (
              <span
                title="Carousel paused while inspecting"
                className="inline-flex items-center gap-1 rounded-full border border-sq-white/20 bg-sq-navy/75 px-2.5 py-1 text-[10px] font-semibold text-sq-ice backdrop-blur-md"
              >
                <Pause className="h-2.5 w-2.5" />
                Paused
              </span>
            )}
            <span className="rounded-lg border border-sq-white/25 bg-sq-navy/70 px-2.5 py-1 font-mono text-[11px] font-bold text-sq-white backdrop-blur-md">
              {active.currencies.join(" / ")}
            </span>
          </div>
        </div>

        {/* Fixed-Height Content Area (zero height shift across all 5 countries) */}
        <div className="flex h-[228px] flex-col justify-between p-6">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={`body-${active.slug}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: MOTION_EASE.outExpo }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-sq-white">
                  {active.name}
                </h2>
                <span className="font-mono text-[11px] font-semibold text-[#8CC3F5]">
                  0{activeIndex + 1} / 0{DESTINATIONS.length}
                </span>
              </div>

              <p className="mt-1.5 line-clamp-2 min-h-[40px] text-sm leading-snug text-sq-ice/80">
                {active.tagline}
              </p>

              {/* Staggered City Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {active.highlights.map((item, idx) => (
                  <motion.span
                    key={item}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: prefersReduced ? 0 : idx * 0.035,
                      ease: MOTION_EASE.outExpo,
                    }}
                    className="rounded-lg border border-sq-white/15 bg-sq-white/10 px-2.5 py-1 text-[11px] font-medium text-sq-ice"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Pinned Card Footer */}
          <div className="flex items-center justify-between border-t border-sq-white/12 pt-4">
            <span className="text-xs font-medium text-sq-white/70">
              {DESTINATION_STUDY_BASELINES[active.slug].annualTuitionLocal !== null
                ? `Est. ${formatCurrencyCodeAmount(
                    DESTINATION_STUDY_BASELINES[active.slug].annualTuitionLocal!,
                    DESTINATION_STUDY_BASELINES[active.slug].currency
                  )}/yr`
                : active.isRegional
                  ? "4 Countries · 8 Cities"
                  : `${active.countries[0].cities.length} Featured Cities`}
            </span>
            <Link
              href={`/destinations/${active.slug}`}
              className="group inline-flex items-center gap-1.5 rounded-lg bg-sq-white/10 px-3.5 py-1.5 text-sm font-semibold text-sq-white transition-all hover:bg-sq-white hover:text-sq-navy"
            >
              Explore Guide
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
