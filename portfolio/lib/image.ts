import { assets, type AssetVariant } from "./assets.ts";

/** Returns the variants of an image, smallest first. Throws at build time if the key is wrong. */
export function variants(key: string): AssetVariant[] {
  const v = assets[key];
  if (!v || v.length === 0) throw new Error(`Unknown image asset: ${key}`);
  return [...v].sort((a, b) => a.width - b.width);
}
