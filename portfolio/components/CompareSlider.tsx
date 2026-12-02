"use client";

import { useCallback, useRef, useState } from "react";
import { Img } from "./Img";
import type { Comparison } from "@/lib/types";

const SIZES = "(min-width: 1216px) 1152px, calc(100vw - 2.5rem)";

/**
 * Before/after slider. Drag or click on the image, or focus the slider and use the arrow keys.
 * The range input carries the accessible name and value; the pointer handlers make the whole image draggable.
 */
export function CompareSlider({ item }: { item: Comparison }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.round(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100))));
  }, []);

  return (
    <div>
      <div
        ref={box}
        className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-xl border border-line-strong bg-white has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-accent"
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        // Stops the browser's native image drag, which would otherwise cancel the pointer drag on desktop.
        onDragStart={(e) => e.preventDefault()}
      >
        <Img shot={item.after.shot} sizes={SIZES} className="block h-auto w-full" decorative draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Img shot={item.before.shot} sizes={SIZES} className="block h-auto w-full" decorative draggable={false} />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-before">BEFORE</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/75 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-after">AFTER</span>

        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent shadow-[0_0_0_1px_rgba(0,0,0,.35)]" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-accent-ink shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare BEFORE and AFTER: ${item.label}`}
          aria-valuetext={`${pos}% of the BEFORE version shown`}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        />
      </div>

      <p className="sr-only">BEFORE: {item.before.shot.alt} AFTER: {item.after.shot.alt}</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex gap-2" role="group" aria-label="Slider shortcuts">
          {[
            { label: "Show BEFORE", v: 100 },
            { label: "Half and half", v: 50 },
            { label: "Show AFTER", v: 0 },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => setPos(b.v)}
              aria-pressed={pos === b.v}
              className="rounded-full border border-line-strong px-3 py-1.5 text-muted transition-colors hover:text-fg aria-pressed:border-accent aria-pressed:text-fg"
            >
              {b.label}
            </button>
          ))}
        </div>
        <p className="text-muted">Drag the handle, or focus it and use the arrow keys.</p>
      </div>
    </div>
  );
}
