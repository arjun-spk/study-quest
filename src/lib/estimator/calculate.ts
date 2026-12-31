import type {
  AccommodationOption,
  CityCostProfile,
  CostEstimateResult,
  CurrencyCode,
  ExchangeRateSnapshot,
  TransportationOption,
} from "@/types";

/**
 * Pure Student Living Cost Calculation Engine (SRS v2.0, Section 8.2)
 *
 * Formulas:
 * - Total Monthly Cost (Local) = Accommodation + Food & Groceries + Transportation
 *                              + Utilities + Internet/Mobile + Personal Expenses
 * - Total Annual Cost (Local)  = Total Monthly Cost × 12
 * - NPR Estimate               = Local Currency Estimate × Latest Retrieved Exchange Rate
 */
export function calculateLivingCost(params: {
  city: CityCostProfile;
  accommodationOption: AccommodationOption;
  transportationOption: TransportationOption;
  rates: ExchangeRateSnapshot;
}): CostEstimateResult {
  const { city, accommodationOption, transportationOption, rates } = params;

  const monthlyLocal = {
    accommodation: city.accommodation[accommodationOption],
    foodAndGroceries: city.foodAndGroceries,
    transportation: city.transportation[transportationOption],
    utilities: city.utilities,
    internetAndMobile: city.internetAndMobile,
    personalExpenses: city.personalExpenses,
  };

  const totalMonthlyLocal =
    monthlyLocal.accommodation +
    monthlyLocal.foodAndGroceries +
    monthlyLocal.transportation +
    monthlyLocal.utilities +
    monthlyLocal.internetAndMobile +
    monthlyLocal.personalExpenses;

  const totalAnnualLocal = totalMonthlyLocal * 12;

  const exchangeRateToNpr = rates.ratesToNpr[city.currency];
  const totalMonthlyNpr = Math.round(totalMonthlyLocal * exchangeRateToNpr);
  const totalAnnualNpr = Math.round(totalAnnualLocal * exchangeRateToNpr);

  return {
    city,
    accommodationOption,
    transportationOption,
    monthlyLocal,
    totalMonthlyLocal,
    totalAnnualLocal,
    exchangeRateToNpr,
    totalMonthlyNpr,
    totalAnnualNpr,
    rateRetrievedAt: rates.retrievedAt,
    isFallbackRate: rates.isFallback,
  };
}

const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  AUD: "A$",
  NZD: "NZ$",
  GBP: "£",
  USD: "$",
  KRW: "₩",
  EUR: "€",
};

export function getCurrencySymbol(currency: CurrencyCode): string {
  return CURRENCY_SYMBOLS[currency];
}

export function formatLocalCurrency(
  amount: number,
  currency: CurrencyCode
): string {
  return `${CURRENCY_SYMBOLS[currency]}${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatCurrencyCodeAmount(
  amount: number,
  currency: CurrencyCode
): string {
  return `${currency} ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatNpr(amount: number): string {
  return `NPR ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatRateDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
