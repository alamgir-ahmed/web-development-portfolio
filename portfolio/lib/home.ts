// Content for the Home page. Kept here so the page file only handles layout.
// Nothing here claims clients, employment, testimonials or results beyond the published case studies.

export const hero = {
  eyebrow: "Web Developer",
  title: "Websites that load fast, work on every screen and are easy to use.",
  // U+2011 (non-breaking hyphen) keeps "AI-powered" on one line.
  supporting: "Building modern web experiences and exploring AI\u2011powered solutions.",
  intro:
    "I plan, design and build responsive websites with Next.js, TypeScript and Tailwind CSS, and I test them properly before they go live.",
};

export const services = [
  {
    title: "Website redesigns",
    text: "Dated layouts, confusing navigation and cluttered pages rebuilt into a clear structure with a consistent design system.",
  },
  {
    title: "Responsive and fast",
    text: "Mobile-first layouts, optimised images and lean code, so pages load quickly and read well on phones, tablets and desktops.",
  },
  {
    title: "Accessible and findable",
    text: "Semantic HTML, keyboard support, readable contrast and clear forms, plus the SEO basics: metadata, sitemaps and canonical URLs.",
  },
];

export const approach = [
  { title: "Understand", text: "Goals, audience and what gets in the way on the current site." },
  { title: "Plan and design", text: "Structure, user journeys and a design system, agreed before any code." },
  { title: "Build and test", text: "Working features, responsive layouts, and automated browser and accessibility tests." },
  { title: "Launch and improve", text: "Deployment, a check of the live site, then measured improvements." },
];

/** "What you can expect". Each point links to evidence in the featured case study. */
export const expectations = [
  { title: "Working software, not mockups", text: "Search, filters, forms and calculators that you can try on the live demo.", evidence: "after" },
  { title: "Honest, dated test results", text: "Real test runs with dates. Anything that was not tested is listed as not tested.", evidence: "testing" },
  { title: "Measured performance", text: "Live PageSpeed Insights reports, linked so you can check the scores yourself.", evidence: "pagespeed" },
  { title: "Clean, public source code", text: "Readable, documented code with setup instructions and no secrets.", evidence: "repo" },
] as const;
