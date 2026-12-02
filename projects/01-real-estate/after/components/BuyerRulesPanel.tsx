import { buyerRules, RULES_REVIEWED } from "@/lib/buyer-rules";
import type { CountrySlug } from "@/lib/types";

/** Summary of foreign-buyer rules for one country, with sources and a review date. */
export function BuyerRulesPanel({ country, name }: { country: CountrySlug; name: string }) {
  const rules = buyerRules[country];
  return (
    <section aria-labelledby="rules-heading" className="rounded-card bg-white p-6 shadow-soft ring-1 ring-line/60 sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-sea">Buying as a foreigner</p>
      <h2 id="rules-heading" className="mt-2 text-2xl sm:text-3xl">
        Can foreigners buy in {name}?
      </h2>
      <p className="mt-3 text-lg font-semibold text-ink">{rules.summary}</p>
      <ul className="mt-5 space-y-3">
        {rules.points.map((point) => (
          <li key={point} className="flex gap-3 leading-relaxed">
            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-xl bg-sand p-4 text-sm leading-relaxed text-ink/90">
        <strong>General information, not legal advice.</strong> Rules and taxes change, and exceptions apply. Always confirm with an
        independent local lawyer before you commit. Last reviewed: {RULES_REVIEWED}.
      </div>
      <h3 className="mt-6 font-sans text-sm font-bold">Sources</h3>
      <ul className="mt-2 space-y-1 text-sm">
        {rules.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="text-terracotta underline underline-offset-4 hover:text-terracotta-dark" rel="noopener noreferrer" target="_blank">
              {source.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
