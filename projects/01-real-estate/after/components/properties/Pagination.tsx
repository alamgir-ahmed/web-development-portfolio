"use client";

import { ChevronIcon } from "@/components/icons";

type Props = { page: number; totalPages: number; onChange: (page: number) => void };

export function Pagination({ page, totalPages, onChange }: Props) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const base = "inline-flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold";

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={`${base} gap-1 border border-line text-ink hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronIcon direction="left" size={16} />
        Previous
      </button>
      <ol className="flex gap-1">
        {pages.map((n) => (
          <li key={n}>
            <button
              type="button"
              onClick={() => onChange(n)}
              aria-current={n === page ? "page" : undefined}
              aria-label={`Page ${n}`}
              className={`${base} ${n === page ? "bg-ink text-paper" : "text-ink hover:bg-sand"}`}
            >
              {n}
            </button>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={`${base} gap-1 border border-line text-ink hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        Next
        <ChevronIcon size={16} />
      </button>
    </nav>
  );
}
