"use client";

import Link from "next/link";
import { ResultsList } from "@/components/properties/ResultsList";
import { clearSaved, useSavedIds } from "@/lib/saved";
import { useHydrated } from "@/lib/use-hydrated";
import type { Listing } from "@/lib/types";

/** Shows the listings saved in this browser, in the order they were saved. */
export function SavedList({ listings }: { listings: Listing[] }) {
  const hydrated = useHydrated();
  const savedIds = useSavedIds();
  const saved = savedIds.map((id) => listings.find((l) => l.id === id)).filter((l): l is Listing => Boolean(l));

  // Saved homes live in the browser, so wait for it before deciding the list is empty.
  if (!hydrated) {
    return <p className="mt-10 text-slate" aria-busy="true">Loading your saved homes…</p>;
  }

  if (saved.length === 0) {
    return (
      <div className="mt-10 rounded-card bg-sand px-6 py-16 text-center">
        <h2 className="text-2xl">You haven&rsquo;t saved any homes yet</h2>
        <p className="mx-auto mt-3 max-w-md text-slate">Tap the heart on any property to keep it here for later. Saved homes stay in this browser.</p>
        <Link href="/properties" className="mt-6 inline-block rounded-full bg-terracotta px-6 py-3 font-semibold text-white hover:bg-terracotta-dark">
          Browse properties
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <p className="font-semibold" aria-live="polite">
          {saved.length} saved {saved.length === 1 ? "home" : "homes"}
        </p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(`Remove all ${saved.length} saved homes from this browser?`)) clearSaved();
          }}
          className="text-sm font-semibold text-terracotta underline-offset-4 hover:underline"
        >
          Remove all
        </button>
      </div>
      <div className="mt-6">
        <ResultsList listings={saved} />
      </div>
    </div>
  );
}
