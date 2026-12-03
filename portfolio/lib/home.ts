// Content for the Home page. Kept here so the page file only handles layout.
// Nothing here claims clients, employment, testimonials or results beyond the published case studies.

/** Shared with the About page and the footer (`hero.supporting`). Do not change without checking both. */
export const hero = {
  eyebrow: "Web Developer",
  title: "Websites that load fast, work on every screen and are easy to use.",
  // U+2011 (non-breaking hyphen) keeps "AI-powered" on one line.
  supporting: "Building modern web experiences and exploring AI‑powered solutions.",
  intro:
    "I plan, design and build responsive websites with Next.js, TypeScript and Tailwind CSS, and I test them properly before they go live.",
};

/** The personal introduction at the top of Home. */
export const intro = {
  headline: "I build fast, accessible websites and web apps, and I test every one before it goes live.",
  text: "I plan, design and develop responsive websites with Next.js, TypeScript and Tailwind CSS. Every project I publish comes with a live demo, public source code and dated test results.",
};

/**
 * The core stack shown as tiles. Each item is used in at least one published case study
 * or in this portfolio itself (Next.js, React, TypeScript and Tailwind CSS).
 */
export const stack: { name: string; mark: string; area: string }[] = [
  { name: "Next.js", mark: "N", area: "Framework" },
  { name: "React", mark: "Re", area: "UI library" },
  { name: "TypeScript", mark: "TS", area: "Language" },
  { name: "JavaScript", mark: "JS", area: "Language" },
  { name: "HTML & CSS", mark: "</>", area: "Markup and styling" },
  { name: "Tailwind CSS", mark: "Tw", area: "Styling" },
  { name: "Node.js", mark: "Nd", area: "Build scripts and server routes" },
  { name: "Leaflet", mark: "Lf", area: "Interactive maps" },
  { name: "Playwright", mark: "Pw", area: "Browser testing" },
  { name: "axe-core", mark: "ax", area: "Accessibility testing" },
  { name: "Lighthouse", mark: "Lh", area: "Performance audits" },
  { name: "Git, GitHub & Vercel", mark: "Gt", area: "Version control and deployment" },
];

/** Capabilities, each linked to the case study that shows it. `project` is a project slug. */
export const capabilities = [
  {
    title: "Website Development",
    text: "Complete, working websites and web apps: page structure, interactive features, forms with real validation, and deployment.",
    project: "morrow-forms",
    proof: "See Morrow Forms",
  },
  {
    title: "Website Redesign",
    text: "Dated or confusing sites rebuilt with a clear structure, a consistent design system and content that is easy to scan.",
    project: "kestrel-key-real-estate-redesign",
    proof: "See Kestrel & Key",
  },
  {
    title: "UI/UX Implementation",
    text: "Designs turned into responsive, accessible interfaces: mobile-first layouts, keyboard support and readable contrast.",
    project: "kestrel-key-real-estate-redesign",
    proof: "See the search and maps",
  },
  {
    title: "Performance Optimization",
    text: "Lean code, responsive AVIF and WebP images, self-hosted fonts and caching, measured with Lighthouse and PageSpeed Insights.",
    project: "kitaloop-ewaste-redesign",
    proof: "See Kitaloop: 78 → 100",
  },
] as const;
