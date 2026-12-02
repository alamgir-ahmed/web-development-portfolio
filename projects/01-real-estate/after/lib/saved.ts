"use client";

import { createLocalStore } from "@/lib/local-store";

const EMPTY: string[] = [];

const store = createLocalStore<string[]>("kk-saved", EMPTY, (value) =>
  Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : undefined,
);

/** IDs of the listings the visitor has saved in this browser. */
export const useSavedIds = store.useValue;

export function toggleSaved(id: string) {
  const current = store.get();
  store.set(current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
}

export function clearSaved() {
  store.set(EMPTY);
}
