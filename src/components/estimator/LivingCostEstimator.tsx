"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Bus,
  Car,
  Check,
  CheckCircle2,
  Copy,
  Footprints,
  GitCompareArrows,
  Globe2,
  GraduationCap,
  Home,
  Info,
  MapPin,
  Plane,
  Printer,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Smartphone,
  Sparkles,
  Utensils,
  Wallet,
  Zap,
} from "lucide-react";
import { AnimatedCounter } from "@/components/motion";
import {
  CITY_COST_PROFILES,
  DESTINATION_STUDY_BASELINES,
  FALLBACK_EXCHANGE_RATES,
} from "@/data/estimator";
import { DESTINATIONS } from "@/lib/brand";
import {
  calculateLivingCost,
  formatCurrencyCodeAmount,
  formatLocalCurrency,
  formatNpr,
  formatRateDate,
  getCurrencySymbol,
} from "@/lib/estimator/calculate";
import { MOTION_EASE } from "@/lib/animation/presets";
import type {
  AccommodationOption,
  DestinationSlug,
  EstimatorCountrySlug,
  ExchangeRateSnapshot,
  TransportationOption,
} from "@/types";

type LifestylePreset = "frugal" | "balanced" | "comfortable";
type HorizonOption = "monthly" | "semester" | "annual";

const EUROPE_COUNTRIES = [
  { slug: "germany" as const, name: "Germany" },
  { slug: "france" as const, name: "France" },
  { slug: "finland" as const, name: "Finland" },
  { slug: "ireland" as const, name: "Ireland" },
] as const;

const TRANSPORT_OPTIONS: readonly {
  id: TransportationOption;
  label: string;
  description: string;
  icon: typeof Bus;
}[] = [
  { id: "public", label: "Public Transit", description: "Bus, rail & metro pass", icon: Bus },
  { id: "personal", label: "Personal Transport", description: "Vehicle / fuel / insurance", icon: Car },
  { id: "walking-cycling", label: "Walking / Cycling", description: "Minimal commute cost", icon: Footprints },
  { id: "mixed", label: "Mixed Transport", description: "Public + rideshare mix", icon: Shuffle },
] as const;

const LIFESTYLE_PRESETS: readonly {
  id: LifestylePreset;
  label: string;
  multiplier: number;
  note: string;
}[] = [
  { id: "frugal", label: "Budget", multiplier: 0.85, note: "Shared / modest spend" },
  { id: "balanced", label: "Balanced", multiplier: 1.0, note: "Typical student pace" },
  { id: "comfortable", label: "Comfort", multiplier: 1.2, note: "Extra flexibility" },
] as const;

const HORIZON_OPTIONS: readonly {
  id: HorizonOption;
  label: string;
  months: number;
}[] = [
  { id: "monthly", label: "Monthly", months: 1 },
  { id: "semester", label: "Semester (6m)", months: 6 },
  { id: "annual", label: "Annual (12m)", months: 12 },
] as const;

const BREAKDOWN_META = [
  { key: "accommodation", label: "Accommodation", icon: Home, barClass: "bg-sq-navy", stroke: "#0B1F3A" },
  { key: "foodAndGroceries", label: "Food & Groceries", icon: Utensils, barClass: "bg-sq-royal", stroke: "#145DA0" },
  { key: "transportation", label: "Transportation", icon: Bus, barClass: "bg-sq-cobalt", stroke: "#1E73BE" },
  { key: "utilities", label: "Utilities", icon: Zap, barClass: "bg-[#3C8ED6]", stroke: "#3C8ED6" },
  { key: "internetAndMobile", label: "Internet & Mobile", icon: Smartphone, barClass: "bg-[#6FB1EC]", stroke: "#6FB1EC" },
  { key: "personalExpenses", label: "Personal Expenses", icon: Wallet, barClass: "bg-[#A9D0F5]", stroke: "#A9D0F5" },
] as const;

type BreakdownKey = (typeof BREAKDOWN_META)[number]["key"];

