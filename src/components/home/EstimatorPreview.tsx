"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Bus,
  Calculator,
  Car,
  Footprints,
  Home,
  Info,
  Shuffle,
} from "lucide-react";
import { DESTINATION_STUDY_BASELINES } from "@/data/estimator";
import { ESTIMATOR_PREVIEW_DATA } from "@/data/homepage";
import { formatCurrencyCodeAmount } from "@/lib/estimator/calculate";
import { MOTION_EASE } from "@/lib/animation/presets";
import type {
  AccommodationOption,
  DestinationSlug,
  TransportationOption,
} from "@/types";

const TRANSPORT_OPTIONS: readonly {
  id: TransportationOption;
  label: string;
  factor: number;
  icon: typeof Bus;
}[] = [
  { id: "public", label: "Public", factor: 1.0, icon: Bus },
  { id: "personal", label: "Personal", factor: 1.75, icon: Car },
  { id: "walking-cycling", label: "Walk / Cycle", factor: 0.25, icon: Footprints },
  { id: "mixed", label: "Mixed", factor: 1.3, icon: Shuffle },
] as const;

const BAR_META = [
  { key: "accommodation", label: "Accommodation", color: "bg-sq-white" },
  { key: "food", label: "Food & Groceries", color: "bg-sq-ice" },
  { key: "transport", label: "Transportation", color: "bg-sq-cobalt" },
  {
    key: "utilitiesAndMobile",
    label: "Utilities, Internet & Mobile",
    color: "bg-[#6FB1EC]",
  },
  { key: "personal", label: "Personal Expenses", color: "bg-[#9AC7F2]" },
] as const;

/**
 * Polished Homepage Estimator Preview (5 Destinations + Interactive Lifestyle Controls).
 * Full calculation engine, verified city costs, and live FX API + fallback launch in Phase 4.
 * All displayed shares are explicitly labelled as illustrative weightings — zero fake currency totals.
 */
