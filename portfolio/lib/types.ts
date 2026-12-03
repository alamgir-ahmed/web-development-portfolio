// Shared types for portfolio projects. A new case study is added by creating one
// Project object in lib/projects/ and its images in public/projects/<slug>/.

/** An image key from lib/assets.ts plus the text that describes it. */
export type Shot = { asset: string; alt: string };

export type Link = { label: string; href: string };

export type Comparison = {
  id: string;
  label: string;
  /** What the reader should notice, shown under the slider. */
  before: { shot: Shot; note: string };
  after: { shot: Shot; note: string };
};

export type Problem = {
  number: number;
  title: string;
  why: string;
  solution: string;
  /** Screens that show the problem and the fix. A missing "before" means there is nothing to show. */
  before?: Shot;
  beforeMissing?: string;
  after?: Shot;
  /** An optional second AFTER screen, shown above the main one. */
  afterExtra?: Shot;
  /** Where the problem is visible if it has no crop of its own (e.g. "Desktop and mobile comparisons"). */
  seeAlso?: string;
};

export type Feature = {
  title: string;
  text: string;
  shot?: Shot;
  /** Used when there is no screenshot, e.g. map tiles that cannot be captured in the build environment. */
  verified?: string;
  links?: Link[];
  phone?: boolean;
};

export type PsiResult = {
  scores: { performance: number; accessibility: number; bestPractices: number; seo: number };
  metrics: { fcp: string; lcp: string; tbt: string; cls: string; si: string };
  /** Text values (e.g. "good", "needs work") come straight from the report's colour coding. */
  flags?: Partial<Record<"fcp" | "lcp" | "tbt" | "cls" | "si", "average" | "poor">>;
  conditions: string;
  shots: { top: Shot; metrics: Shot };
};

export type PsiReport = {
  page: string;
  url: string;
  reportUrl: string;
  capturedUtc: string;
  capturedLocal: string;
  mobile: PsiResult;
  desktop: PsiResult;
};

export type TestSuite = { name: string; checks: string };

/**
 * A website redesign case study with a conceptual BEFORE site and a rebuilt AFTER site.
 * `format` can be left out: a project without it is a redesign.
 */
export type RedesignProject = {
  format?: "redesign";
  slug: string;
  number: string;
  /** false hides the project everywhere (pages, gallery, sitemap). Use it for drafts. */
  published: boolean;
  /** Position in Home's "Selected work" (1 = first). Leave it out to show the project on /work only. */
  featured?: number;
  /** The gallery category, e.g. "Website redesign". The /work filter appears once there are two or more. */
  category: string;
  title: string;
  tagline: string;
  sector: string;
  year: string;
  kind: string;
  summary: string;
  cover: { after: Shot; before: Shot };
  tags: string[];
  highlights: { value: string; label: string }[];
  links: { before: string; after: string; repo: string };
  role: string;
  stack: string;
  disclosure: string;
  overview: string[];
  audience: { business: string; who: { title: string; text: string }[]; needs: string[] };
  reference: { intro: string; scope: string[]; findings: { title: string; text: string }[] };
  beforeSite: { text: string; works: string[] };
  problems: Problem[];
  strategy: { title: string; points: string[] }[];
  palette: { name: string; hex: string }[];
  type: string;
  afterSite: { text: string; pages: string[] };
  comparisons: Comparison[];
  mobileComparisons: Comparison[];
  features: Feature[];
  behindTheScenes: { title: string; text: string }[];
  technologies: { area: string; before: string; after: string }[];
  testing: {
    date: string;
    suites: TestSuite[];
    total: string;
    extra: string;
    live: string[];
    caughtBug: string;
    notTested: string;
  };
  psi: {
    intro: string;
    reports: PsiReport[];
    fieldData: string;
    disclosures: string[];
    beforeComparison: string;
  };
};

