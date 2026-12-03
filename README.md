# Web Development Portfolio — Alamgir Ahmed

Web development case studies, built end to end. Redesign projects include research, a deliberately outdated **BEFORE** site, a modern **AFTER** site, automated testing and live deployment. Product projects go from research and scope to a tested, deployed web app.

> **Transparency note:** every project here is a **self-initiated conceptual project**. The businesses, products, listings and people are fictional. No client commissioned this work, no product has real users, and no BEFORE site is a real company's former website.

## Projects

| # | Project | Type | What it shows | Live | Source |
|---|---|---|---|---|---|
| 01 | **Kestrel & Key Global Homes**: international real estate | Website redesign | Property search with URL-synced filters, currency and unit conversion, maps, galleries, a validated enquiry form with API, SEO and accessibility | [BEFORE](https://web-development-portfolio-gamma.vercel.app/) · [AFTER](https://after-delta.vercel.app/) | [`projects/01-real-estate`](projects/01-real-estate) |
| 02 | **Morrow Forms**: form-builder SaaS concept | Original product (browser-only demo) | A dependency-free web app: form builder with live preview, publish and share links, inline validation, response inbox and CSV export, strict CSP | [Live app](https://morrow-forms.vercel.app/) | [`alamgir-ahmed/morrow-forms`](https://github.com/alamgir-ahmed/morrow-forms) (separate repository) |
| 03 | **Kitaloop**: e-waste website redesign & performance | Performance redesign (fictional brand, benchmarked against a real site) | Redesign of a real e-waste pickup site's scope: payout estimator, 3-step booking with validation, searchable rates; PageSpeed mobile 73 → 100 in same-minute runs | [Live site](https://kitaloop-ewaste-redesign.vercel.app/) | [`alamgir-ahmed/kitaloop-ewaste-redesign`](https://github.com/alamgir-ahmed/kitaloop-ewaste-redesign) (separate repository) |
| 04 | **Slotwise**: appointment booking SaaS | Original full-stack product (real database) | Next.js + TypeScript + Postgres (Neon): accounts, client and admin roles, booking/rescheduling/cancelling, admin calendar, services, hours, time off, in-app notifications; double-booking blocked by a Postgres exclusion constraint | [Live app](https://slotwise-booking-saas.vercel.app/) | [`alamgir-ahmed/slotwise-booking-saas`](https://github.com/alamgir-ahmed/slotwise-booking-saas) (separate repository) |

## Portfolio website
[`portfolio/`](portfolio) is the central portfolio site. It has:
- a home page with selected work and a Work page listing every published project;
- one detailed case-study page per project: redesigns get BEFORE/AFTER comparisons and PageSpeed Insights evidence, and products get a product tour, architecture notes, test results and limitations;
- About and Contact pages.

It is built with Next.js, TypeScript and Tailwind CSS. New projects are added as data, without changing the pages. See the [portfolio README](portfolio/README.md) for setup, testing and deployment.

The portfolio site has its own, separate test suite in `portfolio/tests/`: 433 browser and accessibility checks plus 12 project-data tests. These are not part of Project 01's 289 checks or the Morrow Forms, Kitaloop and Slotwise repositories' own tests, and the counts should not be added together.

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

## Project 02 at a glance

![Morrow Forms landing page](portfolio/public/projects/02-morrow-forms/desktop-landing-960.webp)

- An original form-builder SaaS concept: create a form, share one link, review the answers.
- Static HTML, CSS and vanilla JavaScript modules, with no framework, build step or runtime dependencies.
- **Browser-only demo:** sign-in is simulated and all data stays in the visitor's `localStorage`, so a share link only works in the browser that created the form.
- Its own tests (3 Dec 2026): 10 unit tests and 107 browser checks passing; local Lighthouse 100 in all four categories. Source and full case study: [`alamgir-ahmed/morrow-forms`](https://github.com/alamgir-ahmed/morrow-forms).

## Project 03 at a glance

![Kitaloop home page](portfolio/public/projects/03-kitaloop/desktop-home-after-960.webp)

- A redesign benchmarked against a real e-waste recycling website (techwastesmsia.my, not affiliated). The new site uses a fictional brand, Kitaloop, with original SVG artwork; forms send nothing.
- Static HTML, CSS and one vanilla JS file, built by a dependency-free Node script.
- Same-minute PageSpeed Insights (3 Dec 2026): reference 73 / 97 / 96 / 92 on mobile, Kitaloop 100 / 100 / 100 / 100 (desktop 75 vs 100).
- Its own tests: 100 Playwright + axe checks; local Lighthouse 100 on all six pages. Source, audit and results: [`alamgir-ahmed/kitaloop-ewaste-redesign`](https://github.com/alamgir-ahmed/kitaloop-ewaste-redesign).

## Project 04 at a glance

![Slotwise home page](portfolio/public/projects/04-slotwise/desktop-landing-960.webp)

- An original full-stack booking product for a fictional physiotherapy studio: real accounts, a Postgres database (Neon), and client and admin roles.
- Double-booking is refused by the database itself (exclusion constraint on the appointment's time range, including cleanup buffer): 12 simultaneous requests for one slot → 1 accepted, 11 refused.
- Live PageSpeed Insights (4 Dec 2026): 100 / 100 / 100 / 100 on mobile and desktop.
- Its own tests: 11 unit, 17 API integration and 104 browser/axe checks. Source and case study: [`alamgir-ahmed/slotwise-booking-saas`](https://github.com/alamgir-ahmed/slotwise-booking-saas).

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

Each website folder is self-contained, with its own README and setup steps, and is deployed independently. The portfolio site lives in `portfolio/`. Project 02 (Morrow Forms) lives in its own repository, [`alamgir-ahmed/morrow-forms`](https://github.com/alamgir-ahmed/morrow-forms).

## Credits
Photos are from [Unsplash](https://unsplash.com), credited in each site's `CREDITS.md`. Fonts are Fraunces and Manrope (SIL Open Font License). Maps use © OpenStreetMap contributors.
