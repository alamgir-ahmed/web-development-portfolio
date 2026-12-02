export type AreaUnit = "sqft" | "m2";

export const SQFT_PER_M2 = 10.7639;

export const unitLabels: Record<AreaUnit, string> = {
  sqft: "sq ft",
  m2: "m²",
};

export function fromSqft(sqft: number, unit: AreaUnit): number {
  return unit === "sqft" ? sqft : sqft / SQFT_PER_M2;
}

export function toSqft(value: number, unit: AreaUnit): number {
  return unit === "sqft" ? value : value * SQFT_PER_M2;
}

export function formatArea(sqft: number, unit: AreaUnit): string {
  return `${Math.round(fromSqft(sqft, unit)).toLocaleString("en-US")} ${unitLabels[unit]}`;
}
