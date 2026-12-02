"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

export type MapPoint = { lat: number; lng: number; label: string; href?: string };

type Props = {
  points: MapPoint[];
  /** "area": one shaded circle for an approximate neighbourhood; "markers": one dot per listing. */
  mode: "area" | "markers";
  /** Text alternative for screen readers, describing what the map shows. */
  label: string;
  className?: string;
};

/**
 * OpenStreetMap map rendered with Leaflet (free, no API key).
 * Leaflet needs the browser's window object, so it is loaded inside useEffect.
 * Markers are drawn as vector circles, so no marker image files are needed.
 */
export function LeafletMap({ points, mode, label, className = "h-80" }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    import("leaflet").then((L) => {
      if (cancelled || !containerRef.current || points.length === 0) return;
      map = L.map(containerRef.current, { scrollWheelZoom: false, attributionControl: true });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const style = { color: "#a84a2f", fillColor: "#c2593a", weight: 2 };

      if (mode === "area") {
        const [p] = points;
        L.circle([p.lat, p.lng], { ...style, radius: 700, fillOpacity: 0.18 }).addTo(map).bindTooltip(p.label);
        map.setView([p.lat, p.lng], 14);
      } else {
        const markers = points.map((p) => {
          const marker = L.circleMarker([p.lat, p.lng], { ...style, radius: 9, fillOpacity: 0.85 });
          const popup = document.createElement("div");
          if (p.href) {
            const link = document.createElement("a");
            link.href = p.href;
            link.textContent = p.label;
            popup.appendChild(link);
          } else {
            popup.textContent = p.label;
          }
          return marker.bindPopup(popup).addTo(map!);
        });
        const bounds = L.featureGroup(markers).getBounds();
        if (points.length === 1) map.setView(bounds.getCenter(), 12);
        else map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
      }
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [points, mode]);

  return (
    <div className={`relative z-0 overflow-hidden rounded-card bg-sand ring-1 ring-line ${className}`}>
      <div ref={containerRef} role="region" aria-label={label} className="h-full w-full" data-testid="leaflet-map" />
    </div>
  );
}
