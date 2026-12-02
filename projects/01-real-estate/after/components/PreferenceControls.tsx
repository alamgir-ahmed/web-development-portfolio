"use client";

import { currencies, RATES_AS_OF } from "@/lib/money";
import { setCurrency, setUnit, usePreferences } from "@/lib/preferences";
import type { DisplayCurrency } from "@/lib/money";
import type { AreaUnit } from "@/lib/units";

/** Currency and area-unit switchers. Choices are remembered in this browser. */
export function PreferenceControls({ idPrefix, stacked = false }: { idPrefix: string; stacked?: boolean }) {
  const { currency, unit } = usePreferences();
  const selectClass =
    "rounded-full border border-line bg-paper py-1.5 pl-3 pr-8 text-sm font-semibold text-ink hover:border-ink/40 cursor-pointer";

  return (
    <div className={stacked ? "grid grid-cols-2 gap-3" : "flex items-center gap-2"}>
      <div className={stacked ? "flex flex-col gap-1" : undefined}>
        <label htmlFor={`${idPrefix}-currency`} className={stacked ? "text-sm font-semibold text-slate" : "sr-only"}>
          Currency
        </label>
        <select
          id={`${idPrefix}-currency`}
          value={currency}
          onChange={(e) => setCurrency(e.target.value as DisplayCurrency)}
          className={selectClass}
          title={`Indicative rates as of ${RATES_AS_OF}`}
        >
          <option value="LOCAL">Local currency</option>
          {currencies.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
      </div>
      <div className={stacked ? "flex flex-col gap-1" : undefined}>
        <label htmlFor={`${idPrefix}-unit`} className={stacked ? "text-sm font-semibold text-slate" : "sr-only"}>
          Area unit
        </label>
        <select id={`${idPrefix}-unit`} value={unit} onChange={(e) => setUnit(e.target.value as AreaUnit)} className={selectClass}>
          <option value="sqft">sq ft</option>
          <option value="m2">m²</option>
        </select>
      </div>
    </div>
  );
}
