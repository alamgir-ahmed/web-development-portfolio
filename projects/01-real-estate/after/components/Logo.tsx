import Link from "next/link";
import { site } from "@/lib/site";

/** Brand mark: an original key-bow monogram drawn in SVG, plus the wordmark. */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  const text = inverted ? "text-paper" : "text-ink";
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${text}`}>
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" className="shrink-0">
        <circle cx="16" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="16" cy="11" r="3" fill="var(--color-terracotta-light)" />
        <path d="M16 19v11M16 25h5M16 29h3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-lg font-semibold tracking-tight">{site.shortName}</span>{" "}
        <span className={`block text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${inverted ? "text-sand" : "text-slate"}`}>
          Global Homes
        </span>
        <span className="sr-only">, home page</span>
      </span>
    </Link>
  );
}
