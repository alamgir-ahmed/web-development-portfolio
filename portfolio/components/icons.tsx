// Small inline icons. They are decorative: the text next to them carries the meaning.
const base = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const ArrowUpRight = (p: { className?: string }) => (
  <svg {...base} className={p.className}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowLeft = (p: { className?: string }) => (
  <svg {...base} className={p.className}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const ArrowRight = (p: { className?: string }) => (
  <svg {...base} className={p.className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Check = (p: { className?: string }) => (
  <svg {...base} className={p.className}><path d="m5 12 5 5 9-10" /></svg>
);
export const MapPin = (p: { className?: string }) => (
  <svg {...base} className={p.className}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const Github = (p: { className?: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden className={p.className}>
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);
