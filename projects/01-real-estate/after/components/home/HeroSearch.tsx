import { destinations } from "@/lib/destinations";

/**
 * Hero search. A plain HTML form that submits to /properties, so it works even
 * before JavaScript loads; the Properties page reads the same parameters.
 */
export function HeroSearch() {
  return (
    <form action="/properties" method="get" role="search" aria-label="Search homes" className="rounded-card bg-white p-4 shadow-soft ring-1 ring-line/60 sm:p-5">
      <fieldset>
        <legend className="sr-only">Buy or rent</legend>
        <div className="mb-4 inline-grid grid-cols-3 rounded-full bg-sand p-1 text-sm font-semibold">
          {(
            [
              ["any", "All homes"],
              ["sale", "Buy"],
              ["rent", "Rent"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="cursor-pointer rounded-full px-4 py-2 text-center text-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sea"
            >
              <input type="radio" name="status" value={value} defaultChecked={value === "any"} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-[1fr_1.3fr_auto]">
        <div>
          <label htmlFor="hero-country" className="mb-1 block text-xs font-semibold text-slate">
            Country
          </label>
          <select id="hero-country" name="country" defaultValue="" className="w-full rounded-lg border border-line bg-white px-3 py-3 text-ink">
            <option value="">All countries</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hero-q" className="mb-1 block text-xs font-semibold text-slate">
            Place or keyword
          </label>
          <input
            id="hero-q"
            name="q"
            type="search"
            placeholder="e.g. Penang, pool, villa"
            className="w-full rounded-lg border border-line bg-white px-3 py-3 text-ink placeholder:text-slate/70"
          />
        </div>
        <button type="submit" className="self-end rounded-full bg-terracotta px-7 py-3 font-semibold text-white transition-colors hover:bg-terracotta-dark">
          Search
        </button>
      </div>
    </form>
  );
}
