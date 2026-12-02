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
  flags?: Partial<Record<"fcp" | "lcp" | "tbt" | "cls" | "si", "average">>;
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

export type Project = {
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
