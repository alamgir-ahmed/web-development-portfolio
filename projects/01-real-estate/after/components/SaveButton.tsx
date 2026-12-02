"use client";

import { HeartIcon } from "@/components/icons";
import { toggleSaved, useSavedIds } from "@/lib/saved";

type Props = { id: string; label: string; variant?: "overlay" | "full" };

/** Toggles a listing in the visitor's saved list (stored in this browser only). */
export function SaveButton({ id, label, variant = "overlay" }: Props) {
  const saved = useSavedIds().includes(id);
  const accessibleName = saved ? `Remove ${label} from saved` : `Save ${label}`;

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggleSaved(id)}
        aria-pressed={saved}
        className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-semibold transition-colors ${
          saved ? "border-terracotta bg-terracotta text-white" : "border-ink/20 text-ink hover:border-terracotta hover:text-terracotta"
        }`}
      >
        <HeartIcon filled={saved} />
        {saved ? "Saved" : "Save"}
        <span className="sr-only"> {label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleSaved(id)}
      aria-pressed={saved}
      aria-label={accessibleName}
      title={saved ? "Remove from saved" : "Save"}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper/95 shadow-soft transition-transform hover:scale-105 ${
        saved ? "text-terracotta" : "text-ink"
      }`}
    >
      <HeartIcon filled={saved} size={20} />
    </button>
  );
}
