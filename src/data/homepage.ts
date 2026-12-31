import type { CurrencyCode, DestinationSlug } from "@/types";

export interface ConsultancyService {
  id: string;
  title: string;
  description: string;
  icon: "compass" | "calculator" | "book" | "users" | "map" | "calendar";
}

/**
 * Consultancy Services aligned strictly with SRS v2.0.
 * No out-of-scope promises (e.g., online payments, live bookings, guaranteed admissions).
 */
export const CONSULTANCY_SERVICES: readonly ConsultancyService[] = [
  {
    id: "destination-guidance",
    title: "Study Destination Guidance",
    description:
      "Clear comparisons and study guidance covering Australia, New Zealand, the United Kingdom, the United States, and Europe (Germany, France, Finland, Ireland).",
    icon: "map",
  },
  {
    id: "living-cost-planning",
    title: "Living Cost Estimation",
    description:
      "Structured monthly and annual expense planning across accommodation, food, transport, utilities, and personal costs in local currency and NPR.",
    icon: "calculator",
  },
  {
    id: "student-resources",
    title: "Preparation Checklists & Guides",
    description:
      "Curated FAQs, student checklists, and practical resources to help prospective students organize their research before consulting.",
    icon: "book",
  },
  {
    id: "personal-consultation",
    title: "One-on-One Consultation Enquiries",
    description:
      "Submit your preferred destination and time online so our consultancy staff can follow up directly with tailored academic guidance.",
    icon: "calendar",
  },
  {
    id: "workshops-events",
    title: "Information Sessions & Events",
    description:
      "Student briefings, workshops, and educational exhibitions designed to answer real questions about studying internationally.",
    icon: "users",
  },
  {
    id: "pathway-exploration",
    title: "Country & City Exploration",
    description:
      "Explore city options side by side — including regional multi-country choices across Europe — before finalizing your next steps.",
    icon: "compass",
  },
] as const;

export const STUDY_JOURNEY_STEPS = [
  {
    step: "01",
    title: "Explore Destinations",
    description:
      "Browse Australia, New Zealand, the UK, the USA, and Europe (Germany, France, Finland, Ireland) to compare study environments and cities.",
  },
  {
    step: "02",
    title: "Contact Study Quest",
    description:
      "Submit an online consultation enquiry with your preferred destination, contact details, and convenient date/time.",
  },
  {
    step: "03",
    title: "Receive Consultation",
    description:
      "Our consultancy team follows up to discuss your goals, available options, and realistic living-cost expectations.",
  },
  {
    step: "04",
    title: "Plan the Next Steps",
    description:
      "Use verified checklists, resources, and cost estimates to prepare thoughtfully for your international education journey.",
  },
] as const;

export interface EstimatorPreviewItem {
  slug: DestinationSlug;
  label: string;
  shortLabel: string;
  sampleCity: string;
  currency: CurrencyCode;
  /** Illustrative baseline shares ONLY — NOT verified living cost figures. */
  shares: {
    accommodation: number;
    food: number;
    transport: number;
    utilitiesAndMobile: number;
    personal: number;
  };
  sampleMonthlyLabel: string;
  sampleNprLabel: string;
}

/**
 * ILLUSTRATIVE PREVIEW ONLY — Full calculation engine & verified figures arrive in Phase 4.
 * Explicitly displays placeholder labels so no figure is misrepresented as live data.
 */
export const ESTIMATOR_PREVIEW_DATA: readonly EstimatorPreviewItem[] = [
  {
    slug: "australia",
    label: "Australia",
    shortLabel: "AU",
    sampleCity: "Sydney · Melbourne · Brisbane · Perth",
    currency: "AUD",
    shares: { accommodation: 50, food: 20, transport: 10, utilitiesAndMobile: 10, personal: 10 },
    sampleMonthlyLabel: "AUD · Monthly & Annual",
    sampleNprLabel: "Live FX + Cached Fallback to NPR",
  },
  {
    slug: "new-zealand",
    label: "New Zealand",
    shortLabel: "NZ",
    sampleCity: "Auckland · Wellington · Christchurch · Dunedin",
    currency: "NZD",
    shares: { accommodation: 47, food: 22, transport: 11, utilitiesAndMobile: 10, personal: 10 },
    sampleMonthlyLabel: "NZD · Monthly & Annual",
    sampleNprLabel: "Live FX + Cached Fallback to NPR",
  },
  {
    slug: "united-kingdom",
    label: "United Kingdom",
    shortLabel: "UK",
    sampleCity: "London · Manchester · Birmingham · Edinburgh",
    currency: "GBP",
    shares: { accommodation: 48, food: 21, transport: 12, utilitiesAndMobile: 9, personal: 10 },
    sampleMonthlyLabel: "GBP · Monthly & Annual",
    sampleNprLabel: "Live FX + Cached Fallback to NPR",
  },
  {
    slug: "united-states",
    label: "United States",
    shortLabel: "US",
    sampleCity: "New York · Boston · Chicago · Austin",
    currency: "USD",
    shares: { accommodation: 52, food: 19, transport: 9, utilitiesAndMobile: 10, personal: 10 },
    sampleMonthlyLabel: "USD · Monthly & Annual",
    sampleNprLabel: "Live FX + Cached Fallback to NPR",
  },
  {
    slug: "south-korea",
    label: "South Korea",
    shortLabel: "KR",
    sampleCity: "Seoul · Busan · Incheon · Daegu",
    currency: "KRW",
    shares: { accommodation: 39, food: 28, transport: 10, utilitiesAndMobile: 11, personal: 12 },
    sampleMonthlyLabel: "KRW · Monthly & Annual",
    sampleNprLabel: "Live FX + Cached Fallback to NPR",
  },
  {
    slug: "europe",
    label: "Europe",
    shortLabel: "EU",
    sampleCity: "Germany · France · Finland · Ireland",
    currency: "EUR",
    shares: { accommodation: 46, food: 22, transport: 11, utilitiesAndMobile: 11, personal: 10 },
    sampleMonthlyLabel: "EUR per selected country",
    sampleNprLabel: "Country → City selector + NPR",
  },
] as const;
