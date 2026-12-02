"use client";

import { useState } from "react";
import { CompareSlider } from "./CompareSlider";
import { Img } from "./Img";
import type { Comparison } from "@/lib/types";

/** Desktop comparisons: choose a page, then compare with the slider or side by side. */
export function ComparisonViewer({ items }: { items: Comparison[] }) {
  const [active, setActive] = useState(items[0].id);
  const [mode, setMode] = useState<"slider" | "side">("slider");
  const item = items.find((i) => i.id === active) ?? items[0];

  return (
    <div className="card p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a page to compare">
          {items.map((i) => (
            <button
              key={i.id}
              type="button"
              aria-pressed={i.id === active}
              onClick={() => setActive(i.id)}
              className="rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-fg aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
            >
              {i.label}
            </button>
          ))}
        </div>
        <div className="flex rounded-full border border-line-strong p-1 text-sm" role="group" aria-label="Comparison view">
          {(["slider", "side"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className="rounded-full px-3 py-1.5 text-muted aria-pressed:bg-panel-2 aria-pressed:text-fg"
            >
              {m === "slider" ? "Slider" : "Side by side"}
            </button>
          ))}
        </div>
      </div>

      {mode === "slider" ? (
        <CompareSlider key={item.id} item={item} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {(["before", "after"] as const).map((side) => (
            <figure key={side}>
              <figcaption className={`mb-2 font-mono text-xs font-semibold tracking-wider ${side === "before" ? "text-before" : "text-after"}`}>
                {side.toUpperCase()}
              </figcaption>
              <Img shot={item[side].shot} sizes="(min-width: 768px) 560px, calc(100vw - 4rem)" />
            </figure>
          ))}
        </div>
      )}

      <div className="mt-6 grid gap-4 border-t border-line pt-5 md:grid-cols-2">
        <p className="text-[15px] text-muted"><span className="font-mono text-xs font-semibold tracking-wider text-before">BEFORE · </span>{item.before.note}</p>
        <p className="text-[15px] text-muted"><span className="font-mono text-xs font-semibold tracking-wider text-after">AFTER · </span>{item.after.note}</p>
      </div>
      <p className="mt-4 text-xs text-muted">Both screenshots use the same 1440 × 900 browser window.</p>
    </div>
  );
}
