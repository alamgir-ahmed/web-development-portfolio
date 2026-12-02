import type { Project, PsiResult, Shot } from "../types.ts";

const shot = (name: string, alt: string): Shot => ({ asset: `01-real-estate/${name}`, alt });

const psiShots = (page: string, device: "mobile" | "desktop", label: string): PsiResult["shots"] => ({
  top: shot(`psi-${page}-${device}-top`, `PageSpeed Insights ${device} report for the ${label}: report date, tested URL, field-data status and the four category scores.`),
  metrics: shot(`psi-${page}-${device}-metrics`, `PageSpeed Insights ${device} lab metrics for the ${label}, with the capture time and test conditions.`),
});

const MOBILE = "Emulated Moto G Power · Slow 4G throttling · Lighthouse 13.6.0";
const DESKTOP = "Emulated desktop · custom throttling · Lighthouse 13.6.0";

export const realEstate: Project = {
  slug: "kestrel-key-real-estate-redesign",
  number: "01",
  published: true,
  featured: 1,
  category: "Website redesign",
  title: "Kestrel & Key Global Homes",
  tagline: "Real estate website redesign: from a dated property site to a fast, accessible search experience for international buyers.",
  sector: "International real estate",
  year: "2026",
  kind: "Website redesign case study",
  summary:
    "A dated property site rebuilt as a fast, accessible Next.js app with real search, currency conversion, maps and validated forms.",
  cover: {
    after: shot("cover-after", "AFTER: the redesigned Kestrel & Key home page with a clear headline and a single search box."),
    before: shot("cover-before", "BEFORE: the dated Kestrel & Key home page with a narrow fixed layout and a crowded sidebar."),
  },
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "Leaflet", "Playwright"],
  highlights: [
    { value: "289 / 289", label: "automated checks passed on the BEFORE and AFTER sites" },
    { value: "100", label: "PSI Accessibility, Best Practices and SEO on all 6 live runs" },
    { value: "30", label: "pages in the AFTER site" },
  ],
  links: {
    before: "https://web-development-portfolio-gamma.vercel.app/",
    after: "https://after-delta.vercel.app/",
    repo: "https://github.com/alamgir-ahmed/web-development-portfolio/tree/main/projects/01-real-estate",
  },
  role: "Research, UX/UI design, front-end and back-end development, testing, deployment",
  stack: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Leaflet",
  disclosure:
    "Self-initiated conceptual project. Kestrel & Key Global Homes is a fictional business created for this case study. No client commissioned this work, the BEFORE site was never a real company's website, and all listings, prices and agents are invented. Photos are illustrative stock images from Unsplash.",
  overview: [
    "Kestrel & Key Global Homes is an imaginary boutique agency that helps people buy or rent homes in five countries: Malaysia, Thailand, Portugal, Mexico and New Zealand.",
    "I set myself a realistic brief. Take a website that looks and behaves like many property sites from the early 2010s and rebuild it for buyers who browse on their phones, think in their own currency, and need clear answers about buying abroad.",
    "The project follows the full redesign process I would use with a client: research a real reference site, build a working “before” baseline, design and develop the new site, test it with automated checks, and deploy both versions so anyone can compare them live.",
  ],
  audience: {
    business: "International residential real estate (sales and long-term rentals).",
    who: [
      { title: "Overseas buyers and investors", text: "Comparing property in several countries." },
      { title: "Expats and remote workers", text: "Looking for a long-term rental before they buy." },
      { title: "Retirees and second-home seekers", text: "Who want clear guidance on what foreigners are allowed to own." },
    ],
    needs: [
      "Prices in their own currency",
      "Sizes in the units they know",
      "Filters for what matters abroad, such as tenure",
      "The rules, before they make an enquiry",
    ],
  },
  reference: {
    intro:
      "To ground the redesign in real-world problems, I reviewed a large international property portal, realtor.com/international. It was used for research only: no branding, text, listings or images were copied, and the project has no affiliation with that site.",
    scope: ["Home page, a country results page, filters and a property page", "Desktop and mobile widths"],
    findings: [
      { title: "Navigation", text: "The main menu sends international visitors to pages built for a different, domestic audience." },
      { title: "Settings", text: "Currency and unit settings, which matter most to this audience, are hidden in a small corner widget." },
      { title: "Search", text: "Filters for size and tenure are missing, active filters cannot be removed one by one, and result counts are not formatted." },
      { title: "Listing cards", text: "Agent tools are shown to buyers, raw addresses are used as titles, and icons without text labels are merged into one number by screen readers." },
      { title: "Property pages", text: "The main heading is only a suburb name, descriptions are unstructured, and there is no cost calculator or neighbourhood summary." },
    ],
  },
  beforeSite: {
    text: "The BEFORE site is a deliberately dated version of the same fictional agency, built in plain HTML, CSS and JavaScript. Its problems are design and usability problems, not broken code or security holes.",
    works: ["Search by location and country", "Property pages with a photo gallery", "A currency switcher", "Validated contact and enquiry forms"],
  },
  problems: [
    {
      number: 1,
      title: "No mobile layout",
      why: "Phones show a tiny, zoomed-out version of a fixed 960 px page that scrolls sideways, yet most property browsing happens on phones.",
      solution: "A mobile-first, responsive layout tested at 375, 768, 1024 and 1440 px, with a mobile menu and a full-screen filter panel.",
      seeAlso: "Mobile comparisons",
    },
    {
      number: 2,
      title: "Location-only search",
      why: "There are no filters for price, bedrooms, type, size or tenure, so visitors cannot narrow results to homes they can afford or legally buy.",
      solution: "Keyword search plus filters for buy/rent, country, type, price, bedrooms, bathrooms, size and tenure, with removable chips, sorting, grid/list views and pagination.",
      before: shot("b-search", "BEFORE: the property list with one location box, a country menu and results titled with raw street addresses."),
      after: shot("a-search", "AFTER: the filter panel beside the results, with a result count, sorting and view options."),
    },
    {
      number: 3,
      title: "Currency hidden in the footer",
      why: "International visitors compare prices across five currencies, but the only currency control sits at the very bottom of the page, and converted prices hide the original price.",
      solution: "Currency (local plus six) and sq ft / m² menus in the header, remembered on the next visit. Converted prices keep the original listing price underneath.",
      before: shot("b-currency", "BEFORE: the dark footer with the “Show prices in” currency menu next to the copyright line."),
      afterExtra: shot("a-cur-header", "AFTER: the currency menu set to USD and the unit menu set to m², next to the Saved button in the site header."),
      after: shot("a-cur-card", "AFTER: a listing card showing ≈ US$967,400 with “Listed at €890,000” underneath, and the size in square metres."),
    },
    {
      number: 4,
      title: "Raw titles and a wall of text",
      why: "The street address is the heading, and key facts such as tenure, land size and year built are buried in one long paragraph.",
      solution: "Descriptive headlines and a structured key-facts grid, plus highlights, neighbourhood notes and travel times.",
      before: shot("b-property", "BEFORE: a property page with the street address as the heading, a small facts table and one long description paragraph."),
      after: shot("a-facts", "AFTER: the key-facts grid with type, rooms, built-up and land size, tenure, year built, parking, furnishing and reference."),
    },
    {
      number: 5,
      title: "No guidance for foreign buyers",
      why: "The biggest question for this audience, “Am I allowed to buy here?”, goes unanswered.",
      solution: "Each destination page summarises the rules for foreign buyers, links to its sources, shows a review date and carries a clear “not legal advice” note.",
      beforeMissing: "The BEFORE site has no page about the rules for foreign buyers, so there is nothing to screenshot: the problem is the missing content.",
      after: shot("a-rules", "AFTER: the “Can foreigners buy in Thailand?” panel with three rules, a not-legal-advice note, a review date and two source links."),
    },
    {
      number: 6,
      title: "Visual clutter",
      why: "A scrolling news ticker, a crowded sidebar on every page, glossy gradients, clashing colours and 10–11 px text make the site feel untrustworthy and hard to read.",
      solution: "A calm, editorial design system: one message per section, generous spacing, a restrained palette and readable type sizes.",
      seeAlso: "Desktop comparisons",
    },
    {
      number: 7,
      title: "Form errors away from their fields",
      why: "All errors appear in one red box above the form. Visitors must work out which field each message refers to, fields are not highlighted, and screen readers are not told which field is invalid.",
      solution: "Each message appears under its own field, invalid fields are highlighted and announced, and the same rules are checked again on the server.",
      before: shot("b-form", "BEFORE: the contact form after pressing Submit, with three errors grouped in a red box above the fields."),
      after: shot("a-form", "AFTER: the contact form after pressing Submit, with a highlighted field and an error message under each required field."),
    },
  ],
  strategy: [
    {
      title: "Information architecture built for international buyers",
      points: [
        "The main navigation follows how these visitors decide: Properties, Destinations, Buyer Guide, About and Saved.",
        "Every country has its own page with its listings and its rules for foreign buyers.",
      ],
    },
    {
      title: "Visitor settings in plain sight",
      points: [
        "Currency and units sit in the header and are remembered on the next visit.",
        "Converted prices always show the original listing price as well.",
      ],
    },
    {
      title: "A search that keeps up with the visitor",
      points: [
        "Every filter is stored in the page address, so visitors can share a search, refresh or press Back without losing their place.",
        "Results are rendered on the server, so they appear quickly and still work without JavaScript.",
      ],
    },
    {
      title: "Accessibility and performance from the start",
      points: [
        "Semantic headings, labelled icons, visible focus states, and keyboard-friendly menus, dialogs and gallery.",
        "Maps load only when they scroll into view.",
      ],
    },
  ],
  palette: [
    { name: "Ink navy", hex: "#16213A" },
    { name: "Warm sand", hex: "#EFE7DA" },
    { name: "Paper", hex: "#FBF8F3" },
    { name: "Terracotta", hex: "#C2593A" },
    { name: "Sea green", hex: "#2F6F73" },
  ],
  type: "Fraunces for headings and Manrope for body text, self-hosted. An 8 px spacing scale, a 1200 px content width, and short motion (150–250 ms) that turns off when the visitor's device asks for reduced motion.",
  afterSite: {
    text: "The AFTER site is a full Next.js application with 30 pages: the 29 listed in its sitemap, plus a private Saved homes page.",
    pages: ["Home", "Searchable Properties page", "18 property pages", "Destinations overview and 5 country pages", "Buyer Guide, About and Contact", "Saved homes"],
  },
  comparisons: [
    {
      id: "home",
      label: "Home",
      before: { shot: shot("desktop-home-before", "BEFORE home page at 1440 × 900: a fixed 960 px column, a scrolling ticker and a crowded sidebar."), note: "A fixed 960 px column, scrolling ticker, crowded sidebar and 10–11 px text." },
      after: { shot: shot("desktop-home-after", "AFTER home page at 1440 × 900: a large headline, a short introduction, a Buy/Rent search box and a photo."), note: "One clear headline, one search box and a calm, editorial layout." },
    },
    {
      id: "search",
      label: "Search",
      before: { shot: shot("desktop-search-before", "BEFORE property search at 1440 × 900: one location box and results titled with street addresses."), note: "Location-only search; every result is titled with a raw street address." },
      after: { shot: shot("desktop-search-after", "AFTER property search at 1440 × 900: a filter panel and a grid of listing cards with descriptive titles."), note: "Keyword search, eight filters, sorting and descriptive listing cards." },
    },
    {
      id: "property",
      label: "Property page",
      before: { shot: shot("desktop-property-before", "BEFORE property page for the Porto townhouse: the street address as the heading, a photo and a small table."), note: "The street address is the heading; facts sit in a small table beside one long paragraph." },
      after: { shot: shot("desktop-property-after", "AFTER property page for the same Porto townhouse: a descriptive headline, the price, Save and Share buttons and a photo mosaic."), note: "A descriptive headline, clear price, Save and Share, and a photo mosaic that opens a lightbox." },
    },
  ],
  mobileComparisons: [
    {
      id: "mobile-home",
      label: "Home",
      before: { shot: shot("mobile-home-before", "BEFORE home page on a 390 px phone: the whole desktop page shrunk to fit, with unreadably small text."), note: "No mobile layout: the desktop page is shrunk to fit the phone." },
      after: { shot: shot("mobile-home-after", "AFTER home page on a 390 px phone: a large headline, readable text and a thumb-friendly search form."), note: "Mobile-first layout, readable type and a thumb-friendly search." },
    },
    {
      id: "mobile-property",
      label: "Property page",
      before: { shot: shot("mobile-property-before", "BEFORE property page on a 390 px phone: the shrunk desktop page with tiny buttons and links."), note: "Buttons and links are too small to tap reliably." },
      after: { shot: shot("mobile-property-after", "AFTER property page on a 390 px phone: breadcrumbs, a large headline, the price, Save, Share and Enquire buttons."), note: "Stacked layout, large touch targets and a visible Enquire button." },
    },
  ],
  features: [
    {
      title: "Photo gallery lightbox",
      text: "Opens on the photo that was clicked, works with arrow keys, Escape and swipe, and returns focus to the thumbnail when it closes.",
      shot: shot("feature-gallery", "The gallery lightbox showing photo 2 of 5 with previous and next buttons."),
    },
    {
      title: "Repayment estimator",
      text: "On homes for sale, visitors change the deposit, interest rate and loan term and see the monthly repayment straight away. It is labelled as an illustration, not financial advice.",
      shot: shot("a-estimator", "The repayment estimator with a 30% deposit, 5% interest and a 25-year term, showing a monthly repayment of €3,642."),
    },
    {
      title: "Full-screen filters on mobile",
      text: "On phones the filters open in a full-screen dialog with large controls, closed with the × button or the Escape key.",
      shot: shot("feature-mobile-filters", "The full-screen filter dialog on a phone, with search, buy or rent, country, property type and price fields."),
      phone: true,
    },
    {
      title: "Area maps with Leaflet and OpenStreetMap",
      text: "Property pages show an approximate-area circle and destination pages show a marker for each home, with pop-ups that link to the listing. The map code loads only when the map scrolls into view, and no paid API or key is used.",
      verified:
        "No screenshot: map tiles cannot load in the environment used to capture these images. The map was checked on the live site on 2 December 2026: the property map loaded 6 of 6 tiles with its area circle, and the Thailand map showed 4 markers whose pop-ups link to their listings.",
      links: [
        { label: "See the Thailand map live", href: "https://after-delta.vercel.app/destinations/thailand" },
        { label: "See a property map live", href: "https://after-delta.vercel.app/properties/porto-restored-townhouse-foz-do-douro" },
      ],
    },
  ],
  behindTheScenes: [
    { title: "Typed data", text: "Listings, destinations and agents are TypeScript data, so a missing field is caught before the site is built." },
    { title: "One validated endpoint", text: "A single POST /api/enquiry route checks the content type, request size and every field. Demo only: nothing is stored or sent." },
    { title: "SEO foundations", text: "Every page has its own title, description and canonical URL, plus an Open Graph image. The site also has a sitemap and a robots file." },
    { title: "Saved homes", text: "A shortlist kept in the visitor's browser, with a count in the header." },
  ],
  technologies: [
    { area: "Core", before: "HTML, CSS, vanilla JavaScript", after: "Next.js 16 (App Router), React 19, TypeScript" },
    { area: "Styling", before: "Hand-written CSS", after: "Tailwind CSS 4 with design tokens" },
    { area: "Maps", before: "—", after: "Leaflet 1.9 and OpenStreetMap (no API key)" },
    { area: "Forms", before: "Browser-side validation", after: "Shared validation in the browser and a Next.js API route" },
    { area: "Testing", before: "Playwright", after: "Node.js unit tests, Playwright, axe-core, Lighthouse" },
    { area: "Hosting", before: "Vercel (static)", after: "Vercel" },
  ],
  testing: {
    date: "Local production builds, 2–3 December 2026",
    suites: [
      { name: "BEFORE: pages, links, search, currency, gallery, forms, photos, 4 screen widths", checks: "42 / 42" },
      { name: "AFTER: data integrity", checks: "20 / 20" },
      { name: "AFTER: search, currency and unit logic", checks: "31 / 31" },
      { name: "AFTER: form validation, repayment formula, buyer-rules content", checks: "18 / 18" },
      { name: "AFTER: layout, navigation, mobile menu, fonts", checks: "28 / 28" },
      { name: "AFTER: Properties search, filters and sorting", checks: "56 / 56" },
      { name: "AFTER: every page, links, gallery, map, forms, API, SEO, axe-core accessibility, 4 screen widths", checks: "94 / 94" },
    ],
    total: "289 / 289 passed",
    extra: "TypeScript, ESLint, the production build and npm audit (0 vulnerabilities) also pass.",
    live: [
      "All 29 sitemap pages and the Saved page load, with no broken images.",
      "Map tiles, markers and pop-ups work.",
      "Filters, currency and unit switching, saved homes, the gallery, the estimator and both forms work.",
      "At 390 px, the key pages have no sideways scrolling.",
    ],
    caughtBug:
      "The first live Lighthouse run gave the Properties page an SEO score of 92: it had inherited the home page's canonical URL, which local tests missed. Every page now declares its own canonical URL, a new automated test checks this on every page, and the live SEO score is 100.",
    notTested: "A manual pass with a real screen reader and tests on physical phones. Layouts were checked with browser device emulation.",
  },
  psi: {
    intro:
      "Google PageSpeed Insights was run against the live AFTER site for three key pages, on mobile and desktop. The screenshots are unedited crops of Google's report, and each report can be opened on Google's site.",
    reports: [
      {
        page: "Home page",
        url: "https://after-delta.vercel.app/",
        reportUrl: "https://pagespeed.web.dev/analysis/https-after-delta-vercel-app/86z4v9ozxxtq4liif0z79y",
        capturedUtc: "2 Dec 2026, 16:47 UTC",
        capturedLocal: "3 Dec 2026, 00:47 MYT",
        mobile: {
          scores: { performance: 98, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "1.3 s", lcp: "1.3 s", tbt: "10 ms", cls: "0", si: "4.1 s" },
          flags: { si: "average" },
          conditions: MOBILE,
          shots: psiShots("home", "mobile", "home page"),
        },
        desktop: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.2 s", lcp: "0.4 s", tbt: "0 ms", cls: "0", si: "0.4 s" },
          conditions: DESKTOP,
          shots: psiShots("home", "desktop", "home page"),
        },
      },
      {
        page: "Properties (search) page",
        url: "https://after-delta.vercel.app/properties",
        reportUrl: "https://pagespeed.web.dev/analysis/https-after-delta-vercel-app-properties/gk5q2y31zujklk6sqqikt7",
        capturedUtc: "2 Dec 2026, 16:49 UTC",
        capturedLocal: "3 Dec 2026, 00:49 MYT",
        mobile: {
          scores: { performance: 98, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "1.0 s", lcp: "2.3 s", tbt: "30 ms", cls: "0.003", si: "2.7 s" },
          conditions: MOBILE,
          shots: psiShots("properties", "mobile", "Properties page"),
        },
        desktop: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.3 s", lcp: "0.4 s", tbt: "0 ms", cls: "0", si: "0.6 s" },
          conditions: DESKTOP,
          shots: psiShots("properties", "desktop", "Properties page"),
        },
      },
      {
        page: "Property page",
        url: "https://after-delta.vercel.app/properties/porto-restored-townhouse-foz-do-douro",
        reportUrl:
          "https://pagespeed.web.dev/analysis/https-after-delta-vercel-app-properties-porto-restored-townhouse-foz-do-douro/kx8b7nnchs73krps4smnng",
        capturedUtc: "2 Dec 2026, 16:50 UTC",
        capturedLocal: "3 Dec 2026, 00:50 MYT",
        mobile: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.9 s", lcp: "1.6 s", tbt: "0 ms", cls: "0", si: "0.9 s" },
          conditions: MOBILE,
          shots: psiShots("property", "mobile", "property page"),
        },
        desktop: {
          scores: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
          metrics: { fcp: "0.2 s", lcp: "0.5 s", tbt: "0 ms", cls: "0", si: "0.3 s" },
          conditions: DESKTOP,
          shots: psiShots("property", "desktop", "property page"),
        },
      },
    ],
    fieldData:
      "For all three pages, PageSpeed Insights shows “No Data” for field data: the Chrome UX Report does not hold enough real-user visits for this site. Interaction to Next Paint (INP) is measured only from real users, so it is not available. The lab report measures Total Blocking Time (TBT) instead.",
    disclosures: [
      "Home page, mobile: Speed Index is 4.1 s, which Google marks amber (needs improvement). It is the only metric in these six runs outside the green range.",
      "Lab scores vary slightly between runs. In an earlier run the Properties page scored 100 for mobile Performance; in this run it scored 98. The figures above are the dated runs linked here.",
      "Lab data comes from one emulated page load per device. It is useful for comparing builds but is not a measure of real visitors' experience.",
    ],
    beforeComparison:
      "For comparison, the BEFORE site scored Performance 75–100, Accessibility 92–98, Best Practices 92–96 and SEO 60–63 in local Lighthouse mobile runs (not PageSpeed Insights). Its SEO score is partly low on purpose: the fictional site asks search engines not to index it, and it has no mobile viewport tag.",
  },
};
