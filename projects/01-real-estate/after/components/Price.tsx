"use client";

import { priceDisplay } from "@/lib/money";
import { usePreferences } from "@/lib/preferences";
import type { CurrencyCode, ListingStatus } from "@/lib/types";

type Props = {
  price: number;
  currency: CurrencyCode;
  status: ListingStatus;
  size?: "md" | "lg";
};

/** Price in the visitor's chosen currency, with the original price when converted. */
export function Price({ price, currency, status, size = "md" }: Props) {
  const { currency: display } = usePreferences();
  const { primary, original, converted } = priceDisplay(price, currency, display);
  const perMonth = status === "rent" ? <span className="text-[0.8em] font-semibold text-slate"> / month</span> : null;

  return (
    <div>
      <p className={`font-display font-semibold text-ink ${size === "lg" ? "text-3xl sm:text-4xl" : "text-xl"}`}>
        {primary}
        {perMonth}
      </p>
      {converted && (
        <p className="mt-0.5 text-xs text-slate">
          Listed at {original}
          {status === "rent" ? " / month" : ""}
        </p>
      )}
    </div>
  );
}
