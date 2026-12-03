import type { PerformanceProject } from "../types.ts";

// Project 03. Every number comes from recorded runs: docs/03-results.md and docs/01-audit-and-baseline.md
// in the kitaloop-ewaste-redesign repository. The reference site is real; Kitaloop is fictional.

const LIVE = "https://kitaloop-ewaste-redesign.vercel.app/";
const REF = "https://techwastesmsia.my/";
const COND_M = "Emulated Moto G Power, Slow 4G throttling, Lighthouse 13.6.0. Single run.";
const COND_D = "Emulated desktop, Lighthouse 13.6.0. Single run.";

export const kitaloop: PerformanceProject = {
  format: "performance",
  slug: "kitaloop-ewaste-redesign",
  number: "03",
  published: true,
  featured: 3,
  category: "Website redesign",
  title: "Kitaloop: e-waste website redesign & performance",
  tagline: "The reference site scored 73–84 on mobile. The redesign follows the same page structure and visual style, section by section, and scores 100 — with full photography kept.",
  sector: "E-waste recycling",
  year: "2026",
  kind: "Performance redesign",
  summary: "A visually faithful, much faster rebuild of a Klang Valley e-waste pickup website, with a payout estimator and a 3-step booking flow.",
  cover: {
    after: { asset: "03-kitaloop/cover", alt: "Kitaloop home page: navy hero reading “Get top cash by recycling electronic devices” with teal buttons and a licence card" },
    reference: { asset: "03-kitaloop/reference-cover", alt: "The reference site techwastesmsia.my: navy hero reading “Get top cash by recycling electronic devices”" },
  },
  tags: ["HTML", "CSS", "JavaScript", "Node build script", "Playwright", "axe-core", "Lighthouse", "Vercel"],
  highlights: [
    { value: "78 → 100", label: "Mobile Performance, back-to-back PageSpeed runs" },
    { value: "420 → 0 ms", label: "Total Blocking Time on mobile" },
    { value: "113 → 7", label: "Requests on the first mobile load" },
  ],
  links: { live: LIVE, repo: "https://github.com/alamgir-ahmed/kitaloop-ewaste-redesign", reference: REF },
  role: "Research, UX/UI design, front-end development, performance tuning, testing",
  stack: "Static HTML, CSS and vanilla JavaScript, built by a dependency-free Node script; responsive AVIF/WebP images; Vercel",
  disclosure:
    "Self-initiated conceptual project. The reference site, techwastesmsia.my, belongs to a real company that I have no connection with; I used it only for research and as a performance benchmark. The redesign uses a fictional brand, Kitaloop, with licensed stock photos, original illustrations and its own copy; client logos and reviews are labelled placeholders. Its rates, contacts and forms are placeholders, and no data is sent anywhere.",
  overview: [
    "The reference site already looks clean and modern, and real Chrome users rate it well. But Google's lab test is much harsher: on an emulated mid-range phone it scored between 73 and 84 across five runs, held back by about 600 KB of JavaScript from 51 files, render-blocking CSS and nine font families.",
    "The brief for this version was strict: keep the same section structure, hierarchy, colours, typography and proportions as the reference — photos and banners included — and still reach 100 in all four PageSpeed categories, without removing visuals to win points.",
    "I rebuilt the home page section by section against side-by-side screenshots, replaced every proprietary asset with a licensed or original equivalent, and optimised the delivery instead of the design. It scores 100 in all four PageSpeed categories on mobile and desktop.",
  ],
  scoreboard: {
    intro: "Both home pages were submitted to PageSpeed Insights one after the other on 4 December 2026, 1:46–1:47 AM GMT+8. Lab data, single runs.",
    rows: [
      { metric: "Performance (mobile)", reference: "78", after: "100" },
      { metric: "Accessibility", reference: "97", after: "100" },
      { metric: "Best Practices", reference: "96", after: "100" },
      { metric: "SEO", reference: "100", after: "100" },
      { metric: "Largest Contentful Paint (mobile)", reference: "2.6 s", after: "1.0 s" },
      { metric: "Total Blocking Time (mobile)", reference: "420 ms", after: "0 ms" },
      { metric: "Speed Index (mobile)", reference: "5.8 s", after: "1.2 s" },
      { metric: "Performance (desktop)", reference: "76", after: "100" },
    ],
    weight: [
      { metric: "Requests (first load)", reference: "113", after: "7 (HTML, JS, 4 fonts, 1 photo)" },
      { metric: "Third-party hosts", reference: "12", after: "0" },
      { metric: "JavaScript", reference: "51 files, about 600 KB", after: "1 file, about 19 KB" },
      { metric: "CSS", reference: "36 files + 25 inline blocks", after: "Inlined in each page" },
      { metric: "Font families", reference: "9", after: "3, subset and self-hosted" },
      { metric: "Images", reference: "14 files, about 560 KB", after: "17 AVIF/WebP, lazy-loaded; about 263 KB for the whole page after scrolling" },
    ],
  },
  reference: {
    intro: "techwastesmsia.my is a WordPress and Elementor site for an e-waste collector in the Klang Valley. Its goal is simple: get people to book a free pickup.",
    stack: "WordPress 7.1, Elementor with two add-on packs, Google Tag Manager, Google Ads, Site Kit and the Facebook Pixel.",
    works: [
      "A clear value proposition and a strong call to action",
      "A sticky mobile action bar for calling, WhatsApp and booking",
      "Published rates, licence details and real reviews build trust",
      "Real users already pass Core Web Vitals (LCP 1.7 s, INP 190 ms, CLS 0)",
    ],
    findings: [
      { title: "No way to estimate value", text: "Rates sit in a seven-tab table. Visitors must add up prices themselves before deciding to book." },
      { title: "See-through booking popup", text: "The 23-field popup has a semi-transparent background, so page text shows behind the fields, and a WhatsApp tab overlaps it.", shot: { asset: "03-kitaloop/reference-mobile-popup", alt: "Reference site on a phone: booking popup with page text visible behind the form fields" } },
      { title: "Clipped text and competing widgets on mobile", text: "At 390 px a subtitle is cut off mid-word, and four floating elements (action bar, side tab, back-to-top, progress bar) overlap content.", shot: { asset: "03-kitaloop/reference-mobile-clipped", alt: "Reference site on a phone: subtitle cut off at “privacy protec” with floating buttons over the content" } },
      { title: "Inconsistent typography and copy errors", text: "Sentence-case headings sit beside ALL-CAPS ones, four text fonts load, and labels contain typos such as “APPLICANES & WHITE GOOD”." },
      { title: "Heavy page build", text: "51 scripts, 36 stylesheets and 12 third-party hosts. Lighthouse estimated 1.9 s of render-blocking and 723 KB of unused JavaScript." },
    ],
  },
  strategy: [
    { title: "Match the reference, section by section", points: ["Same 12 home sections in the same order", "Same navy and teal palette, type hierarchy and spacing", "Checked with side-by-side screenshots at 1440 px"] },
    { title: "Replace, never copy, the assets", points: ["Licensed Unsplash photos of the same subjects", "Original SVG illustrations, map and licence seal", "Fictional client logos and sample reviews, clearly labelled"] },
    { title: "Optimise delivery, not the design", points: ["AVIF and WebP in several sizes, lazy-loaded below the fold", "Subset, self-hosted fonts with size-matched fallbacks", "Inlined CSS, one deferred script, hashed and cached assets"] },
  ],
  palette: [
    { name: "Navy", hex: "#0B1A2B" },
    { name: "Deep navy", hex: "#13283F" },
    { name: "Teal", hex: "#00A8A8" },
    { name: "Teal ink", hex: "#007A7A" },
    { name: "Soft blue", hex: "#F3F8FB" },
  ],
  type: "Inter (variable, 25 KB, preloaded) for body and most headings; Archivo ExtraBold (8 KB) for the large display titles; Montserrat for small labels — all subset, self-hosted WOFF2 files.",
  comparisons: [
    {
      label: "Home page, desktop",
      reference: { asset: "03-kitaloop/desktop-home-reference", alt: "Reference home page on desktop" },
      after: { asset: "03-kitaloop/desktop-home-after", alt: "Kitaloop home page on desktop" },
      note: "Same layout, hierarchy and colours as the reference, rebuilt with a fictional brand and original or licensed assets.",
    },
    {
      label: "Home page, phone",
      reference: { asset: "03-kitaloop/mobile-home-reference", alt: "Reference home page on a phone" },
      after: { asset: "03-kitaloop/mobile-home-after", alt: "Kitaloop home page on a phone" },
      note: "Same structure on a phone, with one bottom action bar and a concept notice in the top bar.",
      phone: true,
    },
  ],
  features: [
    { title: "“We pay you” rate tabs", text: "The reference's tabbed price list, rebuilt as an accessible vertical tab list generated from one data file, so every rate lives in one place.", shot: { asset: "03-kitaloop/desktop-payyou", alt: "We pay you section with a navy category sidebar and a rate table for computers and servers" } },
    { title: "What we accept, with real photos", text: "The 3 × 3 product grid keeps the reference's photo style: licensed product photos with the backgrounds removed, served as responsive AVIF/WebP.", shot: { asset: "03-kitaloop/desktop-accept", alt: "Grid of nine accepted device types with product photos and teal labels" } },
    { title: "Instant payout estimator", text: "On the rates page, add devices with steppers; the RM range updates live and is announced to screen readers. “Book with these items” carries the list into the booking form.", shot: { asset: "03-kitaloop/desktop-estimator", alt: "Estimator with laptops, a phone and a monitor added and an estimated payout range" } },
    { title: "Three-step booking with real validation", text: "Malaysian mobile numbers, 5-digit postcodes, no Sundays or past dates, company name for business bookings, and a review step before confirming.", shot: { asset: "03-kitaloop/desktop-book-review", alt: "Booking review step listing items, contact details and the pickup window" } },
    { title: "Booking on a phone", text: "On small screens the item groups fold away and each device has large quantity steppers.", shot: { asset: "03-kitaloop/mobile-book-step1", alt: "Booking step one on a phone with item groups and quantity steppers" }, phone: true },
    { title: "Searchable rate list", text: "Every rate on one page, filtered as you type, with a result count and a helpful empty state.", shot: { asset: "03-kitaloop/desktop-rates-search", alt: "Rates page filtered by the word laptop" } },
  ],
  techniques: [
    { title: "Responsive AVIF and WebP", text: "Every photo is a picture element with AVIF and WebP in two or three widths, explicit width and height, and lazy loading below the fold. A phone downloads one 400-pixel photo on first load." },
    { title: "Text as the LCP element", text: "The hero keeps the reference's look with CSS and an inline SVG ring graphic, so the largest element on first load is the headline, not an image." },
    { title: "Fonts without layout shift", text: "Three font families, subset to the characters used and self-hosted. Only the body font is preloaded; size-matched fallbacks keep text the same size when the fonts swap in." },
    { title: "Zero render-blocking requests", text: "A small Node build inlines the minified CSS into every page and loads one deferred, fingerprinted JavaScript file. Total Blocking Time is 0 ms." },
    { title: "Scroll effects without scroll listeners", text: "The marquee and progress bar are CSS animations; the header colour change and back-to-top button use IntersectionObserver, so scrolling never blocks the main thread." },
    { title: "Hashed assets, long caching", text: "Fonts, images and scripts get a content hash in their file names and a one-year immutable cache; anything without a hash is cached for one day only. A strict Content Security Policy is set in vercel.json." },
  ],
  technologies: [
    { area: "Markup and styling", used: "Semantic HTML, modern CSS (custom properties, grid, clamp())" },
    { area: "Interactivity", used: "Vanilla JavaScript, progressive enhancement" },
    { area: "Build", used: "Dependency-free Node script: partials, generated rate tables, CSS inlining, asset fingerprinting, sitemap" },
    { area: "Images and fonts", used: "sharp (AVIF/WebP), rembg (background removal), pyftsubset (font subsetting)" },
    { area: "Testing", used: "Playwright, axe-core, Lighthouse CLI, PageSpeed Insights, side-by-side visual review" },
    { area: "Hosting", used: "Vercel (free Hobby plan), GitHub" },
  ],
  testing: {
    date: "Tested on 4 December 2026 in Chromium, locally and on the live site.",
    rows: [
      { check: "End-to-end and accessibility suite (Playwright + axe-core, WCAG 2.1 AA)", result: "100/100 passed" },
      { check: "No horizontal overflow, 6 pages × 4 widths (375–1440 px)", result: "24/24" },
      { check: "Local Lighthouse mobile, home page, 3 runs", result: "99, 100, 100" },
      { check: "Live PageSpeed home page, mobile and desktop", result: "100/100/100/100" },
      { check: "Side-by-side visual review against the reference, 12 home sections", result: "Layout matched" },
    ],
    live: [
      "6 pages load with no broken images",
      "Hashed fonts and images return 200 with a one-year immutable cache header",
      "0 third-party requests on every page",
      "Estimator → booking → confirmation flow works end to end",
    ],
    notTested: ["Safari and Firefox engines (Chromium only)", "Real phones and screen readers beyond automated checks", "Pixel-level visual diff (assets intentionally differ from the reference)"],
  },
  psi: {
    intro: "Both sites were tested in PageSpeed Insights one minute apart, with the same Lighthouse version and test settings.",
    reports: [
      {
        page: "Kitaloop home page (redesign)",
        url: LIVE,
        reportUrl: "https://pagespeed.web.dev/analysis/https-kitaloop-ewaste-redesign-vercel-app/81bgaamb7y7i230k8o4scd",
        capturedUtc: "2026-12-03T17:46Z",
        capturedLocal: "4 Dec 2026, 1:46 AM GMT+8",
        mobile: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "1.0 s", lcp: "1.0 s", tbt: "0 ms", cls: "0.004", si: "1.2 s" },
          conditions: COND_M,
          shots: {
            top: { asset: "03-kitaloop/psi-after-mobile-top", alt: "PageSpeed Insights: Kitaloop mobile Performance 100" },
            metrics: { asset: "03-kitaloop/psi-after-mobile-metrics", alt: "PageSpeed metrics for Kitaloop on mobile: FCP 1.0 s, LCP 1.0 s, TBT 0 ms, CLS 0.004" },
          },
        },
        desktop: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.3 s", lcp: "0.3 s", tbt: "0 ms", cls: "0.004", si: "0.5 s" },
          conditions: COND_D,
          shots: {
            top: { asset: "03-kitaloop/psi-after-desktop-top", alt: "PageSpeed Insights: Kitaloop desktop Performance 100" },
            metrics: { asset: "03-kitaloop/psi-after-desktop-metrics", alt: "PageSpeed metrics for Kitaloop on desktop: FCP 0.3 s, LCP 0.3 s, TBT 0 ms" },
          },
        },
      },
      {
        page: "Reference home page (techwastesmsia.my)",
        url: REF,
        reportUrl: "https://pagespeed.web.dev/analysis/https-techwastesmsia-my/zrf5ijco310e1kb9pueb37",
        capturedUtc: "2026-12-03T17:47Z",
        capturedLocal: "4 Dec 2026, 1:47 AM GMT+8",
        mobile: {
          scores: { performance: 78, accessibility: 97, bestPractices: 96, seo: 100 },
          metrics: { fcp: "2.6 s", lcp: "2.6 s", tbt: "420 ms", cls: "0", si: "5.8 s" },
          flags: { fcp: "average", lcp: "average", tbt: "average", si: "poor" },
          conditions: COND_M,
          shots: {
            top: { asset: "03-kitaloop/psi-reference-mobile-top", alt: "PageSpeed Insights: reference site mobile Performance 78" },
            metrics: { asset: "03-kitaloop/psi-reference-mobile-metrics", alt: "PageSpeed metrics for the reference site on mobile: FCP 2.6 s, LCP 2.6 s, TBT 420 ms" },
          },
        },
        desktop: {
          scores: { performance: 76, accessibility: 97, bestPractices: 96, seo: 100 },
          metrics: { fcp: "0.5 s", lcp: "1.0 s", tbt: "530 ms", cls: "0.001", si: "1.1 s" },
          flags: { tbt: "poor" },
          conditions: COND_D,
          shots: {
            top: { asset: "03-kitaloop/psi-reference-desktop-top", alt: "PageSpeed Insights: reference site desktop Performance 76" },
            metrics: { asset: "03-kitaloop/psi-reference-desktop-metrics", alt: "PageSpeed metrics for the reference site on desktop: TBT 530 ms" },
          },
        },
      },
    ],
    fieldData:
      "Real-user data from Chrome over 28 days. The reference site passes Core Web Vitals for real users (LCP 1.7 s, INP 190 ms, CLS 0). Kitaloop has no field data because it has no real traffic.",
    disclosures: [
      "Lab scores vary between runs. The reference site scored 84, 78, 73, 79 and 78 in five mobile runs on 3–4 December 2026. Kitaloop scored 100 in every live PageSpeed run; one of three local Lighthouse runs gave 99.",
      "The reference site loads Google Tag Manager, Google Ads and the Facebook Pixel. Kitaloop loads no analytics or ads, and part of the gap comes from that.",
      "The comparison covers home pages only. The reference site has more pages, such as news and legal pages.",
      "Report screenshots are unedited, only cropped to the score and metrics areas.",
      "An earlier, visually different version of this redesign also scored 100; its results are kept in the repository for history.",
    ],
  },
  limitations: [
    "Kitaloop is fictional. Rates, phone numbers, statistics, client logos and reviews are placeholders and are labelled as such on the site.",
    "The booking and business forms validate and show a confirmation, but send nothing. A real version needs a form backend or WhatsApp/email integration.",
    "There is no analytics. Adding it would cost some performance; a deferred, consent-based setup keeps that small.",
    "Tested in Chromium only.",
  ],
};
