"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useRef } from "react";
import { CloseIcon, FilterIcon, GridIcon, ListIcon } from "@/components/icons";
import { PreferenceControls } from "@/components/PreferenceControls";
import { FilterPanel } from "@/components/properties/FilterPanel";
import { Pagination } from "@/components/properties/Pagination";
import { ResultsList } from "@/components/properties/ResultsList";
import { destinationName } from "@/lib/destinations";
import {
  activeFilterCount,
  defaultFilters,
  type Filters,
  paginate,
  parseFilters,
  searchListings,
  serializeFilters,
  sortOptions,
  type SortKey,
} from "@/lib/filters";
import { convert, filterCurrency, formatMoney, RATES_AS_OF } from "@/lib/money";
import { usePreferences } from "@/lib/preferences";
import type { Listing } from "@/lib/types";
import { formatArea } from "@/lib/units";

type Chip = { key: string; label: string; clear: Partial<Filters> };

/**
 * Interactive property search. All filters live in the URL, so results can be
 * bookmarked or shared, and the browser's back button works as expected.
 */
export function PropertiesExplorer({ listings }: { listings: Listing[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { currency, unit } = usePreferences();
  const priceCurrency = filterCurrency(currency);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const resultsTopRef = useRef<HTMLDivElement>(null);

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const results = useMemo(() => searchListings(listings, filters), [listings, filters]);
  const { items, page, totalPages } = paginate(results, filters.page);
  const activeCount = activeFilterCount(filters);

  const navigate = useCallback(
    (next: Filters) => {
      const query = serializeFilters(next);
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router],
  );

  // Any change other than paging starts again from page 1.
  const update = useCallback(
    (changes: Partial<Filters>) => navigate({ ...filters, ...changes, page: changes.page ?? 1 }),
    [filters, navigate],
  );

  const goToPage = (target: number) => {
    update({ page: target });
    resultsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const money = (usd: number) => formatMoney(Math.round(convert(usd, "USD", priceCurrency)), priceCurrency);
  const chips: Chip[] = [
    filters.q && { key: "q", label: `“${filters.q}”`, clear: { q: "" } },
    filters.status !== "any" && { key: "status", label: filters.status === "sale" ? "For sale" : "For rent", clear: { status: "any" } },
    filters.country && { key: "country", label: destinationName(filters.country), clear: { country: "" } },
    ...filters.types.map((type) => ({ key: `type-${type}`, label: type, clear: { types: filters.types.filter((t) => t !== type) } })),
    filters.minPrice && { key: "pmin", label: `From ${money(filters.minPrice)}`, clear: { minPrice: undefined } },
    filters.maxPrice && { key: "pmax", label: `Up to ${money(filters.maxPrice)}`, clear: { maxPrice: undefined } },
    filters.beds && { key: "beds", label: `${filters.beds}+ beds`, clear: { beds: undefined } },
    filters.baths && { key: "baths", label: `${filters.baths}+ baths`, clear: { baths: undefined } },
    filters.minArea && { key: "amin", label: `From ${formatArea(filters.minArea, unit)}`, clear: { minArea: undefined } },
    filters.maxArea && { key: "amax", label: `Up to ${formatArea(filters.maxArea, unit)}`, clear: { maxArea: undefined } },
    filters.tenure && { key: "tenure", label: filters.tenure, clear: { tenure: "" } },
  ].filter(Boolean) as Chip[];

  // Start from a fresh filter set (not a copy of the current one), keeping only sort order and layout.
  const clearAll = () => navigate({ ...defaultFilters, sort: filters.sort, view: filters.view });
  const countText = `${results.length} ${results.length === 1 ? "home" : "homes"} found`;

  const panel = (idPrefix: string) => (
    <FilterPanel filters={filters} onChange={update} idPrefix={idPrefix} priceCurrency={priceCurrency} unit={unit} />
  );

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[17.5rem_1fr]">
      {/* Desktop filters */}
      <aside aria-labelledby="filters-heading" className="hidden lg:block">
        <div className="sticky top-28">
          <div className="mb-5 flex items-center justify-between">
            <h2 id="filters-heading" className="font-sans text-base font-bold">
              Filters
            </h2>
            {activeCount > 0 && (
              <button type="button" onClick={clearAll} className="text-sm font-semibold text-terracotta underline-offset-4 hover:underline">
                Clear all
              </button>
            )}
          </div>
          {panel("desktop")}
        </div>
      </aside>

      <section aria-labelledby="results-heading" className="min-w-0">
        <div ref={resultsTopRef} className="scroll-mt-28" />
        <h2 id="results-heading" className="sr-only">
          Results
        </h2>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="font-semibold text-ink" aria-live="polite" aria-atomic="true">
            {countText}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-ink/40 lg:hidden"
              aria-haspopup="dialog"
            >
              <FilterIcon />
              Filters
              {activeCount > 0 && <span className="rounded-full bg-terracotta px-2 text-xs text-white">{activeCount}</span>}
            </button>
            <label htmlFor="sort" className="sr-only">
              Sort by
            </label>
            <select
              id="sort"
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value as SortKey })}
              className="rounded-full border border-line bg-paper py-2 pl-4 pr-9 text-sm font-semibold text-ink hover:border-ink/40"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div role="group" aria-label="Layout" className="hidden rounded-full border border-line p-1 sm:flex">
              {(
                [
                  ["grid", "Grid view", GridIcon],
                  ["list", "List view", ListIcon],
                ] as const
              ).map(([view, label, Icon]) => (
                <button
                  key={view}
                  type="button"
                  aria-label={label}
                  aria-pressed={filters.view === view}
                  onClick={() => update({ view, page: filters.page })}
                  className={`rounded-full p-1.5 ${filters.view === view ? "bg-ink text-paper" : "text-ink hover:bg-sand"}`}
                >
                  <Icon />
                </button>
              ))}
            </div>
            <div className="xl:hidden">
              <PreferenceControls idPrefix="toolbar" />
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {chips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="sr-only">Active filters:</span>
            {chips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => update(chip.clear)}
                className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-sm font-semibold text-ink hover:bg-sand-deep"
                aria-label={`Remove filter: ${chip.label}`}
              >
                {chip.label}
                <CloseIcon size={14} />
              </button>
            ))}
            <button type="button" onClick={clearAll} className="px-2 text-sm font-semibold text-terracotta underline-offset-4 hover:underline">
              Clear all
            </button>
          </div>
        )}

        {currency !== "LOCAL" && (
          <p className="mt-4 text-xs text-slate">
            Prices converted to {currency} at indicative demo rates ({RATES_AS_OF}) for comparison only.
          </p>
        )}

        {/* Results */}
        <div className="mt-6">
          {items.length > 0 ? (
            <ResultsList listings={items} view={filters.view} />
          ) : (
            <div className="rounded-card bg-sand px-6 py-14 text-center">
              <h3 className="text-2xl">No homes match these filters</h3>
              <p className="mx-auto mt-3 max-w-md text-slate">Try removing a filter or widening your price or size range.</p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 rounded-full bg-terracotta px-6 py-3 font-semibold text-white hover:bg-terracotta-dark"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {totalPages > 1 && <Pagination page={page} totalPages={totalPages} onChange={goToPage} />}
      </section>

      {/* Mobile filters dialog (native <dialog>: traps focus and closes with Escape) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-filters-heading"
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md bg-paper p-0 text-ink backdrop:bg-ink/50 lg:hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 id="mobile-filters-heading" className="font-sans text-lg font-bold">
              Filters
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-full p-2 hover:bg-sand"
              aria-label="Close filters"
            >
              <CloseIcon size={22} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-6">{panel("mobile")}</div>
          <div className="flex gap-3 border-t border-line px-5 py-4">
            <button
              type="button"
              onClick={clearAll}
              className="rounded-full border border-ink/20 px-5 py-3 font-semibold text-ink"
              disabled={activeCount === 0}
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="flex-1 rounded-full bg-terracotta px-5 py-3 font-semibold text-white hover:bg-terracotta-dark"
            >
              Show {results.length} {results.length === 1 ? "home" : "homes"}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
