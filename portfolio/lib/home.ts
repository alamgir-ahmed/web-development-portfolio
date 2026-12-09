// Content for the Home page. Kept here so the page file only handles layout.
// Nothing here claims clients, employment, testimonials or results beyond the published case studies.

/** Shared with the About page and the footer (`hero.supporting`). Do not change without checking both. */
export const hero = {
  eyebrow: "AI-Assisted Full-Stack Web Developer",
  title: "Websites that load fast, work on every screen and are easy to use.",
  // U+2011 (non-breaking hyphen) keeps "AI-assisted" on one line.
  supporting: "From requirements to deployment: websites and web apps built, tested and shipped through an AI‑assisted workflow.",
  intro:
    "I plan, design and build responsive websites with Next.js, TypeScript and Tailwind CSS, and I test them properly before they go live.",
};

/** The personal introduction at the top of Home. */
export const intro = {
  headline: "I build websites and full-stack web apps, using AI tools to code faster and testing every one before it goes live.",
  text: "I work hands-on with HTML, CSS, WordPress, Elementor and Shopify. For JavaScript, TypeScript, React, Next.js, Node.js, PHP and REST API work, I use a structured AI-assisted workflow with Claude Code and ChatGPT: I set the requirements, review what gets built, then debug, test and deploy it with GitHub and Vercel.",
};

/**
 * The toolkit shown as tiles. `area` says how each one is used: hands-on, through an
 * AI-assisted workflow (Claude Code and ChatGPT), or as a development and delivery tool.
 * The strip under the hero shows the first eight.
 */
export const stack: { name: string; mark: string; area: string }[] = [
  { name: "HTML & CSS", mark: "</>", area: "Hands-on" },
  { name: "WordPress", mark: "Wp", area: "Hands-on" },
  { name: "Elementor", mark: "El", area: "Hands-on" },
  { name: "Shopify", mark: "Sh", area: "Hands-on" },
  { name: "React & Next.js", mark: "N", area: "AI-assisted development" },
  { name: "TypeScript", mark: "TS", area: "AI-assisted development" },
  { name: "Claude Code", mark: "CC", area: "Development tool" },
  { name: "ChatGPT", mark: "GP", area: "Development tool" },
  { name: "JavaScript", mark: "JS", area: "AI-assisted development" },
  { name: "Node.js", mark: "Nd", area: "AI-assisted development" },
  { name: "PHP & REST APIs", mark: "API", area: "AI-assisted development" },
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
