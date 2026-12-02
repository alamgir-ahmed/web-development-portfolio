"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { MapPoint } from "@/components/map/LeafletMap";

// Leaflet (JavaScript and CSS) is only downloaded when a map is about to appear,
// so it never slows down the first paint of the page.
const LeafletMap = dynamic(() => import("@/components/map/LeafletMap").then((m) => m.LeafletMap), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-sand" />,
});

type Props = { points: MapPoint[]; mode: "area" | "markers"; label: string; className?: string };

/** Placeholder box that loads the real map once it is near the visible part of the screen. */
export function LazyMap({ className = "h-80", ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {visible ? (
        <LeafletMap {...props} className="h-full" />
      ) : (
        <div className="h-full w-full rounded-card bg-sand ring-1 ring-line" role="img" aria-label={props.label} />
      )}
    </div>
  );
}
