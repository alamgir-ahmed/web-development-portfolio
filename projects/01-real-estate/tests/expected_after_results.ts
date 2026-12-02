/* Prints the expected search results for the browser tests (uses the same data, independent of the UI). */
import { parseFilters, searchListings } from "../after/lib/filters.ts";
import { listings } from "../after/lib/listings.ts";
const queries = ["", "status=rent", "country=thailand", "country=portugal&sort=price-desc", "status=sale&sort=price-asc", "type=Villa", "pmin=500000", "beds=4&sort=size-desc"];
const out: Record<string, string[]> = {};
for (const q of queries) out[q] = searchListings(listings, parseFilters(new URLSearchParams(q))).map((l) => l.headline);
console.log(JSON.stringify(out));
