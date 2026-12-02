import type { CurrencyCode } from "./types.ts";

export const currencies: CurrencyCode[] = ["USD", "EUR", "MYR", "THB", "MXN", "NZD"];

/** "LOCAL" shows each listing in its own currency. */
export type DisplayCurrency = CurrencyCode | "LOCAL";

/**
 * Indicative conversion rates (1 USD = x). Fixed demo values for this portfolio
 * project, not live market rates. Prices are converted for comparison only.
 */
export const USD_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  MYR: 4.45,
  THB: 34.5,
  MXN: 18.5,
  NZD: 1.68,
};
export const RATES_AS_OF = "1 December 2026";

const SYMBOLS: Record<CurrencyCode, string> = {
  USD: "US$",
  EUR: "€",
  MYR: "RM",
  THB: "฿",
  MXN: "MX$",
  NZD: "NZ$",
};

export const currencyLabels: Record<CurrencyCode, string> = {
  USD: "US dollar",
  EUR: "Euro",
  MYR: "Malaysian ringgit",
  THB: "Thai baht",
  MXN: "Mexican peso",
  NZD: "New Zealand dollar",
};

export function convert(amount: number, from: CurrencyCode, to: CurrencyCode): number {
  if (from === to) return amount;
  return (amount / USD_RATES[from]) * USD_RATES[to];
}

export function toUsd(amount: number, from: CurrencyCode): number {
  return convert(amount, from, "USD");
}

/** Rounds converted prices to a sensible precision so they don't look falsely exact. */
function roundForDisplay(amount: number): number {
  if (amount >= 1_000_000) return Math.round(amount / 1_000) * 1_000;
  if (amount >= 10_000) return Math.round(amount / 100) * 100;
  return Math.round(amount);
}

export function formatMoney(amount: number, currency: CurrencyCode): string {
  return `${SYMBOLS[currency]}${Math.round(amount).toLocaleString("en-US")}`;
}

export type PriceDisplay = {
  /** Main price in the visitor's chosen currency. */
  primary: string;
  /** Original listing price, shown when the main price is converted. */
  original?: string;
  converted: boolean;
};

export function priceDisplay(price: number, listingCurrency: CurrencyCode, display: DisplayCurrency): PriceDisplay {
  const original = formatMoney(price, listingCurrency);
  if (display === "LOCAL" || display === listingCurrency) return { primary: original, converted: false };
  const value = roundForDisplay(convert(price, listingCurrency, display));
  return { primary: `≈ ${formatMoney(value, display)}`, original, converted: true };
}

/** The currency used for price filters: the chosen currency, or USD when showing local prices. */
export function filterCurrency(display: DisplayCurrency): CurrencyCode {
  return display === "LOCAL" ? "USD" : display;
}
