import { NextResponse } from "next/server";
import { FALLBACK_EXCHANGE_RATES } from "@/data/estimator";
import type { CurrencyCode, ExchangeRateSnapshot } from "@/types";

const TARGET_CURRENCIES: readonly CurrencyCode[] = [
  "AUD",
  "NZD",
  "GBP",
  "USD",
  "KRW",
  "EUR",
] as const;

const CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

let cachedSnapshot: { data: ExchangeRateSnapshot; expiresAt: number } | null =
  null;

function parseRatesToNpr(
  rawRates: Record<string, unknown>,
  baseIsNpr: boolean
): Record<CurrencyCode, number> | null {
  const result = {} as Record<CurrencyCode, number>;

  for (const code of TARGET_CURRENCIES) {
    const val = rawRates[code];
    if (typeof val !== "number" || !Number.isFinite(val) || val <= 0) {
      return null;
    }
    // If the API returns base = NPR (1 NPR = x AUD), invert to get 1 AUD = y NPR.
    const toNpr = baseIsNpr ? 1 / val : val;
    if (!Number.isFinite(toNpr) || toNpr <= 0) return null;
    result[code] = Number(toNpr.toFixed(toNpr < 1 ? 4 : 2));
  }

  return result;
}

/**
 * GET /api/rates
 * Server-side exchange-rate endpoint returning AUD, NZD, GBP, USD, EUR → NPR.
 * - Keeps API keys strictly server-side (SRS Security NFR).
 * - Uses in-memory caching to minimize external API calls (SRS Performance NFR).
 * - Gracefully falls back to last cached or stored fallback rates with `isFallback: true`.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get("refresh") === "1";

  if (!forceRefresh && cachedSnapshot && Date.now() < cachedSnapshot.expiresAt) {
    return NextResponse.json(cachedSnapshot.data, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  }

  const configuredUrl = process.env.EXCHANGE_RATE_API_URL?.trim();
  const apiKey = process.env.EXCHANGE_RATE_API_KEY?.trim();

  // Default free, keyless endpoint returning NPR base rates if no custom URL is configured.
  const endpoint =
    configuredUrl || "https://open.er-api.com/v6/latest/NPR";

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const headers: HeadersInit = { Accept: "application/json" };
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const res = await fetch(endpoint, {
      headers,
      signal: controller.signal,
      cache: "no-store",
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`FX API returned status ${res.status}`);
    }

    const payload = (await res.json()) as {
      rates?: Record<string, unknown>;
      conversion_rates?: Record<string, unknown>;
      base_code?: string;
      base?: string;
    };

    const rawRates = payload.rates ?? payload.conversion_rates;
    const baseCode = (payload.base_code ?? payload.base ?? "NPR").toUpperCase();

    if (!rawRates) {
      throw new Error("FX API response missing rates object");
    }

    let ratesToNpr: Record<CurrencyCode, number> | null = null;

    if (baseCode === "NPR") {
      ratesToNpr = parseRatesToNpr(rawRates, true);
    } else if (typeof rawRates.NPR === "number" && rawRates.NPR > 0) {
      // Handle APIs keyed to USD/EUR by cross-converting through NPR.
      const nprPerBase = rawRates.NPR;
      const converted = {} as Record<CurrencyCode, number>;
      let valid = true;
      for (const code of TARGET_CURRENCIES) {
        const perBase = code === baseCode ? 1 : rawRates[code];
        if (typeof perBase !== "number" || perBase <= 0) {
          valid = false;
          break;
        }
        converted[code] = Number((nprPerBase / perBase).toFixed(2));
      }
      if (valid) ratesToNpr = converted;
    }

    if (!ratesToNpr) {
      throw new Error("Unable to parse target currency rates");
    }

    const snapshot: ExchangeRateSnapshot = {
      base: "NPR",
      ratesToNpr,
      retrievedAt: new Date().toISOString(),
      isFallback: false,
    };

    cachedSnapshot = {
      data: snapshot,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };

    return NextResponse.json(snapshot, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch {
    // Graceful fallback: return last cached live snapshot if available, else stored fallback.
    const fallbackSnapshot: ExchangeRateSnapshot = cachedSnapshot
      ? { ...cachedSnapshot.data, isFallback: true }
      : FALLBACK_EXCHANGE_RATES;

    return NextResponse.json(fallbackSnapshot, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