/** An original product (e.g. a SaaS web app) built from scratch. It has no BEFORE site and no redesign comparison. */
export type ProductProject = {
  format: "product";
  slug: string;
  number: string;
  /** false hides the project everywhere (pages, gallery, sitemap). Use it for drafts. */
  published: boolean;
  /** Position in Home's "Selected work" (1 = first). Leave it out to show the project on /work only. */
  featured?: number;
  category: string;
  title: string;
  tagline: string;
  sector: string;
  year: string;
  kind: string;
  summary: string;
  /** `main` is the desktop screen used on cards; `mobile` is shown beside it where there is room. */
  cover: { main: Shot; mobile: Shot };
  tags: string[];
  highlights: { value: string; label: string }[];
  links: { live: string; repo: string };
  role: string;
  stack: string;
  disclosure: string;
  /** The browser-only / demo limitation, shown in the page header and the Limitations section. */
  demoNotice: string;
  overview: string[];
  problem: { statement: string; audience: { title: string; text: string }[]; needs: string[] };
  research: {
    intro: string;
    competitors: { name: string; strengths: string; opportunity: string }[];
    sources: Link[];
    takeaway: string;
  };
  scope: { journey: string[]; inScope: string[]; outOfScope: string };
  design: { voice: string; palette: { name: string; hex: string }[]; type: string; layout: string[] };
  tour: Feature[];
  architecture: {
    intro: string;
    modules: { name: string; role: string }[];
    dataModel: string;
    security: string[];
    productionPath: string;
  };
  continuation: { intro: string; found: { title: string; fix: string }[]; ownQa: string[] };
  technologies: { area: string; used: string }[];
  testing: { date: string; rows: { check: string; result: string }[]; live: string[]; notTested: string[] };
  limitations: string[];
  /** Live PageSpeed Insights evidence. Optional: the section only appears when reports exist. */
  psi?: { intro: string; reports: PsiReport[]; fieldData: string; disclosures: string[] };
  /** Optional wording overrides for the case-study template. Anything left out keeps the original (Morrow) wording. */
  copy?: Partial<ProductCopy>;
};

export type ProductCopy = {
  /** Bold label in front of demoNotice in the page header. */
  demoLabel: string;
  /** The "Results" cell in the header facts. */
  results: string;
  productTitle: string;
  mainCaption: string;
  mobileCaption: string;
  designTitle: string;
  fixesTitle: string;
  technologiesIntro: string;
  /** Small print under the live links. */
  linksNote: string;
};

/**
 * A redesign benchmarked against a REAL reference website (not deployed by me, not affiliated).
 * The new site uses a fictional brand; the story is measured improvement (PageSpeed) plus UX fixes.
 */
export type PerformanceProject = {
  format: "performance";
  slug: string;
  number: string;
  published: boolean;
  featured?: number;
  category: string;
  title: string;
  tagline: string;
  sector: string;
  year: string;
  kind: string;
  summary: string;
  /** `after` is the new site; `reference` is the real site it was benchmarked against. */
  cover: { after: Shot; reference: Shot };
  tags: string[];
  highlights: { value: string; label: string }[];
  links: { live: string; repo: string; reference: string };
  role: string;
  stack: string;
  disclosure: string;
  overview: string[];
  /** One row per measured value, reference vs new site, from the same-minute PageSpeed runs. */
  scoreboard: { intro: string; rows: { metric: string; reference: string; after: string }[]; weight: { metric: string; reference: string; after: string }[] };
  reference: { intro: string; stack: string; works: string[]; findings: { title: string; text: string; shot?: Shot }[] };
  strategy: { title: string; points: string[] }[];
  palette: { name: string; hex: string }[];
  type: string;
  comparisons: { label: string; reference: Shot; after: Shot; note: string; phone?: boolean }[];
  features: Feature[];
  techniques: { title: string; text: string }[];
  technologies: { area: string; used: string }[];
  testing: { date: string; rows: { check: string; result: string }[]; live: string[]; notTested: string[] };
  psi: { intro: string; reports: PsiReport[]; fieldData: string; disclosures: string[] };
  limitations: string[];
};

export type Project = RedesignProject | ProductProject | PerformanceProject;

export function isProduct(p: Project): p is ProductProject {
  return p.format === "product";
}

export function isPerformance(p: Project): p is PerformanceProject {
  return p.format === "performance";
}

/** The main screenshot used on cards for any kind of project. */
export function coverShot(p: Project): Shot {
  return isProduct(p) ? p.cover.main : p.cover.after;
}

/** The project's live demo (the AFTER site for a redesign). */
export function liveUrl(p: Project): string {
  return isProduct(p) || isPerformance(p) ? p.links.live : p.links.after;
}
