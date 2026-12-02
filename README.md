# Web Development Portfolio — Alamgir Ahmed

Website redesign case studies, built end to end: research, a deliberately outdated **BEFORE** site, a modern **AFTER** site, automated testing and live deployment.

> **Transparency note:** every project here is a **self-initiated conceptual project**. The businesses, listings and people are fictional. No client commissioned this work, and no BEFORE site is a real company's former website.

## Projects

| # | Project | What it shows | BEFORE | AFTER | Source |
|---|---|---|---|---|---|
| 01 | **Kestrel & Key Global Homes**: international real estate | Property search with URL-synced filters, currency and unit conversion, maps, galleries, a validated enquiry form with API, SEO and accessibility | [Live demo](https://web-development-portfolio-gamma.vercel.app/) | [Live demo](https://after-delta.vercel.app/) | [`projects/01-real-estate`](projects/01-real-estate) |

## Portfolio website
[`portfolio/`](portfolio) is the central portfolio site. It has:
- a home page with selected work and a Work page listing every published project;
- one detailed case-study page per project, with BEFORE/AFTER comparisons and PageSpeed Insights evidence;
- About and Contact pages.

It is built with Next.js, TypeScript and Tailwind CSS. New projects are added as data, without changing the pages. See the [portfolio README](portfolio/README.md) for setup, testing and deployment.

The portfolio site has its own, separate test suite in `portfolio/tests/`: 252 browser and accessibility checks plus 5 project-data tests. These are not part of Project 01's 289 checks, and the two counts should not be added together.

The portfolio site is live at https://portfolio-sigma-one-2gn0jugkzy.vercel.app/ (verified 3 December 2026).

## Project 01 at a glance

| BEFORE (conceptual, dated) | AFTER (modern redesign) |
|---|---|
| ![BEFORE home page](projects/01-real-estate/docs/screenshots/before-home.jpg) | ![AFTER home page](projects/01-real-estate/docs/screenshots/after-home.jpg) |
| ![BEFORE on a phone: fixed-width page, zoomed out](projects/01-real-estate/docs/screenshots/before-mobile.jpg) | ![AFTER on a phone: responsive Properties page](projects/01-real-estate/docs/screenshots/after-mobile.jpg) |

**AFTER highlights:**
- Next.js 16, React 19, TypeScript and Tailwind CSS 4.
- Real search and filters, a gallery, maps, a cost calculator and server-validated forms.
- Live PageSpeed Insights (2 Dec 2026): Accessibility, Best Practices and SEO 100 on all six runs; Performance 98–100 (mobile) and 100 (desktop).
- 289 automated checks passing for Project 01's BEFORE and AFTER sites: 42 BEFORE + 247 AFTER (see the [project README](projects/01-real-estate/README.md)).

## Repository Structure
```
portfolio/        Central portfolio website (Next.js, its own Vercel project)
projects/
└── 01-real-estate/
    ├── before/   Static HTML/CSS/JS site (deployed as its own Vercel project)
    ├── after/    Next.js application (deployed as its own Vercel project)
    ├── tests/    Automated tests for both sites
    ├── tools/    Build and asset scripts
    └── docs/     Screenshots
```

Each website folder is self-contained, with its own README and setup steps, and is deployed independently. The portfolio site lives in `portfolio/`.

## Credits
Photos are from [Unsplash](https://unsplash.com), credited in each site's `CREDITS.md`. Fonts are Fraunces and Manrope (SIL Open Font License). Maps use © OpenStreetMap contributors.
