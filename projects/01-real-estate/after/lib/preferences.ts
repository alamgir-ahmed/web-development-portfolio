"use client";

import { createLocalStore } from "@/lib/local-store";
import { currencies, type DisplayCurrency } from "@/lib/money";
import type { AreaUnit } from "@/lib/units";

export type Preferences = { currency: DisplayCurrency; unit: AreaUnit };

const DEFAULTS: Preferences = { currency: "LOCAL", unit: "sqft" };

function validate(value: unknown): Preferences | undefined {
  if (!value || typeof value !== "object") return undefined;
  const { currency, unit } = value as Partial<Preferences>;
  return {
    currency: currency === "LOCAL" || currencies.includes(currency as never) ? (currency as DisplayCurrency) : DEFAULTS.currency,
    unit: unit === "m2" || unit === "sqft" ? unit : DEFAULTS.unit,
  };
}

const store = createLocalStore<Preferences>("kk-preferences", DEFAULTS, validate);

export const usePreferences = store.useValue;

export function setCurrency(currency: DisplayCurrency) {
  store.set({ ...store.get(), currency });
}

export function setUnit(unit: AreaUnit) {
  store.set({ ...store.get(), unit });
}
