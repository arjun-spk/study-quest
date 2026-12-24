"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { DestinationArtwork } from "@/components/ui/DestinationArtwork";
import { DESTINATIONS } from "@/lib/brand";
import { MOTION_EASE } from "@/lib/animation/presets";
import type { DestinationSlug } from "@/types";

/**
 * High-contrast interactive Hero Destination Showcase (5 Destinations with Real Photos).
 * Lets visitors toggle AU, NZ, GB, US, and EU right inside the hero with smooth crossfades.
 */
export function HeroGlobeVisual() {
  const [activeSlug, setActiveSlug] = useState<DestinationSlug>("australia");
  const active =
    DESTINATIONS.find((d) => d.slug === activeSlug) ?? DESTINATIONS[0];

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* Ambient layered backing frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-[1.75rem] border border-sq-white/15 bg-sq-cobalt/20"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-sq-white/15 bg-[#08172B] shadow-2xl">
        {/* Top Interactive 5-Destination Switcher */}
        <div
          role="tablist"
          aria-label="Preview study destination"
          className="flex items-center gap-1 border-b border-sq-white/10 bg-sq-navy/95 p-2"
        >
          {DESTINATIONS.map((dest) => {
            const isSelected = dest.slug === activeSlug;
            return (
              <button
                key={dest.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSlug(dest.slug)}
                className={`relative flex-1 rounded-xl px-2 py-2 text-xs font-bold transition-colors ${
                  isSelected
                    ? "text-sq-navy"
                    : "text-sq-white/70 hover:text-sq-white"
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
              </button>
            );
          })}
        </div>

        {/* Real Destination Photo Stage */}
        <div className="relative h-64 w-full overflow-hidden sm:h-72">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0.25, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25, scale: 0.99 }}
              transition={{ duration: 0.42, ease: MOTION_EASE.outExpo }}
              className="h-full w-full"
            >
              <DestinationArtwork
                slug={active.slug}
                priority={active.slug === "australia"}
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle gradient scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08172B] via-[#08172B]/20 to-transparent"
          />

          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-sq-navy/75 px-3 py-1 text-[11px] font-semibold text-sq-ice backdrop-blur-sm">
            {active.isRegional ? (
              <Globe2 className="h-3.5 w-3.5 text-[#8CC3F5]" />
            ) : (
              <MapPin className="h-3.5 w-3.5 text-[#8CC3F5]" />
            )}
            {active.regionLabel}
          </div>

          <span className="absolute right-4 top-4 rounded-lg bg-sq-navy/65 px-2.5 py-1 font-mono text-[11px] font-bold text-sq-white backdrop-blur-sm">
            {active.currencies.join(" / ")}
          </span>
        </div>

        {/* Bottom Details */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: MOTION_EASE.outExpo }}
            >
              <h2 className="text-2xl font-bold tracking-tight text-sq-white">
                {active.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-sq-white/75">
                {active.tagline}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {active.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-sq-white/15 bg-sq-white/8 px-2.5 py-1 text-[11px] font-medium text-sq-ice"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-sq-white/12 pt-4">
                <span className="text-xs text-sq-white/60">
                  {active.isRegional
                    ? "4 Countries · 8 Cities"
                    : `${active.countries[0].cities.length} Featured Cities`}
                </span>
                <Link
                  href={`/destinations/${active.slug}`}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-sq-ice transition-colors hover:text-sq-white"
                >
                  Explore Guide
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
