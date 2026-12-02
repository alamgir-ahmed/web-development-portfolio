// Profile content for the Home and About pages.
//
// Honesty rules for this file:
// - Skills are labelled by the evidence behind them. "Project experience" = used and visible in a
//   published case study. "Currently learning" = being learned now. "Used in client work" is only
//   added once real client work supports it (none is listed yet).
// - The career timeline uses only confirmed facts. No web-development employment or client history is claimed.

export type Evidence = "Project experience" | "Currently learning";

/** Short skill overview used on Home. Every item is demonstrated in the published case studies. */
export const skills = [
  {
    title: "Front-end",
    items: ["HTML, CSS and JavaScript", "TypeScript", "React and Next.js (App Router)", "Tailwind CSS and design tokens"],
  },
  {
    title: "UX and accessibility",
    items: ["Mobile-first, responsive layouts", "Semantic HTML and keyboard support", "WCAG AA colour contrast", "Clear forms with inline errors"],
  },
  {
    title: "Quality and testing",
    items: ["Playwright browser tests", "axe-core accessibility checks", "Lighthouse and PageSpeed Insights", "ESLint and strict type checking"],
  },
  {
    title: "Delivery",
    items: ["Git and GitHub", "Vercel deployment", "SEO metadata, sitemaps and canonical URLs", "Free maps with Leaflet and OpenStreetMap"],
  },
];

export const aboutIntro = {
  lead: "I build modern, responsive websites that are fast, accessible and easy to maintain.",
  paragraphs: [
    "My work covers the front end and the server side of a website: page structure and design systems, interactive features such as search, filters and forms, and the server routes that validate what users send. I care about the details visitors feel straight away: load speed, how a page works on a phone, and whether people can find what they came for.",
    "Before writing code, I make sure I understand what the business needs the website to do, and I agree the plan first. Every project I publish comes with live demos, its source code and dated test results, so you can judge the work directly.",
  ],
};

/** Detailed skills for About. Each group says what evidence supports it. */
export const skillGroups: { title: string; evidence: Evidence; items: string[] }[] = [
  {
    title: "Frontend development",
    evidence: "Project experience",
    items: ["HTML, CSS and JavaScript", "TypeScript", "React", "Next.js (App Router)", "Tailwind CSS"],
  },
  {
    title: "Back end and full stack",
    evidence: "Project experience",
    items: ["Next.js route handlers (API routes)", "Server-side form validation", "Typed data models", "Static generation"],
  },
  {
    title: "Responsive design and UI",
    evidence: "Project experience",
    items: ["Mobile-first layouts", "Design tokens and design systems", "Accessible dialogs, galleries and sliders", "Interactive maps with Leaflet"],
  },
  {
    title: "Performance and SEO",
    evidence: "Project experience",
    items: ["Lighthouse and PageSpeed Insights", "Responsive WebP images", "Metadata, sitemaps and canonical URLs", "Semantic HTML"],
  },
  {
    title: "Testing and quality",
    evidence: "Project experience",
    items: ["Playwright browser tests", "axe-core accessibility checks", "ESLint and strict TypeScript"],
  },
  {
    title: "Git, GitHub and deployment",
    evidence: "Project experience",
    items: ["Git and GitHub", "Vercel deployment", "README and setup documentation"],
  },
];

/** Career timeline, newest first. Only confirmed facts. */
export const timeline = [
  {
    when: "Now",
    title: "Web development",
    place: "Self-initiated case studies",
    text: "Building complete website projects, from research to a tested live site, and publishing each one with live demos, source code and test results.",
    brings: "Where my engineering and design experience come together.",
  },
  {
    when: "2016 – present",
    title: "Freelance graphic designer",
    place: "Self-employed",
    text: "Branding, packaging and dieline design, web and print graphics, and social media creatives.",
    brings: "A trained eye for hierarchy, typography, colour and consistency, which shapes how my websites look and read.",
  },
  {
    when: "2012 – 2015",
    title: "PLC engineer",
    place: "Hua Thai Ceramics Industry",
    text: "Engineering work with programmable logic controllers (PLCs) in a manufacturing setting.",
    brings: "Structured, step-by-step problem-solving and careful testing before anything goes live.",
  },
  {
    when: "2012",
    title: "BSc in Electrical and Electronic Engineering",
    place: "American International University-Bangladesh",
    text: "Undergraduate degree in electrical and electronic engineering.",
    brings: "A foundation in logic, systems and technical reasoning.",
  },
];

/** How a project runs, in detail (Home shows a four-step summary). */
export const approachSteps = [
  { title: "Understand the requirements", text: "Goals, audience, content and what gets in the way today." },
  { title: "Plan structure and UX", text: "Pages, user journeys and the features each page needs." },
  { title: "Design and develop", text: "A design system first, then the pages and working features." },
  { title: "Responsive implementation", text: "Mobile-first layouts checked at phone, tablet and desktop sizes." },
  { title: "Testing and QA", text: "Automated browser, logic and accessibility tests on every key flow." },
  { title: "Performance and SEO checks", text: "Lighthouse and PageSpeed runs, metadata, sitemaps and canonical URLs." },
  { title: "Deploy and improve", text: "Launch, re-test the live site, then improve based on what is measured." },
];

export const learning = {
  title: "AI, agentic AI and workflow automation",
  text: "I am actively learning how AI models, AI agents and workflow automation can be used in practical web projects, for example to automate repetitive tasks or to add useful AI features to a website. This is an evolving skill. When an AI project is ready, it will be published here with the same evidence as the others: a live demo, source code and test results.",
  topics: ["AI integration in web apps", "Agentic AI workflows", "Workflow automation"],
};
