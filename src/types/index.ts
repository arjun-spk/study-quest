/**
 * Shared domain types for Study Quest (Updated SRS v2.0 + Change Requests 01 & 02).
 * Keeps regional/country/city data cleanly separated from calculation logic.
 *
 * Change Request 01: Canada replaced with Europe (regional destination supporting
 * country selection followed by city selection).
 * Change Request 02: Structured Gallery data model added for future Admin Edition support.
 */

export type DestinationSlug =
  | "australia"
  | "new-zealand"
  | "united-kingdom"
  | "united-states"
  | "south-korea"
  | "europe";

export type EstimatorCountrySlug =
  | "australia"
  | "new-zealand"
  | "united-kingdom"
  | "united-states"
  | "south-korea"
  | "germany"
  | "france"
  | "finland"
  | "ireland";

export type CurrencyCode = "AUD" | "NZD" | "GBP" | "USD" | "KRW" | "EUR";

export type AccommodationOption = "city-centre" | "outside-city-centre";

export type TransportationOption =
  | "public"
  | "personal"
  | "walking-cycling"
  | "mixed";

export interface MonthlyExpenseBreakdown {
  accommodation: number;
  foodAndGroceries: number;
  transportation: number;
  utilities: number;
  internetAndMobile: number;
  personalExpenses: number;
}

export interface CityCostProfile {
  id: string;
  name: string;
  countrySlug: EstimatorCountrySlug;
  countryName: string;
  regionSlug: DestinationSlug;
  currency: CurrencyCode;
  isPlaceholderData: boolean;
  accommodation: Record<AccommodationOption, number>;
  transportation: Record<TransportationOption, number>;
  foodAndGroceries: number;
  utilities: number;
  internetAndMobile: number;
  personalExpenses: number;
}

export interface DestinationCountry {
  slug: EstimatorCountrySlug;
  name: string;
  currency: CurrencyCode;
  cities: readonly string[];
}

export interface DestinationConfig {
  code: "AU" | "NZ" | "GB" | "US" | "KR" | "EU";
  name: string;
  slug: DestinationSlug;
  regionLabel: string;
  isRegional: boolean;
  imagePath: string;
  imageAlt: string;
  summary: string;
  tagline: string;
  highlights: readonly string[];
  currencies: readonly CurrencyCode[];
  countries: readonly DestinationCountry[];
  accentTone: "navy" | "royal" | "cobalt" | "slate";
  /** Optional timely notice badge (e.g. "Registration Opens Jan 8"). */
  notice?: string;
}

export interface ExchangeRateSnapshot {
  base: "NPR";
  ratesToNpr: Record<CurrencyCode, number>;
  retrievedAt: string; // ISO date string
  isFallback: boolean;
}

export interface DestinationStudyBaseline {
  annualTuitionLocal: number | null;
  travelExpensesLocal: number | null;
  currency: CurrencyCode;
  note: string;
}

export interface CostEstimateResult {
  city: CityCostProfile;
  accommodationOption: AccommodationOption;
  transportationOption: TransportationOption;
  monthlyLocal: MonthlyExpenseBreakdown;
  totalMonthlyLocal: number;
  totalAnnualLocal: number;
  exchangeRateToNpr: number;
  totalMonthlyNpr: number;
  totalAnnualNpr: number;
  rateRetrievedAt: string;
  isFallbackRate: boolean;
}

export type GalleryCategory =
  | "All"
  | "Events"
  | "Student Achievements"
  | "University Visits"
  | "Consultancy Activities"
  | "Workshops & Seminars"
  | "Office"
  | "Educational Exhibitions";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  description: string;
  dateLabel: string;
  isPlaceholder: boolean;
  aspect: "landscape" | "portrait" | "square";
  palette: "navy" | "royal" | "cobalt" | "ice";
  /** Optional real image path once Study Quest supplies official photography. */
  imageSrc?: string;
}
