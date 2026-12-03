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
  tagline: "A clean, modern recycling website scored 73–84 on mobile. The redesign keeps the same scope, fixes real UX problems and scores 100.",
  sector: "E-waste recycling",
  year: "2026",
  kind: "Performance redesign",
  summary: "A faster, clearer redesign of a Klang Valley e-waste pickup website, with an instant payout estimator and a 3-step booking flow.",
  cover: {
    after: { asset: "03-kitaloop/cover", alt: "Kitaloop home page: dark green hero reading “E-waste pickup that pays you.” with lime buttons and a device illustration" },
    reference: { asset: "03-kitaloop/reference-cover", alt: "The reference site techwastesmsia.my: navy hero reading “Get top cash by recycling electronic devices”" },
  },
  tags: ["HTML", "CSS", "JavaScript", "Node build script", "Playwright", "axe-core", "Lighthouse", "Vercel"],
  highlights: [
    { value: "73 → 100", label: "Mobile Performance, same-minute PageSpeed runs" },
    { value: "600 → 0 ms", label: "Total Blocking Time on mobile" },
    { value: "113 → 4", label: "Requests on the home page" },
  ],
  links: { live: LIVE, repo: "https://github.com/alamgir-ahmed/kitaloop-ewaste-redesign", reference: REF },
  role: "Research, UX/UI design, front-end development, performance tuning, testing",
  stack: "Static HTML, CSS and vanilla JavaScript, built by a dependency-free Node script; Vercel",
  disclosure:
    "Self-initiated conceptual project. The reference site, techwastesmsia.my, belongs to a real company that I have no connection with; I used it only for research and as a performance benchmark. The redesign uses a fictional brand, Kitaloop, with original artwork and copy. Its rates, contacts and forms are placeholders, and no data is sent anywhere.",
  overview: [
    "The reference site already looks clean and modern, and real Chrome users rate it well. But Google's lab test is much harsher: on an emulated mid-range phone it scored between 73 and 84 across three runs, held back by about 600 KB of JavaScript from 51 files, render-blocking CSS and nine font families.",
    "My goal was a redesign that is at least as professional, fixes the genuine UX problems I found, and scores close to 100 — measured honestly, under the same conditions, at the same minute.",
    "The result is a seven-page site with an instant payout estimator, a three-step booking flow with real validation, a searchable rate list and business pages. It scores 100 in all four PageSpeed categories on mobile and desktop.",
  ],
  scoreboard: {
    intro: "Both home pages were submitted to PageSpeed Insights within the same minute: 3 December 2026, 8:58 PM GMT+8. Lab data, single runs.",
    rows: [
      { metric: "Performance (mobile)", reference: "73", after: "100" },
      { metric: "Accessibility", reference: "97", after: "100" },
      { metric: "Best Practices", reference: "96", after: "100" },
      { metric: "SEO", reference: "92", after: "100" },
      { metric: "Largest Contentful Paint (mobile)", reference: "2.6 s", after: "1.0 s" },
      { metric: "Total Blocking Time (mobile)", reference: "600 ms", after: "0 ms" },
      { metric: "Speed Index (mobile)", reference: "5.7 s", after: "1.1 s" },
      { metric: "Performance (desktop)", reference: "75", after: "100" },
    ],
    weight: [
      { metric: "Requests", reference: "113", after: "4 (HTML, JS, font, icon)" },
      { metric: "Third-party hosts", reference: "12", after: "0" },
      { metric: "JavaScript", reference: "51 files, about 600 KB", after: "1 file, about 17 KB" },
      { metric: "CSS", reference: "36 files + 25 inline blocks", after: "Inlined, about 29 KB" },
      { metric: "Font families", reference: "9", after: "1 + system fonts" },
      { metric: "Images", reference: "14 files, about 560 KB", after: "Inline SVG only" },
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
    { title: "Estimate first, then book", points: ["Instant payout estimator on the home page", "One tap carries the chosen items into booking", "A running total stays visible while booking"] },
    { title: "One calm booking page", points: ["Three steps: items, pickup details, review", "Inline validation for Malaysian mobile numbers, postcodes and dates", "A review summary and a confirmation with a calendar file"] },
    { title: "A lean build by design", points: ["Static pages, CSS inlined, one deferred script", "One self-hosted font with a size-matched fallback", "Original inline SVG artwork, no third-party requests"] },
  ],
  palette: [
    { name: "Forest", hex: "#0F2A1F" },
    { name: "Canopy", hex: "#14402E" },
    { name: "Signal lime", hex: "#C8F04A" },
    { name: "Paper", hex: "#F5F3EA" },
    { name: "Ink", hex: "#13201A" },
  ],
  type: "Space Grotesk (one variable WOFF2 file, 22 KB) for headings; the device's system font for body text.",
  comparisons: [
    {
      label: "Home page, desktop",
      reference: { asset: "03-kitaloop/desktop-home-reference", alt: "Reference home page on desktop" },
      after: { asset: "03-kitaloop/desktop-home-after", alt: "Kitaloop home page on desktop" },
      note: "Same message — free pickup that pays — with a payout estimate as the primary action.",
    },
    {
      label: "Home page, phone",
      reference: { asset: "03-kitaloop/mobile-home-reference", alt: "Reference home page on a phone" },
      after: { asset: "03-kitaloop/mobile-home-after", alt: "Kitaloop home page on a phone" },
      note: "One action bar instead of four floating widgets; a clear concept notice at the top.",
      phone: true,
    },
  ],
  features: [
    { title: "Instant payout estimator", text: "Add devices with steppers; the RM range updates live and is announced to screen readers. “Book with these items” carries the list into the booking form.", shot: { asset: "03-kitaloop/desktop-estimator", alt: "Estimator with laptops, a phone and a monitor added and an estimated payout range" } },
    { title: "Three-step booking with real validation", text: "Malaysian mobile numbers, 5-digit postcodes, no Sundays or past dates, company name for business bookings, photo limits, and a review step before confirming.", shot: { asset: "03-kitaloop/desktop-book-review", alt: "Booking review step listing items, contact details and the pickup window" } },
    { title: "Running total on a phone", text: "On small screens the estimate sits right under the item list, so it never scrolls out of reach.", shot: { asset: "03-kitaloop/mobile-book-step1", alt: "Booking step one on a phone with item groups and a running total" }, phone: true },
    { title: "Searchable rate list", text: "Every rate on one page, filtered as you type, with a result count and a helpful empty state.", shot: { asset: "03-kitaloop/desktop-rates-search", alt: "Rates page filtered by the word laptop" } },
    { title: "Business and decommissioning", text: "A five-step data-centre decommissioning process, compliance documents and a validated quote form.", shot: { asset: "03-kitaloop/desktop-business", alt: "Business page with the decommissioning steps on a dark green background" } },
  ],
  techniques: [
    { title: "Zero render-blocking requests", text: "A small Node build inlines the minified CSS into every page, so the browser can paint as soon as the HTML arrives." },
    { title: "Text as the LCP element", text: "The largest element on first load is the headline, not a photo, so LCP equals first paint." },
    { title: "One deferred script", text: "All interactivity is one fingerprinted, cached vanilla JS file. No framework runs on page load, so Total Blocking Time is 0 ms." },
    { title: "No layout shift from fonts", text: "The single heading font is preloaded, and a size-adjusted fallback keeps text the same size when it swaps in." },
    { title: "SVG instead of photos", text: "Illustrations, icons and the map are inline SVG: no image downloads, sharp on every screen." },
    { title: "Caching and headers", text: "Immutable one-year caching for assets, plus a strict Content Security Policy and other security headers in vercel.json." },
  ],
  technologies: [
    { area: "Markup and styling", used: "Semantic HTML, modern CSS (custom properties, grid, clamp())" },
    { area: "Interactivity", used: "Vanilla JavaScript, progressive enhancement" },
    { area: "Build", used: "Dependency-free Node script: partials, generated rate tables, CSS inlining, JS fingerprinting, sitemap" },
    { area: "Testing", used: "Playwright, axe-core, Lighthouse CLI, PageSpeed Insights" },
    { area: "Hosting", used: "Vercel (free Hobby plan), GitHub" },
  ],
  testing: {
    date: "Tested on 3 December 2026 in Chromium, locally and on the live site.",
    rows: [
      { check: "End-to-end and accessibility suite (Playwright + axe-core, WCAG 2.1 AA)", result: "100/100 passed" },
      { check: "No horizontal overflow, 6 pages × 4 widths (375–1440 px)", result: "24/24" },
      { check: "Local Lighthouse mobile, all 6 pages", result: "100/100/100/100" },
      { check: "Live PageSpeed home page, mobile and desktop", result: "100/100/100/100" },
      { check: "Internal links resolve", result: "All 200" },
    ],
    live: [
      "6 pages and the 404 page load with one H1 and a self-referencing canonical",
      "0 third-party requests on every page",
      "sitemap.xml and robots.txt return 200",
      "Estimator → booking → confirmation flow works end to end",
    ],
    notTested: ["Safari and Firefox engines (Chromium only)", "Real phones and screen readers beyond automated checks", "The downloaded calendar file in calendar apps"],
  },
  psi: {
    intro: "Both sites were tested in PageSpeed Insights within the same minute, so the network and Lighthouse version were identical.",
    reports: [
      {
        page: "Kitaloop home page (redesign)",
        url: LIVE,
        reportUrl: "https://pagespeed.web.dev/analysis/https-kitaloop-ewaste-redesign-vercel-app/ib04rnwfpe19eeyaon4so6",
        capturedUtc: "2026-12-03T12:58Z",
        capturedLocal: "3 Dec 2026, 8:58 PM GMT+8",
        mobile: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "1.0 s", lcp: "1.0 s", tbt: "0 ms", cls: "0", si: "1.1 s" },
          conditions: COND_M,
          shots: {
            top: { asset: "03-kitaloop/psi-after-mobile-top", alt: "PageSpeed Insights: Kitaloop mobile Performance 100" },
            metrics: { asset: "03-kitaloop/psi-after-mobile-metrics", alt: "PageSpeed metrics for Kitaloop on mobile: FCP 1.0 s, LCP 1.0 s, TBT 0 ms, CLS 0" },
          },
        },
        desktop: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.3 s", lcp: "0.3 s", tbt: "0 ms", cls: "0.001", si: "0.5 s" },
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
        reportUrl: "https://pagespeed.web.dev/analysis/https-techwastesmsia-my/wc6m68a7q3oecyx8pxcbah",
        capturedUtc: "2026-12-03T12:58Z",
        capturedLocal: "3 Dec 2026, 8:58 PM GMT+8",
        mobile: {
          scores: { performance: 73, accessibility: 97, bestPractices: 96, seo: 92 },
          metrics: { fcp: "2.6 s", lcp: "2.6 s", tbt: "600 ms", cls: "0", si: "5.7 s" },
          flags: { fcp: "average", lcp: "average", tbt: "poor", si: "average" },
          conditions: COND_M,
          shots: {
            top: { asset: "03-kitaloop/psi-reference-mobile-top", alt: "PageSpeed Insights: reference site mobile Performance 73" },
            metrics: { asset: "03-kitaloop/psi-reference-mobile-metrics", alt: "PageSpeed metrics for the reference site on mobile: FCP 2.6 s, LCP 2.6 s, TBT 600 ms" },
          },
        },
        desktop: {
          scores: { performance: 75, accessibility: 97, bestPractices: 96, seo: 92 },
          metrics: { fcp: "0.5 s", lcp: "1.0 s", tbt: "560 ms", cls: "0.001", si: "1.3 s" },
          flags: { tbt: "poor" },
          conditions: COND_D,
          shots: {
            top: { asset: "03-kitaloop/psi-reference-desktop-top", alt: "PageSpeed Insights: reference site desktop Performance 75" },
            metrics: { asset: "03-kitaloop/psi-reference-desktop-metrics", alt: "PageSpeed metrics for the reference site on desktop: TBT 560 ms" },
          },
        },
      },
    ],
    fieldData:
      "Real-user data from Chrome over 28 days. The reference site passes Core Web Vitals for real users (LCP 1.7 s, INP 190 ms, CLS 0). Kitaloop has no field data because it has no real traffic.",
    disclosures: [
      "Lab scores vary between runs. The reference site scored 84, 78 and 73 in three mobile runs on 3 December 2026; the owner's earlier run gave 81.",
      "The reference site loads Google Tag Manager, Google Ads and the Facebook Pixel. Kitaloop loads no analytics or ads, and part of the gap comes from that.",
      "The comparison covers home pages only. The reference site has more pages, such as news and legal pages.",
      "Report screenshots are unedited, only cropped to the score and metrics areas.",
    ],
  },
  limitations: [
    "Kitaloop is fictional. Rates, phone numbers and the email address are placeholders.",
    "The booking and business forms validate and show a confirmation, but send nothing. A real version needs a form backend or WhatsApp/email integration.",
    "There is no analytics. Adding it would cost some performance; a deferred, consent-based setup keeps that small.",
    "Tested in Chromium only.",
  ],
};
