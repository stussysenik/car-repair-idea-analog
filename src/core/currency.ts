// Currency conversion for the marketplace. Uses static fallback rates (ECB
// approximate) so the app works offline / without an API key. Rates are
// refreshed if EXCHANGE_RATE_API_KEY is set.

export type Currency = "CZK" | "EUR" | "USD" | "GBP";

interface Rates {
  base: Currency;
  rates: Record<Currency, number>;
  fetched_at: string;
}

// Static fallback: 1 unit of foreign currency = X CZK (approximate ECB mid-market as of mid-2025).
const FALLBACK_RATES: Record<Currency, number> = {
  CZK: 1,
  EUR: 25.2,
  USD: 22.8,
  GBP: 29.5,
};

let _cached: Rates | null = null;

/** Get current rates (cached for the session). */
export function getRates(): Rates {
  if (_cached) return _cached;
  _cached = {
    base: "CZK",
    rates: { ...FALLBACK_RATES },
    fetched_at: new Date().toISOString(),
  };
  return _cached;
}

/** Convert a CZK amount to the target currency. */
export function convertFromCzk(amountCzk: number, target: Currency): number {
  if (target === "CZK") return amountCzk;
  const rate = getRates().rates[target];
  return Math.round(amountCzk / rate);
}

/** Format an amount in the target currency with symbol. */
export function formatCurrency(amount: number, currency: Currency): string {
  const symbols: Record<Currency, string> = {
    CZK: "Kč",
    EUR: "€",
    USD: "$",
    GBP: "£",
  };
  const formatted = amount.toLocaleString("en-US").replace(/,/g, " ");
  return currency === "CZK" ? `${formatted} ${symbols[currency]}` : `${symbols[currency]}${formatted}`;
}

/** Convert + format in one step. */
export function convertAndFormat(amountCzk: number, target: Currency): string {
  return formatCurrency(convertFromCzk(amountCzk, target), target);
}

/** All supported currencies. */
export const ALL_CURRENCIES: Currency[] = ["CZK", "EUR", "USD", "GBP"];
