"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, GraduationCap, MapPin, Search } from "lucide-react";
import { RevealOnScroll } from "@/components/motion";
import { UniversityCrest } from "@/components/ui/UniversityCrest";
import { DESTINATION_UNIVERSITIES } from "@/data/destinations";
import { DESTINATIONS } from "@/lib/brand";
import { MOTION_EASE } from "@/lib/animation/presets";
import type { DestinationSlug } from "@/types";

interface DestinationUniversitiesShowcaseProps {
  destinationSlug?: DestinationSlug;
  destinationName?: string;
}

/**
 * Editorial University & College Partner Showcase.
 * - Dark "Trusted University Partners" marquee strip with crisp white rounded logo tiles.
 * - Clean, human-crafted floating-crest cards with subtle 3D elevation (no flashy AI glow).
 * - Category filtering & instant search for large destination lists (e.g. UK, Australia, Korea).
 */
export function DestinationUniversitiesShowcase({
  destinationSlug,
  destinationName,
}: DestinationUniversitiesShowcaseProps) {
  const [selectedSlug, setSelectedSlug] = useState<DestinationSlug>(
    destinationSlug ?? "australia"
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const activeSlug = destinationSlug ?? selectedSlug;
  const allUniversities = DESTINATION_UNIVERSITIES[activeSlug];
  const activeDest = DESTINATIONS.find((d) => d.slug === activeSlug);
  const displayName = destinationName ?? activeDest?.name ?? "Global";

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const u of allUniversities) {
      if (u.category) set.add(u.category);
    }
    return ["All", ...Array.from(set)];
  }, [allUniversities]);

  const filteredUniversities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allUniversities.filter((u) => {
      const matchesCat =
        selectedCategory === "All" || u.category === selectedCategory;
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q) ||
        (u.country?.toLowerCase().includes(q) ?? false) ||
        (u.campus?.toLowerCase().includes(q) ?? false) ||
        u.shortCode.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [allUniversities, selectedCategory, searchQuery]);

  function handleSelectDestination(slug: DestinationSlug) {
    setSelectedSlug(slug);
    setSelectedCategory("All");
    setSearchQuery("");
  }

  return (
    <section className="border-t border-sq-ice bg-sq-mist/50 py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="up">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                <GraduationCap className="h-4 w-4" />
                {activeSlug === "new-zealand"
                  ? "Approved College & Institute List"
                  : "Popular With Nepali Students"}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                {destinationSlug
                  ? activeSlug === "new-zealand"
                    ? "New Zealand Colleges & Institutes"
                    : `Universities & Colleges in ${displayName}`
                  : "Universities & Colleges Across All 6 Destinations"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-sq-navy/70 sm:text-base">
                {activeSlug === "new-zealand"
                  ? "Selected New Zealand institutes and colleges actively offering practical business, IT, hospitality, trades, healthcare, and education pathways."
                  : activeSlug === "south-korea"
                    ? "High-demand universities in Seoul, Busan, Incheon, and Daegu popular with Nepali students for D-4 language and D-2 degree pathways."
                    : activeSlug === "united-kingdom"
                      ? "Affordable and popular UK universities across London, Birmingham, Manchester, Scotland, Wales, and regional England campuses."
                      : "Institutions where Nepali students most commonly apply — selected for practical courses, scholarships, and career pathways."}
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center rounded-full border border-sq-ice bg-sq-white px-4 py-1.5 font-mono text-xs font-bold text-sq-navy shadow-xs">
              {filteredUniversities.length} of {allUniversities.length} Listed
            </span>
          </div>
        </RevealOnScroll>

        {/* South Korea Registration Notice */}
        {activeSlug === "south-korea" && (
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300/70 bg-amber-50 px-5 py-3.5 text-sm text-sq-navy">
            <CalendarClock className="h-5 w-5 shrink-0 text-amber-600" />
            <span className="font-bold text-amber-900">
              Registration Opens January 8
            </span>
            <span className="text-sq-navy/75">
              Prepare your +2 / Bachelor&apos;s transcripts, passport, and
              language plan early with Study Quest Chitwan.
            </span>
          </div>
        )}

        {/* Destination Switcher Tabs (Overview Page Mode) */}
        {!destinationSlug && (
          <div
            role="tablist"
            aria-label="Filter universities by destination"
            className="mt-8 flex flex-wrap gap-2"
          >
            {DESTINATIONS.map((dest) => {
              const isSelected = activeSlug === dest.slug;
              return (
                <button
                  key={dest.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectDestination(dest.slug)}
                  className={`relative rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                    isSelected
                      ? "text-sq-white"
                      : "border border-sq-ice bg-sq-white text-sq-navy hover:border-sq-royal/40"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="sq-uni-dest-tab"
                      transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
                      className="absolute inset-0 rounded-xl bg-sq-navy shadow-sm"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{dest.name}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? "text-[#9AC7F2]" : "text-sq-royal"
                      }`}
                    >
                      {dest.code}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Sleek Dark "Trusted University Partners" Marquee Band */}
      <div className="mt-10 bg-[#071529] py-8">
        <p className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-sq-ice/60">
          {displayName} Institutional Partners &amp; Pathways
        </p>
        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#071529] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#071529] to-transparent"
          />
          <div className="sq-marquee-track items-center gap-4 px-4">
            {[...allUniversities, ...allUniversities].map((uni, idx) => (
              <div
                key={`${uni.id}-partner-${idx}`}
                className="group flex h-18 min-w-[205px] shrink-0 items-center gap-3 rounded-xl bg-[#E9EDF2] px-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <UniversityCrest
                  shortCode={uni.shortCode}
                  primaryColor={uni.primaryColor}
                  accentColor={uni.accentColor}
                  motif={uni.motif}
                  className="h-10 w-10"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold leading-tight text-sq-navy">
                    {uni.name}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] font-semibold text-sq-navy/60">
                    {uni.country ? `${uni.city}, ${uni.country}` : uni.city}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter & Search Bar + Clean Editorial Floating-Crest Cards */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          {categories.length > 2 ? (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-sq-navy text-sq-white"
                        : "border border-sq-ice bg-sq-white text-sq-navy/75 hover:border-sq-royal/40 hover:text-sq-navy"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          ) : (
            <div />
          )}

          {allUniversities.length > 8 && (
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sq-navy/40" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${displayName} institutions...`}
                className="w-full rounded-xl border border-sq-ice bg-sq-white py-2 pl-9 pr-3 text-sm text-sq-navy placeholder:text-sq-navy/40 focus:border-sq-royal focus:outline-none"
              />
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSlug}-${selectedCategory}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
            className="mt-14"
          >
            {filteredUniversities.length === 0 ? (
              <div className="rounded-2xl border border-sq-ice bg-sq-white p-10 text-center text-sm text-sq-navy/65">
                No matching institutions found for &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {filteredUniversities.map((uni) => (
                  <article
                    key={uni.id}
                    className="group relative flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-sq-white px-6 pb-5 pt-11 [box-shadow:0_1px_2px_rgba(11,31,58,0.06),0_4px_12px_rgba(11,31,58,0.05)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-sq-royal/35 hover:[box-shadow:0_10px_24px_rgba(11,31,58,0.1),0_2px_6px_rgba(20,93,160,0.08)]"
                  >
                    {/* Overlapping Floating Crest Medallion */}
                    <span className="relative mx-auto -mt-17 mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200/90 bg-sq-white p-1.5 shadow-[0_6px_16px_rgba(11,31,58,0.1)] transition-transform duration-300 group-hover:-translate-y-1">
                      <UniversityCrest
                        shortCode={uni.shortCode}
                        primaryColor={uni.primaryColor}
                        accentColor={uni.accentColor}
                        motif={uni.motif}
                        className="h-12 w-12"
                      />
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sq-royal">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span className="truncate">
                            {uni.country ? `${uni.city}, ${uni.country}` : uni.city}
                          </span>
                        </span>
                        {uni.category && (
                          <span className="shrink-0 rounded-md bg-sq-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-sq-navy/70">
                            {uni.category}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-base font-bold leading-snug text-sq-navy transition-colors group-hover:text-sq-royal sm:text-[17px]">
                        {uni.name}
                      </h3>

                      {uni.campus && (
                        <p className="mt-1 text-[11px] font-medium text-sq-navy/55">
                          Campus: {uni.campus}
                        </p>
                      )}

                      <p className="mt-2 text-xs leading-relaxed text-sq-navy/70 sm:text-sm">
                        {uni.focus}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                      <span className="font-mono text-[11px] font-semibold text-sq-navy/45">
                        Est. {uni.founded}
                      </span>
                      <span className="rounded-md bg-sq-mist px-2.5 py-1 font-mono text-[11px] font-bold text-sq-royal transition-colors duration-200 group-hover:bg-sq-navy group-hover:text-sq-white">
                        {uni.shortCode}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
