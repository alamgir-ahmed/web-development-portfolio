import type { ProductProject, Shot } from "../types.ts";

// Every fact below comes from the morrow-forms repository (README.md, CASE-STUDY.md) and from
// test runs that were actually performed. Nothing here describes users, customers or results.

const shot = (name: string, alt: string): Shot => ({ asset: `02-morrow-forms/${name}`, alt });

const LIVE = "https://morrow-forms.vercel.app/";

export const morrowForms: ProductProject = {
  format: "product",
  slug: "morrow-forms",
  number: "02",
  published: true,
  featured: 2,
  category: "SaaS product",
  title: "Morrow Forms",
  tagline: "An original form-builder web app: create a form, share one link, and review every answer in one calm workspace.",
  sector: "Online forms and surveys",
  year: "2026",
  kind: "Product case study",
  summary:
    "An original form-builder SaaS concept, built as a fast, accessible, dependency-free web app with a form builder, share links, validation and CSV export.",
  cover: {
    main: shot("cover", "Morrow Forms landing page with the headline “Ask better. Hear more.” and an illustration of a form and a response."),
    mobile: shot("mobile-form-errors", "A Morrow form on a phone, showing inline error messages under three required questions."),
  },
  tags: ["JavaScript (ES modules)", "HTML", "CSS", "localStorage", "Playwright", "axe-core"],
  highlights: [
    { value: "107 / 107", label: "automated browser checks passed" },
    { value: "100", label: "local Lighthouse score in all 4 categories, mobile and desktop" },
    { value: "0", label: "runtime dependencies or build steps" },
  ],
  links: { live: LIVE, repo: "https://github.com/alamgir-ahmed/morrow-forms" },
  role: "Product research, UX/UI design, front-end development, testing, deployment",
  stack: "HTML, CSS, vanilla JavaScript (ES modules), localStorage, Vercel",
  disclosure:
    "Self-initiated conceptual project. Morrow is a fictional product created for this case study. No client commissioned it, and it has no customers, users or usage data. Tally, Typeform and Fillout were looked at for category research only; none of their branding, copy or interfaces were copied.",
  demoNotice:
    "Morrow is a browser-only demo. Sign-in is simulated, and every form and answer is saved in your own browser's localStorage. A share link only works in the browser profile that created the form. There is no server, no real account and no data collection.",
  overview: [
    "Morrow is an imaginary form builder for freelancers, independent studios and small teams. Its promise is simple: ask better questions, share a tidy form and keep every answer organised.",
    "Unlike a redesign, there was no existing website to improve. The work started from a product idea: research the category, define a small but complete product loop, design it, and build it as a working web app.",
    "The app runs entirely in the browser, with no framework, build step or backend. That keeps it fast and free to host, and it means the demo has clear limits, which this case study states openly.",
  ],
  problem: {
    statement:
      "Small teams regularly need intake, feedback, RSVP and pulse-check forms. The tools they find often feel either too technical, or polished but full of usage limits and upgrade prompts. Morrow focuses on one narrow loop and tries to make it easy: create, share, collect, review.",
    audience: [
      { title: "Freelancers", text: "Collecting project briefs and client details before work starts." },
      { title: "Independent studios", text: "Gathering feedback and event sign-ups without a heavy tool." },
      { title: "Small teams", text: "Running quick internal check-ins and keeping the answers in one place." },
    ],
    needs: [
      "Build a form in minutes, without settings to learn",
      "Share one link that works on any screen",
      "Keep drafts private until they are ready",
      "Read every answer in one place",
      "Take the answers into a spreadsheet",
    ],
  },
  research: {
    intro: "I reviewed the public product and pricing pages of three established form builders on 3 December 2026. Plan details change over time.",
    competitors: [
      {
        name: "Tally",
        strengths: "Document-like editor, a broad set of input blocks, logic and a generous free tier.",
        opportunity: "Keep the first use approachable, and make the form and its answers feel like one workspace.",
      },
      {
        name: "Typeform",
        strengths: "Polished conversational forms, logic and integrations, with plans tied to response counts.",
        opportunity: "Keep create, share and review direct, with no plan comparison inside the core task.",
      },
      {
        name: "Fillout",
        strengths: "Multi-page forms, logic, integrations and a generous free tier.",
        opportunity: "Win on a calmer, more focused first workflow rather than on feature breadth.",
      },
    ],
    sources: [
      { label: "Tally: getting started", href: "https://tally.so/help/get-started" },
      { label: "Tally: features", href: "https://tally.so/features" },
      { label: "Tally: plans", href: "https://tally.so/help/plans-and-pricing" },
      { label: "Typeform: pricing", href: "https://www.typeform.com/pricing" },
      { label: "Fillout: pricing", href: "https://support.fillout.com/pricing" },
    ],
    takeaway:
      "The category already has capable editors. A portfolio MVP should show one coherent product loop and a clear visual voice, not try to match every mature feature.",
  },
  scope: {
    journey: ["Visitor", "Demo workspace", "Overview", "New form", "Questions", "Preview", "Publish", "Share link", "Respondent answers", "Review and export"],
    inScope: [
      "Marketing landing page",
      "Simulated sign-up and sign-in",
      "Overview dashboard with live counts",
      "Searchable, filterable form library",
      "Builder: four question types, reordering, required or optional, editable choice options",
      "Live preview, and a draft preview page that saves nothing",
      "Publish, share link and copy",
      "Public form with inline validation",
      "Response inbox, per-form responses and CSV export",
      "Stop accepting responses, delete a form",
      "Settings and demo reset",
    ],
    outOfScope:
      "Real authentication, cloud storage, collaboration, payments, file uploads, conditional logic, integrations, email notifications and analytics. These need a backend and operational security, which a static demo cannot honestly provide.",
  },
  design: {
    voice: "Warm, calm, clear and quietly optimistic.",
    palette: [
      { name: "Paper", hex: "#f7f7f2" },
      { name: "Surface", hex: "#ffffff" },
      { name: "Deep green", hex: "#234a38" },
      { name: "Leaf", hex: "#b8e5b0" },
      { name: "Muted text", hex: "#5f665b" },
      { name: "Green text", hex: "#46704c" },
    ],
    type: "Manrope for headings and DM Sans for interface text, both self-hosted under the SIL Open Font License, so the app makes no third-party font requests.",
    layout: [
      "An open landing page with a three-step “Create, share, review” section",
      "Desktop: a compact sidebar, and a two-column builder with the questions next to a live preview",
      "Mobile: bottom navigation, and a single-column builder with the questions first",
      "A small original set of inline SVG icons",
    ],
  },
  tour: [
    {
      title: "Workspace overview",
      text: "A greeting and today's date, live counts across published forms, and a list of forms with their status and response counts. Search filters the list as you type without losing focus.",
      shot: shot("desktop-overview", "Morrow overview: a greeting, response and form counts, and a list of four example forms with their status."),
    },
    {
      title: "Form builder with a live preview",
      text: "Add short-answer, email, long-answer or single-choice questions, reorder them, mark them required or optional and edit the choice options. The preview beside the builder updates as you type and cannot be submitted.",
      shot: shot("desktop-builder", "Morrow builder: four questions on the left, including a choice question with three budget options, and the live preview on the right."),
    },
    {
      title: "Publish and share",
      text: "Drafts stay private: their public link says the form is not accepting responses yet. A draft can be previewed in a new tab without saving anything. Publishing shows the share link with a Copy button.",
      shot: shot("desktop-share", "Morrow share dialog showing the form's public link and a Copy link button."),
    },
    {
      title: "Respondent form with inline validation",
      text: "Required questions and email addresses are checked in place. Each error appears under its field, is announced to screen readers, and focus moves to the first problem.",
      shot: shot("mobile-form-errors", "A Morrow form on a phone with red error messages under three empty required questions."),
      phone: true,
    },
    {
      title: "Responses and CSV export",
      text: "Every answer appears in the inbox and on each form's responses page. The CSV export numbers duplicate question labels and prefixes cells that could run as spreadsheet formulas.",
      shot: shot("desktop-responses", "Morrow responses page for one form, with response cards and a Download CSV button."),
    },
    {
      title: "Built for phones",
      text: "On small screens the workspace switches to bottom navigation, the builder stacks into one column with the questions first, and inputs use 16 px text so phones do not zoom in.",
      shot: shot("mobile-builder", "Morrow builder on a phone: one column with the questions first and navigation at the bottom."),
      phone: true,
    },
  ],
  architecture: {
    intro: "A static, client-only app built from ES modules, with no framework, build step or runtime dependencies.",
    modules: [
      { name: "js/data.js", role: "Pure data model: forms and fields with stable ids, seed data, validation, answer cleaning and CSV export. Unit-tested." },
      { name: "js/store.js", role: "Versioned localStorage persistence that reloads when another tab changes the data." },
      { name: "js/router.js", role: "Hash routes for every screen, so Back and Forward, refresh and shared links all work." },
      { name: "js/views/*", role: "Landing, workspace (overview, forms, responses, settings), builder and public form." },
      { name: "js/main.js", role: "Rendering, focus management and every user action." },
    ],
    dataModel:
      "Answers are stored by question id, not by question label. Two questions can share a label, and renaming a question does not lose its answers.",
    security: [
      "A strict Content Security Policy: same-origin scripts, styles, fonts and connections only, with no inline code and frame-ancestors 'none'",
      "X-Frame-Options DENY, nosniff, Referrer-Policy and Permissions-Policy headers",
      "All user text is HTML-escaped before it is rendered",
      "No secrets, API keys, analytics, cookies or third-party requests",
    ],
    productionPath:
      "A real product would replace the simulated sign-in and localStorage with an identity provider, an authenticated API, a database with per-account access control, server-side validation, rate limiting and a data-retention policy.",
  },
  continuation: {
    intro:
      "Morrow started as an earlier prototype whose own notes said it had never been run in a real browser. I set it up locally, tested it properly and fixed what I found before rebuilding it into modules.",
    found: [
      { title: "Web fonts never loaded", fix: "Headings fell back to a serif font. The fonts are now self-hosted and preloaded, with proper fallbacks." },
      { title: "The builder preview saved empty responses", fix: "The preview is now inert and cannot be submitted." },
      { title: "Draft forms accepted answers", fix: "A draft's public link now says the form is not accepting responses." },
      { title: "Duplicate labels overwrote answers", fix: "Answers are stored by question id." },
      { title: "Choice options could not be changed", fix: "Options are editable, with blanks and duplicates removed." },
      { title: "Greeting and dates were hard-coded", fix: "They are now calculated from the current time." },
      { title: "“Make another response” went to the home page", fix: "It now shows the same form again, empty." },
      { title: "The public form had no main landmark or page heading", fix: "It now has both." },
      { title: "The confirmation message was unstyled", fix: "The toast now has its own styles and is announced politely." },
      { title: "No page URLs and no way to delete a form", fix: "Every screen has a URL, and forms can be deleted or closed." },
    ],
    ownQa: [
      "About 40 text colours failed contrast; they now meet WCAG AA",
      "Two tabs editing the same workspace could lose data; the store now reloads on the storage event",
      "Heading-order and label-name issues flagged by axe-core were fixed",
      "Layout fixes for truncated builder labels, preview overflow on phones and a cropped list on tablets",
    ],
  },
  technologies: [
    { area: "Markup and styling", used: "Semantic HTML, CSS custom properties, grid and media queries" },
    { area: "Application", used: "Vanilla JavaScript ES modules, hash routing, native <dialog>" },
    { area: "Data", used: "localStorage with a versioned data model (browser only)" },
    { area: "Fonts", used: "Manrope and DM Sans, self-hosted (SIL OFL 1.1)" },
    { area: "Testing", used: "Node test runner, Playwright (Chromium), axe-core, Lighthouse" },
    { area: "Hosting", used: "Vercel static hosting with security headers in vercel.json" },
  ],
  testing: {
    date: "Results from runs on 3 December 2026. Local runs used a server that sends the same headers as production.",
    rows: [
      { check: "Unit tests (Node test runner)", result: "10 / 10 passed" },
      { check: "End-to-end checks (Playwright, Chromium), including 5 SEO checks", result: "107 / 107 passed" },
      { check: "axe-core accessibility scans on every main view, at 1440 px and 375 px", result: "0 violations" },
      { check: "Horizontal overflow: 10 views at 375, 768, 1024 and 1440 px", result: "None" },
      { check: "Console errors and uncaught exceptions during the full run", result: "None" },
      { check: "Lighthouse, mobile and desktop, home page and a public form (local)", result: "100 / 100 / 100 / 100" },
      { check: "Script and HTML typed into titles, labels and answers", result: "Shown as text, nothing executed" },
      { check: "CSV: formula payloads, duplicate labels, commas, quotes and line breaks", result: "Escaped correctly" },
    ],
    live: [
      "Home page, fonts and all assets load from the live site",
      "Security headers confirmed on the live responses",
      "Full flow: sign-up, create, publish, open the share link, validation, submit, inbox, reload",
      "No horizontal overflow at 375 px and 768 px",
      "Canonical URL, Open Graph tags, sitemap.xml and robots.txt confirmed",
      "No console errors",
    ],
    notTested: [
      "Safari and Firefox (tested in Chromium only)",
      "Screen readers with a real user (automated checks are not full WCAG conformance)",
      "The downloaded CSV file on the live site (the export was tested locally)",
    ],
  },
  psi: {
    intro:
      "Google PageSpeed Insights was run once against the live Morrow app's home page, on mobile and desktop. These are Lighthouse lab results from a single emulated page load, not measurements of real users. The screenshots are unedited crops of Google's report, which can be opened on Google's site.",
    reports: [
      {
        page: "Morrow app, home page",
        url: LIVE,
        reportUrl: "https://pagespeed.web.dev/analysis/https-morrow-forms-vercel-app/7jlhkphnzvu70xnyz1jn0f",
        capturedUtc: "3 Dec 2026, 06:24 UTC",
        capturedLocal: "3 Dec 2026, 14:24 MYT",
        mobile: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.9 s", lcp: "0.9 s", tbt: "0 ms", cls: "0", si: "2.3 s" },
          conditions: "Emulated Moto G Power · Slow 4G throttling · Lighthouse 13.6.0",
          shots: {
            top: shot("psi-app-mobile-top", "PageSpeed Insights mobile report for the Morrow app home page: report date, tested URL, field-data status and the four category scores."),
            metrics: shot("psi-app-mobile-metrics", "PageSpeed Insights mobile lab metrics for the Morrow app home page, with the capture time and test conditions."),
          },
        },
        desktop: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.2 s", lcp: "0.2 s", tbt: "0 ms", cls: "0", si: "0.3 s" },
          conditions: "Emulated desktop · custom throttling · Lighthouse 13.6.0",
          shots: {
            top: shot("psi-app-desktop-top", "PageSpeed Insights desktop report for the Morrow app home page: report date, tested URL, field-data status and the four category scores."),
            metrics: shot("psi-app-desktop-metrics", "PageSpeed Insights desktop lab metrics for the Morrow app home page, with the capture time and test conditions."),
          },
        },
      },
    ],
    fieldData:
      "PageSpeed Insights shows “No Data” for field data: Morrow is a portfolio demo with no real user traffic, so the Chrome UX Report holds no visits for it. Interaction to Next Paint (INP) is measured only from real users, so it is not available. The lab report measures Total Blocking Time (TBT) instead.",
    disclosures: [
      "These are lab results from one run per device on 3 December 2026. Scores can vary slightly between runs.",
      "Only the home page URL was tested. The workspace screens are #-routes of the same page, and their content comes from the visitor's own browser storage, so PageSpeed Insights cannot test them separately.",
      "Lab data is useful for comparing builds, but it is not a measure of real visitors' experience.",
    ],
  },
  limitations: [
    "Data stays in the browser that created it, so a share link only works in that browser profile.",
    "Sign-in is simulated: there are no passwords, accounts or server.",
    "Do not use the demo to collect real personal information.",
    "DM Sans ships as WOFF rather than WOFF2, because a WOFF2 encoder was not available in the build environment.",
  ],
};
