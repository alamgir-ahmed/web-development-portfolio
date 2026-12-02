/*
 * Property search logic: parsing filters from the URL, applying them, sorting
 * and paginating. Pure functions with no React or browser code, so they can be
 * unit-tested directly (see tests/test_after_filters.ts).
 *
 * Prices in filters are stored in US dollars and sizes in square feet, so a
 * shared link gives the same results whatever currency or unit the visitor uses.
 */
import { destinations } from "./destinations.ts";
import { toUsd } from "./money.ts";
import type { CountrySlug, Listing, ListingStatus, PropertyType, Tenure } from "./types.ts";

export const propertyTypes: PropertyType[] = ["Apartment", "Condominium", "House", "Townhouse", "Villa"];
export const roomOptions = [1, 2, 3, 4, 5];
export const PAGE_SIZE = 9;

export const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "size-desc", label: "Largest first" },
] as const;

export type SortKey = (typeof sortOptions)[number]["value"];
export type ViewMode = "grid" | "list";

export type Filters = {
  q: string;
  status: ListingStatus | "any";
  country: CountrySlug | "";
  types: PropertyType[];
  /** US dollars. */
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  baths?: number;
  /** Square feet. */
  minArea?: number;
  maxArea?: number;
  tenure: Tenure | "";
  sort: SortKey;
  view: ViewMode;
  page: number;
};

export const defaultFilters: Filters = {
  q: "",
  status: "any",
  country: "",
  types: [],
  tenure: "",
  sort: "newest",
  view: "grid",
  page: 1,
};

type ParamReader = { get(name: string): string | null };

function positiveNumber(value: string | null): number | undefined {
  if (value === null || value.trim() === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

function oneOf<T extends string>(value: string | null, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

/** Reads filters from URL search params. Invalid values are ignored rather than causing errors. */
export function parseFilters(params: ParamReader): Filters {
  const countrySlugs = destinations.map((d) => d.slug);
  const types = (params.get("type") ?? "")
    .split(",")
    .filter((t): t is PropertyType => propertyTypes.includes(t as PropertyType));
  const page = Math.floor(positiveNumber(params.get("page")) ?? 1);

  return {
    q: (params.get("q") ?? "").trim().slice(0, 80),
    status: oneOf(params.get("status"), ["any", "sale", "rent"] as const, "any"),
    country: oneOf<CountrySlug | "">(params.get("country"), ["", ...countrySlugs], ""),
    types: [...new Set(types)],
    minPrice: positiveNumber(params.get("pmin")),
    maxPrice: positiveNumber(params.get("pmax")),
    beds: positiveNumber(params.get("beds")),
    baths: positiveNumber(params.get("baths")),
    minArea: positiveNumber(params.get("amin")),
    maxArea: positiveNumber(params.get("amax")),
    tenure: oneOf<Tenure | "">(params.get("tenure"), ["", "Freehold", "Leasehold"], ""),
    sort: oneOf(params.get("sort"), sortOptions.map((o) => o.value), "newest"),
    view: oneOf(params.get("view"), ["grid", "list"] as const, "grid"),
    page,
  };
}

/** Builds a query string (without "?") that leaves out default values, in a stable order. */
export function serializeFilters(filters: Filters): string {
  const params = new URLSearchParams();
  const add = (key: string, value: string | number | undefined, skip?: string | number) => {
    if (value === undefined || value === "" || value === skip) return;
    params.set(key, String(typeof value === "number" ? Math.round(value) : value));
  };
  add("q", filters.q);
  add("status", filters.status, "any");
  add("country", filters.country);
  if (filters.types.length) params.set("type", [...filters.types].sort().join(","));
  add("pmin", filters.minPrice);
  add("pmax", filters.maxPrice);
  add("beds", filters.beds);
  add("baths", filters.baths);
  add("amin", filters.minArea);
  add("amax", filters.maxArea);
  add("tenure", filters.tenure);
  add("sort", filters.sort, "newest");
  add("view", filters.view, "grid");
  add("page", filters.page, 1);
  // Keep commas readable in shared links (type=House,Villa); they are valid in a query string.
  return params.toString().replace(/%2C/g, ",");
}

/** Lower-case text without accents, so "romantica" matches "Romántica". */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function searchText(listing: Listing): string {
  const country = destinations.find((d) => d.slug === listing.country)?.name ?? "";
  return normalizeText([listing.headline, listing.city, listing.region, country, listing.type, listing.id].join(" "));
}

export function matchesFilters(listing: Listing, filters: Filters): boolean {
  if (filters.status !== "any" && listing.status !== filters.status) return false;
  if (filters.country && listing.country !== filters.country) return false;
  if (filters.types.length && !filters.types.includes(listing.type)) return false;
  if (filters.tenure && listing.tenure !== filters.tenure) return false;
  if (filters.beds && listing.beds < filters.beds) return false;
  if (filters.baths && listing.baths < filters.baths) return false;
  if (filters.minArea && listing.builtSqft < filters.minArea) return false;
  if (filters.maxArea && listing.builtSqft > filters.maxArea) return false;
  const usd = toUsd(listing.price, listing.currency);
  if (filters.minPrice && usd < filters.minPrice) return false;
  if (filters.maxPrice && usd > filters.maxPrice) return false;
  if (filters.q) {
    const haystack = searchText(listing);
    if (!normalizeText(filters.q).split(/\s+/).every((word) => haystack.includes(word))) return false;
  }
  return true;
}

export function sortListings(listings: Listing[], sort: SortKey): Listing[] {
  const usd = (l: Listing) => toUsd(l.price, l.currency);
  const compare: Record<SortKey, (a: Listing, b: Listing) => number> = {
    newest: (a, b) => b.listedOn.localeCompare(a.listedOn),
    "price-asc": (a, b) => usd(a) - usd(b),
    "price-desc": (a, b) => usd(b) - usd(a),
    "size-desc": (a, b) => b.builtSqft - a.builtSqft,
  };
  return [...listings].sort((a, b) => compare[sort](a, b) || a.id.localeCompare(b.id));
}

export function searchListings(listings: Listing[], filters: Filters): Listing[] {
  return sortListings(
    listings.filter((listing) => matchesFilters(listing, filters)),
    filters.sort,
  );
}

export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  return { items: items.slice((current - 1) * pageSize, current * pageSize), page: current, totalPages };
}

/** Number of active narrowing filters (sort, view and page don't count). */
export function activeFilterCount(filters: Filters): number {
  return [
    filters.q,
    filters.status !== "any",
    filters.country,
    filters.types.length,
    filters.minPrice,
    filters.maxPrice,
    filters.beds,
    filters.baths,
    filters.minArea,
    filters.maxArea,
    filters.tenure,
  ].filter(Boolean).length;
}
