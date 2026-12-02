/*
 * Data integrity checks for the AFTER website's listing data.
 * Run from projects/01-real-estate:  node tests/check_after_data.ts
 * (Node.js 22.18+ runs TypeScript directly by stripping the types.)
 */
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { agents } from "../after/lib/agents.ts";
import { destinations } from "../after/lib/destinations.ts";
import { listings } from "../after/lib/listings.ts";
import { photos } from "../after/lib/photo-credits.ts";

type Result = [name: string, ok: boolean, detail?: string];
const results: Result[] = [];
const check = (name: string, ok: boolean, detail = "") => results.push([name, ok, detail]);
const publicDir = join(import.meta.dirname, "..", "after", "public");

// Rough bounding boxes [minLat, maxLat, minLng, maxLng] for each country.
const bounds: Record<string, [number, number, number, number]> = {
  malaysia: [0.8, 7.5, 99.5, 119.5],
  thailand: [5.5, 20.5, 97.3, 105.7],
  portugal: [32.4, 42.2, -17.3, -6.1],
  mexico: [14.5, 32.8, -117.2, -86.7],
  "new-zealand": [-47.5, -34.3, 166.3, 178.6],
};

const dupes = (values: string[]) => values.filter((v, i) => values.indexOf(v) !== i);
check(`${listings.length} listings loaded`, listings.length === 18);
check("Listing IDs are unique", dupes(listings.map((l) => l.id)).length === 0, dupes(listings.map((l) => l.id)).join(", "));
check("Slugs are unique", dupes(listings.map((l) => l.slug)).length === 0, dupes(listings.map((l) => l.slug)).join(", "));
check("Slugs are URL-safe", listings.every((l) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(l.slug)));

const badAgent = listings.filter((l) => !agents.some((a) => a.id === l.agentId && a.country === l.country));
check("Every listing has an agent from its own country", badAgent.length === 0, badAgent.map((l) => l.id).join(", "));

const badCurrency = listings.filter((l) => destinations.find((d) => d.slug === l.country)?.currency !== l.currency);
check("Listing currency matches its country", badCurrency.length === 0, badCurrency.map((l) => l.id).join(", "));

const outside = listings.filter((l) => {
  const [a, b, c, d] = bounds[l.country];
  const [lat, lng] = l.location;
  return lat < a || lat > b || lng < c || lng > d;
});
check("Map locations fall inside their country", outside.length === 0, outside.map((l) => l.id).join(", "));

check("Every listing has 5 photos, exterior first",
  listings.every((l) => l.photos.length === 5 && photos[l.photos[0]].src.includes("/exterior/")));
const exteriors = listings.map((l) => l.photos[0]);
check("Each listing has its own exterior photo", dupes(exteriors).length === 0, dupes(exteriors).join(", "));

const missing = Object.values(photos).filter((p) => !existsSync(join(publicDir, p.src)) || statSync(join(publicDir, p.src)).size < 10_000);
check(`All ${Object.keys(photos).length} photo files exist on disk`, missing.length === 0, missing.map((p) => p.src).join(", "));
check("Every photo has alt text and a credit", Object.values(photos).every((p) => p.alt.length > 10 && p.photographer && p.source.startsWith("https://unsplash.com/photos/")));

const unusedPhotos = Object.keys(photos).filter((k) => !listings.some((l) => (l.photos as string[]).includes(k)) && !destinations.some((d) => d.photo === k) && k !== "hero-villa");
check("No unused photos", unusedPhotos.length === 0, unusedPhotos.join(", "));

check("Every country has at least 3 listings", destinations.every((d) => listings.filter((l) => l.country === d.slug).length >= 3));
check("Every country has a rental and a sale", destinations.every((d) => ["sale", "rent"].every((s) => listings.some((l) => l.country === d.slug && l.status === s))));
check("Prices, sizes and rooms are positive", listings.every((l) => l.price > 0 && l.builtSqft > 0 && l.beds > 0 && l.baths > 0));
check("Headlines are 30–80 characters", listings.every((l) => l.headline.length >= 30 && l.headline.length <= 80),
  listings.filter((l) => l.headline.length < 30 || l.headline.length > 80).map((l) => `${l.id}=${l.headline.length}`).join(", "));
check("Summaries fit a meta description (<= 160 chars)", listings.every((l) => l.summary.length <= 160));
check("Listing dates are valid ISO dates", listings.every((l) => !Number.isNaN(Date.parse(l.listedOn))));
check("Leasehold sales state the lease term", listings.filter((l) => l.tenure === "Leasehold" && l.status === "sale").every((l) => Boolean(l.tenureNote)));
check("At least 6 featured listings", listings.filter((l) => l.featured).length >= 6);

for (const [name, ok, detail] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? `  [${detail}]` : ""}`);
const passed = results.filter((r) => r[1]).length;
console.log(`\n${passed}/${results.length} checks passed`);
process.exitCode = passed === results.length ? 0 : 1;