export function EstimatorPreview() {
  const [selectedSlug, setSelectedSlug] =
    useState<DestinationSlug>("australia");
  const [accommodation, setAccommodation] =
    useState<AccommodationOption>("city-centre");
  const [transport, setTransport] = useState<TransportationOption>("public");

  const active =
    ESTIMATOR_PREVIEW_DATA.find((d) => d.slug === selectedSlug) ??
    ESTIMATOR_PREVIEW_DATA[0];
  const studyBaseline = DESTINATION_STUDY_BASELINES[selectedSlug];

  const adjustedShares = useMemo(() => {
    const accFactor = accommodation === "city-centre" ? 1.15 : 0.85;
    const transFactor =
      TRANSPORT_OPTIONS.find((t) => t.id === transport)?.factor ?? 1.0;

    const raw = {
      accommodation: active.shares.accommodation * accFactor,
      food: active.shares.food,
      transport: active.shares.transport * transFactor,
      utilitiesAndMobile: active.shares.utilitiesAndMobile,
      personal: active.shares.personal,
    };

    const total =
      raw.accommodation +
      raw.food +
      raw.transport +
      raw.utilitiesAndMobile +
      raw.personal;

    return {
      accommodation: Math.round((raw.accommodation / total) * 100),
      food: Math.round((raw.food / total) * 100),
      transport: Math.round((raw.transport / total) * 100),
      utilitiesAndMobile: Math.round((raw.utilitiesAndMobile / total) * 100),
      personal: Math.round((raw.personal / total) * 100),
    };
  }, [active, accommodation, transport]);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-sq-ice bg-sq-white shadow-2xl">
      <div className="grid lg:grid-cols-12">
        {/* Left White Interactive Controls Column */}
        <div className="flex flex-col justify-between bg-sq-white p-7 sm:p-10 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sq-ice px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sq-royal">
              <Calculator className="h-3.5 w-3.5" />
              Living Cost Estimator
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-sq-navy sm:text-[34px] sm:leading-[1.1]">
              Plan Your Budget with Clarity
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sq-navy/75">
              Switch destination, accommodation zone, and transport style to
              preview how monthly expense proportions shift, then open the full
              Student Living Cost Estimator for city-by-city NPR calculations.
            </p>

            {/* 1. Destination Selector */}
            <div className="mt-6">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sq-navy/55">
                1. Destination
              </p>
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Preview destination"
              >
                {ESTIMATOR_PREVIEW_DATA.map((item) => {
                  const isSelected = item.slug === selectedSlug;
                  return (
                    <button
                      key={item.slug}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      onClick={() => setSelectedSlug(item.slug)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        isSelected
                          ? "border-sq-navy bg-sq-navy text-sq-white shadow-sm"
                          : "border-sq-ice bg-sq-mist text-sq-navy hover:border-sq-royal/40 hover:bg-sq-ice/70"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? "text-sq-ice" : "text-sq-royal"
                        }`}
                      >
                        {item.currency}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Accommodation Toggle */}
            <div className="mt-5">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sq-navy/55">
                2. Accommodation Location
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAccommodation("city-centre")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                    accommodation === "city-centre"
                      ? "border-sq-royal bg-sq-ice text-sq-royal ring-1 ring-sq-royal/20"
                      : "border-sq-ice bg-sq-white text-sq-navy/75 hover:bg-sq-mist"
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  City Centre
                </button>
                <button
                  type="button"
                  onClick={() => setAccommodation("outside-city-centre")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                    accommodation === "outside-city-centre"
                      ? "border-sq-royal bg-sq-ice text-sq-royal ring-1 ring-sq-royal/20"
                      : "border-sq-ice bg-sq-white text-sq-navy/75 hover:bg-sq-mist"
                  }`}
                >
                  <Home className="h-3.5 w-3.5" />
                  Outside Centre
                </button>
              </div>
            </div>

            {/* 3. Transport Mode */}
            <div className="mt-5">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sq-navy/55">
                3. Transportation Style
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TRANSPORT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const activeOpt = transport === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTransport(opt.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                        activeOpt
                          ? "border-sq-royal bg-sq-ice text-sq-royal ring-1 ring-sq-royal/20"
                          : "border-sq-ice bg-sq-white text-sq-navy/75 hover:bg-sq-mist"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-3.5">
            <div className="flex items-start gap-2.5 rounded-xl border border-sq-royal/15 bg-sq-mist p-3.5 text-xs leading-relaxed text-sq-navy/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sq-royal" />
              <span>
                <strong className="font-semibold text-sq-navy">
                  Quick Preview:
                </strong>{" "}
                Open the interactive Cost Estimator for city-level monthly &amp;
                annual totals in local currency and NPR.
              </span>
            </div>

            <Link
              href="/cost-estimator"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sq-royal px-5 py-3.5 text-sm font-semibold text-sq-white shadow-sm transition-colors hover:bg-sq-cobalt"
            >
              Open Cost Estimator Page
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Right Clean Royal-to-Navy Breakdown Panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071529] via-[#0F3666] to-[#145DA0] p-7 text-sq-white sm:p-10 lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-sq-cobalt/30 blur-3xl"
          />

          <div className="relative">
            {/* Header Summary */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sq-white/15 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sq-ice/75">
                  {active.slug === "europe"
                    ? "Regional Country → City Selector"
                    : "Available City Profiles"}
                </p>
                <h3 className="mt-1 text-3xl font-bold tracking-tight">
                  {active.label}
                </h3>
                <p className="mt-1.5 text-xs text-sq-ice/80 sm:text-sm">
                  {active.sampleCity}
                </p>
              </div>
              <div className="rounded-2xl border border-sq-white/15 bg-sq-white/10 px-4 py-3 text-right backdrop-blur-xs">
                <p className="font-mono text-base font-bold text-sq-white">
                  {active.currency} <span className="text-sq-ice/70">⇄</span> NPR
                </p>
                <p className="text-[11px] text-sq-ice/75">
                  Dual-currency output
                </p>
              </div>
            </div>

            {/* Active Selections Pill Strip */}
            <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium text-sq-ice">
              <span className="rounded-full bg-sq-white/12 px-3 py-1">
                Housing:{" "}
                {accommodation === "city-centre"
                  ? "City Centre"
                  : "Outside City Centre"}
              </span>
              <span className="rounded-full bg-sq-white/12 px-3 py-1">
                Transport:{" "}
                {TRANSPORT_OPTIONS.find((t) => t.id === transport)?.label}
              </span>
            </div>

            {/* Animated Illustrative Expense Bars */}
            <div className="mt-7 space-y-5">
              {BAR_META.map((bar) => {
                const pct = adjustedShares[bar.key];
                return (
                  <div key={bar.key}>
                    <div className="mb-2 flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-sq-white/95">
                        {bar.label}
                      </span>
                      <span className="font-mono text-xs font-semibold text-sq-ice">
                        ~{pct}% share
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-sq-white/12">
                      <motion.div
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.45, ease: MOTION_EASE.outExpo }}
                        className={`h-full rounded-full ${bar.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative mt-8 grid gap-3 border-t border-sq-white/15 pt-5 sm:grid-cols-2">
            <div className="rounded-xl border border-sq-white/10 bg-sq-white/8 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wider text-sq-ice/70">
                {studyBaseline.annualTuitionLocal !== null
                  ? "Est. Annual Tuition + Travel"
                  : "Local Output"}
              </p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-sq-white">
                {studyBaseline.annualTuitionLocal !== null &&
                studyBaseline.travelExpensesLocal !== null
                  ? `${formatCurrencyCodeAmount(studyBaseline.annualTuitionLocal, studyBaseline.currency)} + ${formatCurrencyCodeAmount(studyBaseline.travelExpensesLocal, studyBaseline.currency)} travel`
                  : active.sampleMonthlyLabel}
              </p>
            </div>
            <div className="rounded-xl border border-sq-white/10 bg-sq-white/8 px-4 py-3">
              <p className="text-[11px] uppercase tracking-wider text-sq-ice/70">
                Exchange Rate Policy
              </p>
              <p className="mt-0.5 text-sm font-semibold text-sq-white">
                {active.sampleNprLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
