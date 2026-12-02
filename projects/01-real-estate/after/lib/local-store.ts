"use client";

import { useSyncExternalStore } from "react";

/**
 * A tiny persisted store backed by localStorage.
 * - Uses React's useSyncExternalStore, so the server render and the first
 *   client render agree (no hydration mismatch), then the saved value appears.
 * - Keeps working in memory if storage is blocked (e.g. some private modes).
 * - Stays in sync across browser tabs through the "storage" event.
 */
export function createLocalStore<T>(key: string, fallback: T, validate: (value: unknown) => T | undefined) {
  const listeners = new Set<() => void>();
  let value: T = fallback;
  let loaded = false;

  function load() {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) value = validate(JSON.parse(raw)) ?? fallback;
    } catch {
      /* storage unavailable or corrupted: keep the fallback */
    }
  }

  function emit() {
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      loaded = false;
      load();
      emit();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  function getSnapshot(): T {
    load();
    return value;
  }

  function set(next: T) {
    load();
    value = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* storage unavailable: the value still works for this visit */
    }
    emit();
  }

  function useValue(): T {
    return useSyncExternalStore(subscribe, getSnapshot, () => fallback);
  }

  return { useValue, set, get: getSnapshot };
}
