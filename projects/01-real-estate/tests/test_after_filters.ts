/*
 * Unit tests for the AFTER website's search logic and currency/unit helpers.
 * Run from projects/01-real-estate:  node tests/test_after_filters.ts
 */
import { defaultFilters, paginate, parseFilters, searchListings, serializeFilters, activeFilterCount, type Filters } from "../after/lib/filters.ts";
import { listings } from "../after/lib/listings.ts";
import { convert, priceDisplay, toUsd } from "../after/lib/money.ts";
import { formatArea, toSqft } from "../after/lib/units.ts";

const results: [string, boolean, string][] = [];
const check = (name: string, ok: boolean, detail = "") => results.push([name, ok, detail]);
const run = (query: string) => searchListings(listings, parseFilters(new URLSearchParams(query)));
const ids = (query: string) => run(query).map((l) => l.id);

// Parsing and serialising
check("Empty URL gives default filters", JSON.stringify(parseFilters(new URLSearchParams(""))) === JSON.stringify(defaultFilters));
check("Invalid values are ignored", JSON.stringify(parseFilters(new URLSearchParams("status=x&country=mars&type=Castle&beds=-2&sort=bad&page=abc"))) === JSON.stringify(defaultFilters));
const sample = "q=pool&status=sale&country=thailand&type=House,Villa&pmin=100000&pmax=900000&beds=3&baths=2&amin=1000&amax=3000&tenure=Leasehold&sort=price-asc&view=list&page=2";
const parsed = parseFilters(new URLSearchParams(sample));
check("Round trip: parse then serialise keeps every filter", serializeFilters(parsed) === sample, serializeFilters(parsed));
check("Default values are left out of the URL", serializeFilters(defaultFilters) === "");
check("Active filter count ignores sort/view/page", activeFilterCount(parsed) === 11 && activeFilterCount({ ...defaultFilters, sort: "price-asc", page: 3 } as Filters) === 0);

// Filtering
check("No filters returns all 18 listings", run("").length === 18);
check("status=rent returns the 5 rentals", run("status=rent").length === 5 && run("status=rent").every((l) => l.status === "rent"));
check("country=portugal returns 4", run("country=portugal").length === 4);
check("type=Villa returns 3 villas", run("type=Villa").length === 3, ids("type=Villa").join(","));
check("Multiple types combine with OR", run("type=Villa,Townhouse").length === 4);
check("beds=4 means 4 or more", run("beds=4").every((l) => l.beds >= 4) && run("beds=4").length === 5, ids("beds=4").join(","));
check("tenure=Leasehold returns 3", run("tenure=Leasehold").length === 3, ids("tenure=Leasehold").join(","));
check("Price range filters in US dollars", run("status=sale&pmin=500000&pmax=1000000").every((l) => { const u = toUsd(l.price, l.currency); return u >= 500000 && u <= 1000000; }));
check("Size range in square feet", run("amin=2000&amax=2600").every((l) => l.builtSqft >= 2000 && l.builtSqft <= 2600));
check("Keyword search is accent-insensitive", ids("q=romantica").join() === "KK-MX-403");
check("Keyword search matches country names", run("q=new zealand").length === 3);
check("Keyword search needs every word", ids("q=pool rawai").join() === "KK-TH-201");
check("Filters combine with AND", ids("country=thailand&status=sale&type=Villa").sort().join() === "KK-TH-201,KK-TH-204");
check("Impossible combination returns nothing", run("country=new-zealand&type=Villa").length === 0);

// Sorting
const usd = (q: string) => run(q).map((l) => toUsd(l.price, l.currency));
const asc = usd("status=sale&sort=price-asc");
check("Price low to high is ascending", asc.every((v, i) => i === 0 || v >= asc[i - 1]));
const desc = usd("status=sale&sort=price-desc");
check("Price high to low is descending", desc.every((v, i) => i === 0 || v <= desc[i - 1]));
const dates = run("").map((l) => l.listedOn);
check("Newest first by listing date", dates.every((d, i) => i === 0 || d <= dates[i - 1]));
const sizes = run("sort=size-desc").map((l) => l.builtSqft);
check("Largest first by size", sizes.every((s, i) => i === 0 || s <= sizes[i - 1]));

// Pagination
const p1 = paginate(run(""), 1), p2 = paginate(run(""), 2), p9 = paginate(run(""), 9);
check("18 results = 2 pages of 9", p1.totalPages === 2 && p1.items.length === 9 && p2.items.length === 9);
check("Pages don't overlap", !p1.items.some((l) => p2.items.includes(l)));
check("Out-of-range page falls back to the last page", p9.page === 2);

// Money and units
check("Currency conversion via USD", Math.round(convert(4450, "MYR", "USD")) === 1000 && Math.round(convert(100, "USD", "EUR")) === 92);
check("Local price shown without conversion", priceDisplay(1450000, "MYR", "LOCAL").primary === "RM1,450,000");
const pd = priceDisplay(685000, "EUR", "USD");
check("Converted price is marked approximate and keeps the original", pd.primary === "≈ US$744,600" && pd.original === "€685,000", `${pd.primary} / ${pd.original}`);
check("Area converts to square metres", formatArea(1076, "m2") === "100 m²" && formatArea(1680, "sqft") === "1,680 sq ft");
check("Square metres convert back to square feet", Math.round(toSqft(100, "m2")) === 1076);

for (const [name, ok, detail] of results) console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail && !ok ? `  [${detail}]` : ""}`);
const passed = results.filter((r) => r[1]).length;
console.log(`\n${passed}/${results.length} checks passed`);
process.exitCode = passed === results.length ? 0 : 1;