/** Pure SVG Animated Donut Chart synchronized with breakdown row hover. */
function ExpenseDonutChart({
  slices,
  totalLabel,
  hoveredKey,
  onHover,
}: {
  slices: readonly {
    key: BreakdownKey;
    label: string;
    pct: number;
    stroke: string;
  }[];
  totalLabel: string;
  hoveredKey: BreakdownKey | null;
  onHover: (key: BreakdownKey | null) => void;
}) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const segments = slices.reduce<
    { key: BreakdownKey; label: string; pct: number; stroke: string; dash: number; offset: number }[]
  >((acc, slice) => {
    const prevOffset = acc.length === 0 ? 0 : acc[acc.length - 1].offset - acc[acc.length - 1].dash;
    const dash = (slice.pct / 100) * circumference;
    acc.push({ ...slice, dash, offset: prevOffset });
    return acc;
  }, []);

  const activeSlice = hoveredKey
    ? slices.find((s) => s.key === hoveredKey)
    : null;

  return (
    <div className="relative mx-auto flex h-44 w-44 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 140 140"
        className="h-full w-full -rotate-90"
        role="img"
        aria-label="Expense breakdown donut chart"
      >
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#E8F1FA"
          strokeWidth="18"
        />
        {segments.map((seg) => {
          const isHovered = hoveredKey === seg.key;
          const isDimmed = hoveredKey !== null && !isHovered;

          return (
            <motion.circle
              key={seg.key}
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={seg.stroke}
              strokeWidth={isHovered ? 22 : 18}
              strokeLinecap="butt"
              initial={false}
              animate={{
                strokeDasharray: `${seg.dash} ${circumference}`,
                strokeDashoffset: seg.offset,
                opacity: isDimmed ? 0.35 : 1,
              }}
              transition={{ duration: 0.45, ease: MOTION_EASE.outExpo }}
              onMouseEnter={() => onHover(seg.key)}
              onMouseLeave={() => onHover(null)}
              className="cursor-pointer"
            />
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sq-navy/55">
          {activeSlice ? activeSlice.label.split(" ")[0] : "Monthly"}
        </span>
        <span className="mt-0.5 font-mono text-sm font-bold text-sq-navy">
          {activeSlice ? `${activeSlice.pct}%` : totalLabel}
        </span>
      </div>
    </div>
  );
}

export function LivingCostEstimator() {
  const [regionSlug, setRegionSlug] = useState<DestinationSlug>("australia");
  const [europeCountry, setEuropeCountry] =
    useState<EstimatorCountrySlug>("germany");
  const [cityId, setCityId] = useState<string>("au-sydney");
  const [accommodation, setAccommodation] =
    useState<AccommodationOption>("city-centre");
  const [transport, setTransport] = useState<TransportationOption>("public");
  const [lifestyle, setLifestyle] = useState<LifestylePreset>("balanced");
  const [horizon, setHorizon] = useState<HorizonOption>("monthly");
  const [bufferPct, setBufferPct] = useState<number>(0);
  const [includeStudyAndTravel, setIncludeStudyAndTravel] = useState<boolean>(true);
  const [hoveredKey, setHoveredKey] = useState<BreakdownKey | null>(null);

  // Side-by-side comparison state
  const [compareEnabled, setCompareEnabled] = useState(false);
  const [compareCityId, setCompareCityId] = useState<string>("gb-london");

  // Copy feedback
  const [copied, setCopied] = useState(false);

  const [rates, setRates] = useState<ExchangeRateSnapshot>(
    FALLBACK_EXCHANGE_RATES
  );
  const [isLoadingRates, setIsLoadingRates] = useState(true);
  const [ratesError, setRatesError] = useState<string | null>(null);

  async function fetchRates(forceRefresh = false) {
    setIsLoadingRates(true);
    setRatesError(null);
    try {
      const url = forceRefresh ? "/api/rates?refresh=1" : "/api/rates";
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const snapshot = (await res.json()) as ExchangeRateSnapshot;
      setRates(snapshot);
    } catch {
      setRates({ ...FALLBACK_EXCHANGE_RATES, isFallback: true });
      setRatesError(
        "Live exchange rates are currently unreachable. Using stored fallback rates."
      );
    } finally {
      setIsLoadingRates(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadInitialRates() {
      try {
        const res = await fetch("/api/rates", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const snapshot = (await res.json()) as ExchangeRateSnapshot;
        if (active) setRates(snapshot);
      } catch {
        if (active) {
          setRates({ ...FALLBACK_EXCHANGE_RATES, isFallback: true });
          setRatesError(
            "Live exchange rates are currently unreachable. Using stored fallback rates."
          );
        }
      } finally {
        if (active) setIsLoadingRates(false);
      }
    }

    void loadInitialRates();
    return () => {
      active = false;
    };
  }, []);

  const availableCities = useMemo(() => {
    if (regionSlug === "europe") {
      return CITY_COST_PROFILES.filter(
        (c) => c.regionSlug === "europe" && c.countrySlug === europeCountry
      );
    }
    return CITY_COST_PROFILES.filter((c) => c.regionSlug === regionSlug);
  }, [regionSlug, europeCountry]);

  const selectedCity =
    availableCities.find((c) => c.id === cityId) ?? availableCities[0];

  const compareCity =
    CITY_COST_PROFILES.find((c) => c.id === compareCityId) ??
    CITY_COST_PROFILES[0];

  const activeLifestyle =
    LIFESTYLE_PRESETS.find((l) => l.id === lifestyle) ?? LIFESTYLE_PRESETS[1];
  const activeHorizon =
    HORIZON_OPTIONS.find((h) => h.id === horizon) ?? HORIZON_OPTIONS[0];

  // Calculate base SRS breakdown for primary city
  const baseEstimate = useMemo(
    () =>
      calculateLivingCost({
        city: selectedCity,
        accommodationOption: accommodation,
        transportationOption: transport,
        rates,
      }),
    [selectedCity, accommodation, transport, rates]
  );

  // Apply lifestyle multiplier to flexible categories (keeping rent & transit transparent)
  const scaledMonthly = useMemo(() => {
    const m = activeLifestyle.multiplier;
    const breakdown = {
      accommodation: baseEstimate.monthlyLocal.accommodation,
      foodAndGroceries: Math.round(baseEstimate.monthlyLocal.foodAndGroceries * m),
      transportation: baseEstimate.monthlyLocal.transportation,
      utilities: Math.round(baseEstimate.monthlyLocal.utilities * (1 + (m - 1) * 0.5)),
      internetAndMobile: baseEstimate.monthlyLocal.internetAndMobile,
      personalExpenses: Math.round(baseEstimate.monthlyLocal.personalExpenses * m),
    };
    const totalLocal =
      breakdown.accommodation +
      breakdown.foodAndGroceries +
      breakdown.transportation +
      breakdown.utilities +
      breakdown.internetAndMobile +
      breakdown.personalExpenses;
    return {
      breakdown,
      totalLocal,
      totalNpr: Math.round(totalLocal * baseEstimate.exchangeRateToNpr),
    };
  }, [baseEstimate, activeLifestyle.multiplier]);

  const bufferMultiplier = 1 + bufferPct / 100;
  const horizonTotalLocal = Math.round(
    scaledMonthly.totalLocal * activeHorizon.months * bufferMultiplier
  );
  const horizonTotalNpr = Math.round(
    scaledMonthly.totalNpr * activeHorizon.months * bufferMultiplier
  );
  const annualTotalLocal = Math.round(
    scaledMonthly.totalLocal * 12 * bufferMultiplier
  );
  const annualTotalNpr = Math.round(
    scaledMonthly.totalNpr * 12 * bufferMultiplier
  );

  // Destination study cost & travel baseline (Australia & New Zealand)
  const studyBaseline = DESTINATION_STUDY_BASELINES[regionSlug];
  const hasStudyBaseline =
    studyBaseline.annualTuitionLocal !== null &&
    studyBaseline.travelExpensesLocal !== null;

  const annualTuitionLocal = studyBaseline.annualTuitionLocal ?? 0;
  const travelExpensesLocal = studyBaseline.travelExpensesLocal ?? 0;
  const annualTuitionNpr = Math.round(
    annualTuitionLocal * baseEstimate.exchangeRateToNpr
  );
  const travelExpensesNpr = Math.round(
    travelExpensesLocal * baseEstimate.exchangeRateToNpr
  );

  const firstYearTotalLocal =
    hasStudyBaseline && includeStudyAndTravel
      ? annualTotalLocal + annualTuitionLocal + travelExpensesLocal
      : annualTotalLocal;
  const firstYearTotalNpr =
    hasStudyBaseline && includeStudyAndTravel
      ? annualTotalNpr + annualTuitionNpr + travelExpensesNpr
      : annualTotalNpr;

  // Comparison calculation (same lifestyle, accommodation & transport options)
  const compareResult = useMemo(() => {
    const base = calculateLivingCost({
      city: compareCity,
      accommodationOption: accommodation,
      transportationOption: transport,
      rates,
    });
    const m = activeLifestyle.multiplier;
    const breakdown = {
      accommodation: base.monthlyLocal.accommodation,
      foodAndGroceries: Math.round(base.monthlyLocal.foodAndGroceries * m),
      transportation: base.monthlyLocal.transportation,
      utilities: Math.round(base.monthlyLocal.utilities * (1 + (m - 1) * 0.5)),
      internetAndMobile: base.monthlyLocal.internetAndMobile,
      personalExpenses: Math.round(base.monthlyLocal.personalExpenses * m),
    };
    const monthlyLocal =
      breakdown.accommodation +
      breakdown.foodAndGroceries +
      breakdown.transportation +
      breakdown.utilities +
      breakdown.internetAndMobile +
      breakdown.personalExpenses;
    const monthlyNpr = Math.round(monthlyLocal * base.exchangeRateToNpr);
    return {
      city: compareCity,
      breakdown,
      monthlyLocal,
      monthlyNpr,
      horizonLocal: Math.round(monthlyLocal * activeHorizon.months * bufferMultiplier),
      horizonNpr: Math.round(monthlyNpr * activeHorizon.months * bufferMultiplier),
      rateToNpr: base.exchangeRateToNpr,
    };
  }, [compareCity, accommodation, transport, rates, activeLifestyle.multiplier, activeHorizon.months, bufferMultiplier]);

  const compareDiffNpr = compareResult.horizonNpr - horizonTotalNpr;

  const donutSlices = useMemo(() => {
    return BREAKDOWN_META.map((item) => {
      const value = scaledMonthly.breakdown[item.key];
      const pct = Math.max(
        1,
        Math.round((value / Math.max(1, scaledMonthly.totalLocal)) * 100)
      );
      return { key: item.key, label: item.label, pct, stroke: item.stroke };
    });
  }, [scaledMonthly]);

  function handleRegionSelect(slug: DestinationSlug) {
    setRegionSlug(slug);
    if (slug === "europe") {
      const firstEu = CITY_COST_PROFILES.find(
        (c) => c.regionSlug === "europe" && c.countrySlug === europeCountry
      );
      if (firstEu) setCityId(firstEu.id);
    } else {
      const firstCity = CITY_COST_PROFILES.find((c) => c.regionSlug === slug);
      if (firstCity) setCityId(firstCity.id);
    }
  }

  function handleEuropeCountrySelect(slug: EstimatorCountrySlug) {
    setEuropeCountry(slug);
    const firstCity = CITY_COST_PROFILES.find((c) => c.countrySlug === slug);
    if (firstCity) setCityId(firstCity.id);
  }

  function handleReset() {
    setRegionSlug("australia");
    setEuropeCountry("germany");
    setCityId("au-sydney");
    setAccommodation("city-centre");
    setTransport("public");
    setLifestyle("balanced");
    setHorizon("monthly");
    setBufferPct(0);
    setIncludeStudyAndTravel(true);
    setCompareEnabled(false);
  }

  async function handleCopySummary() {
    const lines = [
      `Study Quest — Student Cost Estimate (Indicative Baseline)`,
      `Destination: ${selectedCity.name}, ${selectedCity.countryName}`,
      `Housing: ${accommodation === "city-centre" ? "City Centre" : "Outside City Centre"}`,
      `Transport: ${TRANSPORT_OPTIONS.find((t) => t.id === transport)?.label}`,
      `Lifestyle: ${activeLifestyle.label}`,
      `Contingency Buffer: ${bufferPct}%`,
      `Horizon: ${activeHorizon.label}`,
      `Living Total (${activeHorizon.label}): ${formatLocalCurrency(horizonTotalLocal, selectedCity.currency)} (${formatNpr(horizonTotalNpr)})`,
      `Annual Living (12m): ${formatLocalCurrency(annualTotalLocal, selectedCity.currency)} (${formatNpr(annualTotalNpr)})`,
      ...(hasStudyBaseline && includeStudyAndTravel
        ? [
            `Annual Tuition / Study Cost: ${formatCurrencyCodeAmount(annualTuitionLocal, selectedCity.currency)} (${formatNpr(annualTuitionNpr)})`,
            `Estimated Travel Expenses: ${formatCurrencyCodeAmount(travelExpensesLocal, selectedCity.currency)} (${formatNpr(travelExpensesNpr)})`,
            `Estimated First-Year Total (Living + Tuition + Travel): ${formatCurrencyCodeAmount(firstYearTotalLocal, selectedCity.currency)} (${formatNpr(firstYearTotalNpr)})`,
          ]
        : []),
      `Exchange Rate: 1 ${selectedCity.currency} = ${baseEstimate.exchangeRateToNpr} NPR (${baseEstimate.isFallbackRate ? "Cached Fallback" : "Live"}, ${formatRateDate(baseEstimate.rateRetrievedAt)})`,
      `Note: Estimated figures for planning and comparison only and may change.`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const localSymbol = getCurrencySymbol(selectedCity.currency);

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* LEFT — Controls Panel */}
        <div className="rounded-3xl border border-sq-ice bg-sq-white p-6 shadow-sq-card sm:p-8 lg:col-span-5">
          <div className="mb-6 flex items-center justify-between border-b border-sq-ice pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sq-navy/60">
              Configure Estimate
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-sq-royal transition-colors hover:bg-sq-ice"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="space-y-6">
            {/* 1. Destination / Region */}
            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                <Globe2 className="h-3.5 w-3.5" />
                1. Study Destination
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {DESTINATIONS.map((dest) => {
                  const active = regionSlug === dest.slug;
                  const baseline = DESTINATION_STUDY_BASELINES[dest.slug];
                  return (
                    <button
                      key={dest.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleRegionSelect(dest.slug)}
                      className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-sq-navy bg-sq-navy text-sq-white shadow-md ring-2 ring-sq-royal/20"
                          : "border-sq-ice bg-sq-mist/80 text-sq-navy hover:border-sq-royal/40 hover:bg-sq-ice/70"
                      } ${dest.slug === "europe" ? "sm:col-span-2" : ""}`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="truncate text-sm font-bold">
                          {dest.name}
                        </span>
                        <span
                          className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                            active
                              ? "bg-sq-white/15 text-sq-ice"
                              : "bg-sq-white text-sq-royal ring-1 ring-sq-ice"
                          }`}
                        >
                          {dest.currencies.join("/")}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
                        <span className={active ? "text-sq-ice/80" : "text-sq-navy/60"}>
                          {dest.isRegional
                            ? "4 Countries · 8 Cities"
                            : `${dest.countries[0].cities.length} Cities`}
                        </span>
                        {baseline.annualTuitionLocal !== null && (
                          <span
                            className={`font-mono text-[10px] font-semibold ${
                              active ? "text-[#9AC7F2]" : "text-sq-royal"
                            }`}
                          >
                            Tuition: {formatCurrencyCodeAmount(baseline.annualTuitionLocal, baseline.currency)}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1b. Europe Country Selector */}
            <AnimatePresence initial={false}>
              {regionSlug === "europe" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl border border-sq-royal/20 bg-sq-mist p-4">
                    <label className="text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                      European Country
                    </label>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {EUROPE_COUNTRIES.map((country) => {
                        const active = europeCountry === country.slug;
                        return (
                          <button
                            key={country.slug}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleEuropeCountrySelect(country.slug)}
                            className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-all ${
                              active
                                ? "border-sq-royal bg-sq-royal text-sq-white"
                                : "border-sq-ice bg-sq-white text-sq-navy hover:border-sq-royal/40"
                            }`}
                          >
                            {country.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 2. City Selector */}
            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                <MapPin className="h-3.5 w-3.5" />
                2. Preferred City
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {availableCities.map((city) => {
                  const active = selectedCity.id === city.id;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCityId(city.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-all ${
                        active
                          ? "border-sq-royal bg-sq-ice text-sq-royal ring-1 ring-sq-royal/25"
                          : "border-sq-ice bg-sq-white text-sq-navy/85 hover:bg-sq-mist"
                      }`}
                    >
                      <span>{city.name}</span>
                      <span className="font-mono text-[10px] opacity-75">
                        {city.currency}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Accommodation Location */}
            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                <Building2 className="h-3.5 w-3.5" />
                3. Accommodation Location
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  aria-pressed={accommodation === "city-centre"}
                  onClick={() => setAccommodation("city-centre")}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                    accommodation === "city-centre"
                      ? "border-sq-royal bg-sq-ice text-sq-navy ring-1 ring-sq-royal/25"
                      : "border-sq-ice bg-sq-white text-sq-navy/75 hover:bg-sq-mist"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-sq-royal" />
                  <span className="mt-1.5 text-sm font-bold">City Centre</span>
                  <span className="text-[11px] opacity-70">Near campuses</span>
                </button>
                <button
                  type="button"
                  aria-pressed={accommodation === "outside-city-centre"}
                  onClick={() => setAccommodation("outside-city-centre")}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                    accommodation === "outside-city-centre"
                      ? "border-sq-royal bg-sq-ice text-sq-navy ring-1 ring-sq-royal/25"
                      : "border-sq-ice bg-sq-white text-sq-navy/75 hover:bg-sq-mist"
                  }`}
                >
                  <Home className="h-4 w-4 text-sq-royal" />
                  <span className="mt-1.5 text-sm font-bold">Outside Centre</span>
                  <span className="text-[11px] opacity-70">Lower rent</span>
                </button>
              </div>
            </div>

            {/* 4. Transportation Preference */}
            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                <Bus className="h-3.5 w-3.5" />
                4. Transportation Preference
              </label>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {TRANSPORT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = transport === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTransport(opt.id)}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                        active
                          ? "border-sq-royal bg-sq-ice text-sq-navy ring-1 ring-sq-royal/25"
                          : "border-sq-ice bg-sq-white text-sq-navy/80 hover:bg-sq-mist"
                      }`}
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-sq-royal" />
                      <div>
                        <p className="text-xs font-bold">{opt.label}</p>
                        <p className="text-[11px] opacity-70">{opt.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Lifestyle Preset */}
            <div>
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                <Sparkles className="h-3.5 w-3.5" />
                5. Living Style Preset
              </label>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {LIFESTYLE_PRESETS.map((preset) => {
                  const active = lifestyle === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLifestyle(preset.id)}
                      className={`rounded-xl border px-2.5 py-2.5 text-center transition-all ${
                        active
                          ? "border-sq-navy bg-sq-navy text-sq-white shadow-sm"
                          : "border-sq-ice bg-sq-mist text-sq-navy hover:border-sq-royal/40"
                      }`}
                    >
                      <p className="text-xs font-bold">{preset.label}</p>
                      <p
                        className={`mt-0.5 text-[10px] ${
                          active ? "text-sq-ice/80" : "text-sq-navy/55"
                        }`}
                      >
                        {preset.multiplier === 1
                          ? "Baseline"
                          : `${Math.round(preset.multiplier * 100)}%`}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 text-[11px] text-sq-navy/55">
                Adjusts flexible costs (food, utilities, personal) while keeping
                rent &amp; transit exact.
              </p>
            </div>

            {/* 6. Contingency Buffer */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                  6. Contingency Buffer
                </label>
                <span className="font-mono text-xs font-bold text-sq-navy">
                  +{bufferPct}%
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {[0, 5, 10, 15].map((pct) => {
                  const active = bufferPct === pct;
                  return (
                    <button
                      key={pct}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBufferPct(pct)}
                      className={`rounded-xl border py-2 text-xs font-bold transition-all ${
                        active
                          ? "border-sq-royal bg-sq-ice text-sq-royal ring-1 ring-sq-royal/25"
                          : "border-sq-ice bg-sq-white text-sq-navy/75 hover:bg-sq-mist"
                      }`}
                    >
                      {pct === 0 ? "None" : `+${pct}%`}
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 text-[11px] text-sq-navy/55">
                Optional safety margin for travel or unexpected seasonal expenses.
              </p>
            </div>

            {/* 7. Annual Tuition & Travel Expenses Baseline (when available) */}
            <div className="border-t border-sq-ice pt-5">
              {hasStudyBaseline ? (
                <div className="rounded-2xl border border-sq-royal/20 bg-sq-mist p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-sq-royal">
                      <GraduationCap className="h-4 w-4" />
                      Tuition &amp; Travel Baseline
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={includeStudyAndTravel}
                      onClick={() => setIncludeStudyAndTravel((v) => !v)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                        includeStudyAndTravel
                          ? "bg-sq-royal text-sq-white"
                          : "bg-sq-white text-sq-navy/70 ring-1 ring-sq-ice"
                      }`}
                    >
                      {includeStudyAndTravel ? "Included" : "Living Only"}
                    </button>
                  </div>
                  <div className="mt-3 space-y-1.5 text-xs text-sq-navy/80">
                    <div className="flex items-center justify-between">
                      <span>Annual Tuition / Study Cost</span>
                      <span className="font-mono font-bold text-sq-navy">
                        {formatCurrencyCodeAmount(annualTuitionLocal, selectedCity.currency)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Estimated Travel Expenses</span>
                      <span className="font-mono font-bold text-sq-navy">
                        {formatCurrencyCodeAmount(travelExpensesLocal, selectedCity.currency)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-sq-ice bg-sq-mist/70 p-3.5 text-xs text-sq-navy/70">
                  <span className="font-semibold text-sq-navy">
                    Tuition &amp; Travel:
                  </span>{" "}
                  {studyBaseline.note}
                </div>
              )}
            </div>

            {/* Compare Toggle */}
            <div className="border-t border-sq-ice pt-5">
              <button
                type="button"
                aria-pressed={compareEnabled}
                onClick={() => setCompareEnabled((v) => !v)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                  compareEnabled
                    ? "border-sq-royal bg-sq-royal text-sq-white shadow-sm"
                    : "border-sq-royal/25 bg-sq-mist text-sq-royal hover:bg-sq-ice"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <GitCompareArrows className="h-4 w-4" />
                  Compare With Another City
                </span>
                <span className="text-xs uppercase tracking-wider opacity-85">
                  {compareEnabled ? "On" : "Off"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT — Results & Breakdown Panel */}
        <div className="space-y-6 lg:col-span-7">
          {/* Summary Hero Card */}
          <div className="overflow-hidden rounded-3xl border border-sq-royal/15 bg-gradient-to-br from-[#071529] via-[#0F3666] to-[#145DA0] p-6 text-sq-white shadow-[0_24px_60px_rgba(11,31,58,0.22)] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sq-white/15 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sq-ice/75">
                  {selectedCity.countryName} ·{" "}
                  {accommodation === "city-centre"
                    ? "City Centre"
                    : "Outside Centre"}{" "}
                  · {activeLifestyle.label}
                </p>
                <h2 className="mt-1 text-3xl font-bold tracking-tight">
                  {selectedCity.name}
                </h2>
              </div>

              {/* Exchange Rate Status */}
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                    baseEstimate.isFallbackRate
                      ? "bg-amber-400/20 text-amber-100 ring-1 ring-amber-300/35"
                      : "bg-emerald-400/20 text-emerald-100 ring-1 ring-emerald-300/35"
                  }`}
                >
                  {baseEstimate.isFallbackRate ? (
                    <AlertTriangle className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {isLoadingRates
                    ? "Updating FX rate..."
                    : baseEstimate.isFallbackRate
                      ? "Fallback Rate (Cached)"
                      : "Live Exchange Rate"}
                </div>
                <button
                  type="button"
                  onClick={() => void fetchRates(true)}
                  disabled={isLoadingRates}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-sq-ice/80 transition-colors hover:text-sq-white disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${isLoadingRates ? "animate-spin" : ""}`}
                  />
                  1 {selectedCity.currency} = {baseEstimate.exchangeRateToNpr}{" "}
                  NPR · {formatRateDate(baseEstimate.rateRetrievedAt)}
                </button>
              </div>
            </div>

            {/* Horizon Switcher */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex rounded-xl bg-sq-white/10 p-1"
                role="tablist"
                aria-label="Estimate time horizon"
              >
                {HORIZON_OPTIONS.map((opt) => {
                  const active = horizon === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHorizon(opt.id)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "bg-sq-white text-sq-navy shadow-sm"
                          : "text-sq-ice/80 hover:text-sq-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => void handleCopySummary()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sq-white/20 bg-sq-white/10 px-3 py-1.5 text-xs font-semibold text-sq-white transition-colors hover:bg-sq-white/20"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sq-white/20 bg-sq-white/10 px-3 py-1.5 text-xs font-semibold text-sq-white transition-colors hover:bg-sq-white/20"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
              </div>
            </div>

            {/* Dual-Currency Headline Totals */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${selectedCity.id}-${includeStudyAndTravel}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
                className="mt-5 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-sq-white/15 bg-sq-white/8 p-5 backdrop-blur-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sq-ice/75">
                      {activeHorizon.label} Living Cost
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-sq-white sm:text-4xl">
                      <AnimatedCounter
                        value={horizonTotalLocal}
                        prefix={localSymbol}
                        duration={0.45}
                      />
                    </p>
                    <p className="mt-1.5 font-mono text-sm font-semibold text-[#9AC7F2]">
                      <AnimatedCounter
                        value={horizonTotalNpr}
                        prefix="NPR "
                        duration={0.45}
                      />
                    </p>
                  </div>

                  <div className="rounded-2xl border border-sq-white/15 bg-sq-white/8 p-5 backdrop-blur-xs">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sq-ice/75">
                      Annual Living (12 Months)
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-sq-white sm:text-4xl">
                      <AnimatedCounter
                        value={annualTotalLocal}
                        prefix={localSymbol}
                        duration={0.45}
                      />
                    </p>
                    <p className="mt-1.5 font-mono text-sm font-semibold text-[#9AC7F2]">
                      <AnimatedCounter
                        value={annualTotalNpr}
                        prefix="NPR "
                        duration={0.45}
                      />
                    </p>
                  </div>
                </div>

                {/* Annual Tuition / Study Cost + Travel + First-Year Total */}
                {hasStudyBaseline && includeStudyAndTravel && (
                  <div className="rounded-2xl border border-sq-white/20 bg-sq-white/12 p-5 backdrop-blur-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sq-white/15 pb-3">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sq-ice">
                        <GraduationCap className="h-4 w-4 text-[#8CC3F5]" />
                        First-Year Study, Travel &amp; Living Summary
                      </span>
                      <span className="rounded-full bg-sq-white/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sq-white">
                        {selectedCity.currency} → NPR
                      </span>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      <div>
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sq-ice/75">
                          <GraduationCap className="h-3.5 w-3.5 text-[#8CC3F5]" />
                          Annual Tuition / Study
                        </p>
                        <p className="mt-1 font-mono text-lg font-bold text-sq-white">
                          {formatCurrencyCodeAmount(annualTuitionLocal, selectedCity.currency)}
                        </p>
                        <p className="font-mono text-xs text-[#9AC7F2]">
                          {formatNpr(annualTuitionNpr)}
                        </p>
                      </div>

                      <div>
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sq-ice/75">
                          <Plane className="h-3.5 w-3.5 text-[#8CC3F5]" />
                          Travel Expenses
                        </p>
                        <p className="mt-1 font-mono text-lg font-bold text-sq-white">
                          {formatCurrencyCodeAmount(travelExpensesLocal, selectedCity.currency)}
                        </p>
                        <p className="font-mono text-xs text-[#9AC7F2]">
                          {formatNpr(travelExpensesNpr)}
                        </p>
                      </div>

                      <div className="rounded-xl border border-sq-white/20 bg-sq-navy/55 p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#9AC7F2]">
                          Est. First-Year Total
                        </p>
                        <p className="mt-1 font-mono text-xl font-extrabold text-sq-white">
                          <AnimatedCounter
                            value={firstYearTotalLocal}
                            prefix={localSymbol}
                            duration={0.45}
                          />
                        </p>
                        <p className="font-mono text-xs font-semibold text-[#9AC7F2]">
                          <AnimatedCounter
                            value={firstYearTotalNpr}
                            prefix="NPR "
                            duration={0.45}
                          />
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {ratesError && (
              <p className="mt-4 rounded-xl bg-amber-400/15 px-3.5 py-2 text-xs text-amber-100">
                {ratesError}
              </p>
            )}
          </div>

          {/* Itemized Breakdown + Synchronized Donut Chart */}
          <div className="rounded-3xl border border-sq-ice bg-sq-white p-6 shadow-sq-card sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sq-ice pb-4">
              <h3 className="text-xl font-bold text-sq-navy">
                {activeHorizon.label} Expense Breakdown
              </h3>
              <span className="rounded-full bg-sq-ice px-3 py-1 font-mono text-xs font-semibold text-sq-royal">
                {selectedCity.currency} + NPR
              </span>
            </div>

            <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-center">
              {/* Interactive Donut Chart */}
              <div className="md:col-span-4">
                <ExpenseDonutChart
                  slices={donutSlices}
                  totalLabel={formatLocalCurrency(
                    scaledMonthly.totalLocal,
                    selectedCity.currency
                  )}
                  hoveredKey={hoveredKey}
                  onHover={setHoveredKey}
                />
                <p className="mt-3 text-center text-[11px] text-sq-navy/55">
                  Hover segments to inspect category share
                </p>
              </div>

              {/* Synchronized Itemized Bars */}
              <div className="space-y-4 md:col-span-8">
                {BREAKDOWN_META.map((item) => {
                  const Icon = item.icon;
                  const monthlyAmount = scaledMonthly.breakdown[item.key];
                  const shownLocal = monthlyAmount * activeHorizon.months;
                  const shownNpr = shownLocal * baseEstimate.exchangeRateToNpr;
                  const pct = Math.round(
                    (monthlyAmount / Math.max(1, scaledMonthly.totalLocal)) * 100
                  );
                  const isHovered = hoveredKey === item.key;

                  return (
                    <div
                      key={item.key}
                      onMouseEnter={() => setHoveredKey(item.key)}
                      onMouseLeave={() => setHoveredKey(null)}
                      className={`rounded-xl p-2 transition-colors ${
                        isHovered ? "bg-sq-mist" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sq-mist text-sq-royal ring-1 ring-sq-ice">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-sq-navy">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-sq-navy/55">
                              {pct}% share
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-sm font-bold text-sq-navy">
                            {formatLocalCurrency(shownLocal, selectedCity.currency)}
                          </p>
                          <p className="font-mono text-xs text-sq-royal">
                            {formatNpr(shownNpr)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-sq-ice">
                        <motion.div
                          initial={false}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.45, ease: MOTION_EASE.outExpo }}
                          className={`h-full rounded-full ${item.barClass}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Honest Disclaimer */}
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-sq-royal/15 bg-sq-mist p-4 text-xs leading-relaxed text-sq-navy/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sq-royal" />
              <div>
                <p className="font-semibold text-sq-navy">
                  Estimate &amp; Data Disclaimer
                </p>
                <p className="mt-1">
                  All figures displayed are{" "}
                  <strong>indicative cost estimates</strong> for planning and
                  comparison only and may change. Actual expenses vary by
                  institution, course, personal lifestyle, neighbourhood,
                  season, travel bookings, and exchange rate fluctuations.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-sq-ice pt-5 print:hidden">
              <p className="text-xs text-sq-navy/60">
                Want to review your budget with our Chitwan team?
              </p>
              <Link
                href="/book-appointment"
                className="group inline-flex items-center gap-2 rounded-xl bg-sq-royal px-5 py-2.5 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-cobalt"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side City Comparison Drawer */}
      <AnimatePresence initial={false}>
        {compareEnabled && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: MOTION_EASE.outExpo }}
            className="overflow-hidden rounded-3xl border border-sq-royal/20 bg-sq-white p-6 shadow-sq-card sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-sq-ice pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                  <GitCompareArrows className="h-4 w-4" />
                  Side-by-Side Comparison ({activeHorizon.label})
                </p>
                <h3 className="mt-1 text-2xl font-bold text-sq-navy">
                  {selectedCity.name} vs {compareCity.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sq-compare-city"
                  className="text-xs font-semibold text-sq-navy/70"
                >
                  Compare with:
                </label>
                <select
                  id="sq-compare-city"
                  value={compareCityId}
                  onChange={(e) => setCompareCityId(e.target.value)}
                  className="rounded-xl border border-sq-ice bg-sq-mist px-3 py-2 text-sm font-semibold text-sq-navy focus:border-sq-royal focus:outline-none"
                >
                  {CITY_COST_PROFILES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name}, {city.countryName} ({city.currency})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-sq-ice bg-sq-mist p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-sq-royal">
                  {selectedCity.name} ({selectedCity.countryName})
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-sq-navy">
                  {formatLocalCurrency(horizonTotalLocal, selectedCity.currency)}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-sq-royal">
                  {formatNpr(horizonTotalNpr)}
                </p>
              </div>

              <div className="rounded-2xl border border-sq-ice bg-sq-mist p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-sq-royal">
                  {compareCity.name} ({compareCity.countryName})
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-sq-navy">
                  {formatLocalCurrency(
                    compareResult.horizonLocal,
                    compareCity.currency
                  )}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-sq-royal">
                  {formatNpr(compareResult.horizonNpr)}
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-2xl bg-sq-navy p-5 text-sq-white">
                <p className="text-xs font-bold uppercase tracking-wider text-sq-ice/75">
                  NPR Difference ({activeHorizon.label})
                </p>
                <p className="mt-2 font-mono text-2xl font-bold">
                  {compareDiffNpr === 0
                    ? "Equal"
                    : `${compareDiffNpr > 0 ? "+" : "-"}${formatNpr(Math.abs(compareDiffNpr))}`}
                </p>
                <p className="mt-1 text-xs text-sq-ice/80">
                  {compareDiffNpr === 0
                    ? "Both cities estimate to the same NPR total."
                    : compareDiffNpr > 0
                      ? `${compareCity.name} estimates higher than ${selectedCity.name}.`
                      : `${compareCity.name} estimates lower than ${selectedCity.name}.`}
                </p>
              </div>
            </div>

            {/* Category-by-Category Comparison Table (in NPR) */}
            <div className="mt-6 overflow-x-auto rounded-2xl border border-sq-ice">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-sq-mist text-sq-navy">
                  <tr>
                    <th className="px-4 py-3 font-bold">Category ({activeHorizon.label})</th>
                    <th className="px-4 py-3 font-bold">{selectedCity.name} (NPR)</th>
                    <th className="px-4 py-3 font-bold">{compareCity.name} (NPR)</th>
                    <th className="px-4 py-3 font-bold">Difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sq-ice">
                  {BREAKDOWN_META.map((item) => {
                    const leftNpr = Math.round(
                      scaledMonthly.breakdown[item.key] *
                        activeHorizon.months *
                        baseEstimate.exchangeRateToNpr
                    );
                    const rightNpr = Math.round(
                      compareResult.breakdown[item.key] *
                        activeHorizon.months *
                        compareResult.rateToNpr
                    );
                    const diff = rightNpr - leftNpr;
                    return (
                      <tr key={item.key} className="bg-sq-white">
                        <td className="px-4 py-3 font-semibold text-sq-navy">
                          {item.label}
                        </td>
                        <td className="px-4 py-3 font-mono text-sq-navy/85">
                          {formatNpr(leftNpr)}
                        </td>
                        <td className="px-4 py-3 font-mono text-sq-navy/85">
                          {formatNpr(rightNpr)}
                        </td>
                        <td
                          className={`px-4 py-3 font-mono font-semibold ${
                            diff > 0
                              ? "text-sq-royal"
                              : diff < 0
                                ? "text-emerald-700"
                                : "text-sq-navy/50"
                          }`}
                        >
                          {diff === 0
                            ? "—"
                            : `${diff > 0 ? "+" : "-"}${formatNpr(Math.abs(diff))}`}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
