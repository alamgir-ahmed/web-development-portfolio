"use client";

import { destinations } from "@/lib/destinations";
import { type Filters, propertyTypes, roomOptions } from "@/lib/filters";
import { convert, toUsd } from "@/lib/money";
import type { CurrencyCode, PropertyType } from "@/lib/types";
import { fromSqft, toSqft, unitLabels, type AreaUnit } from "@/lib/units";

type Props = {
  filters: Filters;
  onChange: (changes: Partial<Filters>) => void;
  /** Keeps element IDs unique when the panel appears twice (sidebar and mobile dialog). */
  idPrefix: string;
  priceCurrency: CurrencyCode;
  unit: AreaUnit;
};

const fieldClass =
  "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-[0.95rem] text-ink placeholder:text-slate/70 hover:border-ink/40";
const legendClass = "mb-2 text-sm font-bold text-ink";

/**
 * Text and number fields apply when the visitor presses Enter or leaves the field;
 * choices (radios, checkboxes, selects) apply immediately.
 */
function CommitInput({
  id,
  label,
  value,
  onCommit,
  type = "number",
  placeholder,
  srOnlyLabel = false,
}: {
  id: string;
  label: string;
  value: string;
  onCommit: (raw: string) => void;
  type?: "number" | "search";
  placeholder?: string;
  srOnlyLabel?: boolean;
}) {
  const commit = (raw: string) => {
    if (raw.trim() !== value) onCommit(raw.trim());
  };
  return (
    <div className="flex-1">
      <label htmlFor={id} className={srOnlyLabel ? "sr-only" : "mb-1 block text-xs font-semibold text-slate"}>
        {label}
      </label>
      <input
        // Re-mount when the applied value changes elsewhere (e.g. a chip is removed).
        key={value}
        id={id}
        type={type}
        inputMode={type === "number" ? "numeric" : undefined}
        min={type === "number" ? 0 : undefined}
        defaultValue={value}
        placeholder={placeholder}
        className={fieldClass}
        onBlur={(e) => commit(e.currentTarget.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit(e.currentTarget.value);
          }
        }}
      />
    </div>
  );
}

export function FilterPanel({ filters, onChange, idPrefix, priceCurrency, unit }: Props) {
  const id = (name: string) => `${idPrefix}-${name}`;
  const shownPrice = (usd?: number) => (usd ? String(Math.round(convert(usd, "USD", priceCurrency))) : "");
  const shownArea = (sqft?: number) => (sqft ? String(Math.round(fromSqft(sqft, unit))) : "");
  const parsePositive = (raw: string) => {
    const n = Number(raw);
    return raw !== "" && Number.isFinite(n) && n > 0 ? n : undefined;
  };
  const toggleType = (type: PropertyType, checked: boolean) =>
    onChange({ types: checked ? [...filters.types, type] : filters.types.filter((t) => t !== type) });

  return (
    <form
      className="flex flex-col gap-7"
      aria-label="Property filters"
      onSubmit={(e) => e.preventDefault()}
    >
      <CommitInput
        id={id("q")}
        label="Search by place or keyword"
        type="search"
        value={filters.q}
        placeholder="e.g. Penang, pool, villa"
        onCommit={(raw) => onChange({ q: raw })}
      />

      <fieldset>
        <legend className={legendClass}>Buy or rent</legend>
        <div className="grid grid-cols-3 rounded-full bg-sand p-1 text-sm font-semibold">
          {(
            [
              ["any", "All"],
              ["sale", "Buy"],
              ["rent", "Rent"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`cursor-pointer rounded-full px-3 py-2 text-center transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sea ${
                filters.status === value ? "bg-ink text-paper" : "text-ink hover:bg-sand-deep"
              }`}
            >
              <input
                type="radio"
                name={id("status")}
                value={value}
                checked={filters.status === value}
                onChange={() => onChange({ status: value })}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={id("country")} className={`block ${legendClass}`}>
          Country
        </label>
        <select
          id={id("country")}
          value={filters.country}
          onChange={(e) => onChange({ country: e.target.value as Filters["country"] })}
          className={fieldClass}
        >
          <option value="">All countries</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={legendClass}>Property type</legend>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {propertyTypes.map((type) => (
            <label key={type} className="flex cursor-pointer items-center gap-2 text-[0.95rem] text-ink">
              <input
                type="checkbox"
                checked={filters.types.includes(type)}
                onChange={(e) => toggleType(type, e.target.checked)}
                className="h-4 w-4 accent-terracotta"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={legendClass}>
          Price ({priceCurrency})
          <span className="block text-xs font-normal text-slate">Monthly rent for rentals</span>
        </legend>
        <div className="flex gap-3">
          <CommitInput
            id={id("pmin")}
            label="Minimum price"
            value={shownPrice(filters.minPrice)}
            placeholder="Min"
            onCommit={(raw) => {
              const n = parsePositive(raw);
              onChange({ minPrice: n ? toUsd(n, priceCurrency) : undefined });
            }}
          />
          <CommitInput
            id={id("pmax")}
            label="Maximum price"
            value={shownPrice(filters.maxPrice)}
            placeholder="Max"
            onCommit={(raw) => {
              const n = parsePositive(raw);
              onChange({ maxPrice: n ? toUsd(n, priceCurrency) : undefined });
            }}
          />
        </div>
      </fieldset>

      <div className="grid grid-cols-2 gap-3">
        {(
          [
            ["beds", "Bedrooms"],
            ["baths", "Bathrooms"],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <label htmlFor={id(key)} className={`block ${legendClass}`}>
              {label}
            </label>
            <select
              id={id(key)}
              value={filters[key] ?? ""}
              onChange={(e) => onChange({ [key]: e.target.value ? Number(e.target.value) : undefined })}
              className={fieldClass}
            >
              <option value="">Any</option>
              {roomOptions.map((n) => (
                <option key={n} value={n}>
                  {n}+
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <fieldset>
        <legend className={legendClass}>Built-up size ({unitLabels[unit]})</legend>
        <div className="flex gap-3">
          <CommitInput
            id={id("amin")}
            label="Minimum size"
            value={shownArea(filters.minArea)}
            placeholder="Min"
            onCommit={(raw) => {
              const n = parsePositive(raw);
              onChange({ minArea: n ? toSqft(n, unit) : undefined });
            }}
          />
          <CommitInput
            id={id("amax")}
            label="Maximum size"
            value={shownArea(filters.maxArea)}
            placeholder="Max"
            onCommit={(raw) => {
              const n = parsePositive(raw);
              onChange({ maxArea: n ? toSqft(n, unit) : undefined });
            }}
          />
        </div>
      </fieldset>

      <div>
        <label htmlFor={id("tenure")} className={`block ${legendClass}`}>
          Tenure
        </label>
        <select
          id={id("tenure")}
          value={filters.tenure}
          onChange={(e) => onChange({ tenure: e.target.value as Filters["tenure"] })}
          className={fieldClass}
          aria-describedby={id("tenure-help")}
        >
          <option value="">Any</option>
          <option value="Freehold">Freehold</option>
          <option value="Leasehold">Leasehold</option>
        </select>
        <p id={id("tenure-help")} className="mt-1.5 text-xs text-slate">
          Freehold means you own the property outright; leasehold means you hold it for a fixed term.
        </p>
      </div>
    </form>
  );
}
