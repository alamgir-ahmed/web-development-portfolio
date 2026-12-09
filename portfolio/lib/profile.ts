// Profile content for the Home and About pages.
//
// Honesty rules for this file:
// - Skills are labelled by how they are used, matching the resume and LinkedIn:
//   "Hands-on" = written and built directly; "AI-assisted" = implemented through Claude Code and
//   ChatGPT, then reviewed, tested and debugged; "Tools" = development, testing and delivery tools.
// - The career timeline uses only facts from the resume. No client is named.

export type Evidence = "Hands-on" | "AI-assisted" | "Tools";

/** Short skill overview used on Home (the alamgir.ts panel). Same split as the resume and LinkedIn. */
export const skills = [
  {
    title: "Hands-on",
    items: ["HTML and CSS", "WordPress", "Elementor", "Shopify"],
  },
  {
    title: "AI-assisted development",
    items: ["JavaScript and TypeScript", "React and Next.js", "Node.js and PHP", "REST API integration", "Backend and full-stack features"],
  },
  {
    title: "Development tools",
    items: ["Claude Code", "ChatGPT", "VS Code and Chrome DevTools"],
  },
  {
    title: "Delivery",
    items: ["Git and GitHub", "Vercel deployment", "Testing and debugging", "Performance and on-page SEO"],
  },
];

export const aboutIntro = {
  lead: "I build, redesign and maintain websites hands-on, and I build full-stack web apps through an AI-assisted workflow.",
  paragraphs: [
    "HTML, CSS, WordPress, Elementor and Shopify are my hands-on skills. For JavaScript, TypeScript, React, Next.js, Node.js, PHP and REST API work, I use Claude Code and ChatGPT to implement frontend, backend and full-stack features, then review, test and debug what gets built. I care about the details visitors feel straight away: load speed, how a page works on a phone, and whether people can find what they came for.",
    "Before writing code, I make sure I understand what the business needs the website to do, and I agree the plan first. Every project I publish comes with live demos, its source code and dated test results, so you can judge the work directly.",
  ],
};

/** Detailed skills for About. Each group says how I work with it (see the honesty rules above). */
export const skillGroups: { title: string; evidence: Evidence; items: string[] }[] = [
  {
    title: "Websites and CMS",
    evidence: "Hands-on",
    items: ["HTML and CSS", "WordPress", "Elementor", "Shopify", "Website maintenance and troubleshooting"],
  },
  {
    title: "Frontend development",
    evidence: "AI-assisted",
    items: ["JavaScript and TypeScript", "React", "Next.js (App Router)", "Tailwind CSS", "Mobile-first, responsive layouts"],
  },
  {
    title: "Back end and full stack",
    evidence: "AI-assisted",
    items: ["Node.js and PHP", "REST API integration", "Next.js route handlers (API routes)", "Server-side form validation"],
  },
  {
    title: "Development tools",
    evidence: "Tools",
    items: ["Claude Code", "ChatGPT", "VS Code and Chrome DevTools", "npm"],
  },
  {
    title: "Testing, performance and SEO",
    evidence: "Tools",
    items: ["Playwright browser tests", "axe-core accessibility checks", "Lighthouse and PageSpeed Insights", "Metadata, sitemaps and on-page SEO"],
  },
  {
    title: "Git, GitHub and deployment",
    evidence: "Tools",
    items: ["Git and GitHub", "Vercel deployment", "README and setup documentation"],
  },
];

/** Career timeline, newest first. Only facts from the resume. */
export const timeline = [
  {
    when: "2016 – present",
    title: "Freelance web developer",
    place: "Self-employed · international clients",
    text: "Website development, redesign and maintenance with WordPress, Elementor, Shopify, HTML and CSS, plus frontend, backend and full-stack features built through an AI-assisted workflow with Claude Code and ChatGPT. Self-initiated case studies are published here with live demos, source code and test results.",
    brings: "Where my engineering background and day-to-day client work come together.",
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

/** How AI fits into the work. Describes the actual workflow; no AI product or result is claimed. */
export const aiWorkflow = {
  badge: "AI-assisted workflow",
  title: "How I build with Claude Code and ChatGPT",
  text: "I use Claude Code and ChatGPT as development tools. I start from the requirements, break the work into clear tasks and use them to implement JavaScript, TypeScript, React, Next.js, Node.js, PHP and REST API features. Then I review what gets built, run it in the browser, debug and test it, and deploy it with Git, GitHub and Vercel. HTML, CSS, WordPress, Elementor and Shopify work I do hands-on.",
  topics: ["Claude Code", "ChatGPT", "Review, test and debug", "Deploy with GitHub and Vercel"],
};
