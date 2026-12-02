# Web Development Portfolio — Alamgir Ahmed

Website redesign case studies, built end to end: research, a deliberately outdated **BEFORE** site, a modern **AFTER** site, automated testing and live deployment.

> **Transparency note:** every project here is a **self-initiated conceptual project**. The businesses, listings and people are fictional. No client commissioned this work, and no BEFORE site is a real company's former website.

## Projects

| # | Project | What it shows | BEFORE | AFTER | Source |
|---|---|---|---|---|---|
| 01 | **Kestrel & Key Global Homes**: international real estate | Property search with URL-synced filters, currency and unit conversion, maps, galleries, a validated enquiry form with API, SEO and accessibility | [Live demo](https://web-development-portfolio-gamma.vercel.app/) | Deployment in progress | [`projects/01-real-estate`](projects/01-real-estate) |

## Project 01 at a glance

| BEFORE (conceptual, dated) | AFTER (modern redesign) |
|---|---|
| ![BEFORE home page](projects/01-real-estate/docs/screenshots/before-home.jpg) | ![AFTER home page](projects/01-real-estate/docs/screenshots/after-home.jpg) |
| ![BEFORE on a phone: fixed-width page, zoomed out](projects/01-real-estate/docs/screenshots/before-mobile.jpg) | ![AFTER on a phone: responsive Properties page](projects/01-real-estate/docs/screenshots/after-mobile.jpg) |

**AFTER highlights:**
- Next.js 16, React 19, TypeScript and Tailwind CSS 4.
- Real search and filters, a gallery, maps, a cost calculator and server-validated forms.
- Lighthouse 90+ in all categories on the tested pages.
- 287 automated checks passing (see the [project README](projects/01-real-estate/README.md)).

## Repository Structure
```
projects/
└── 01-real-estate/
    ├── before/   Static HTML/CSS/JS site (deployed as its own Vercel project)
    ├── after/    Next.js application (deployed as its own Vercel project)
    ├── tests/    Automated tests for both sites
    ├── tools/    Build and asset scripts
    └── docs/     Screenshots
```

Each website folder is self-contained, with its own README and setup steps, and is deployed independently.

## Credits
Photos are from [Unsplash](https://unsplash.com), credited in each site's `CREDITS.md`. Fonts are Fraunces and Manrope (SIL Open Font License). Maps use © OpenStreetMap contributors.
