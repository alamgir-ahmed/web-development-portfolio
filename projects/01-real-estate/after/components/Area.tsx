"use client";

import { usePreferences } from "@/lib/preferences";
import { formatArea } from "@/lib/units";

/** Floor or land area in the visitor's chosen unit (sq ft or m²). */
export function Area({ sqft }: { sqft: number }) {
  const { unit } = usePreferences();
  return <>{formatArea(sqft, unit)}</>;
}
