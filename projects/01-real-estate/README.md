# Project 01 — Kestrel & Key Global Homes (Real Estate Website Redesign)

> **Self-initiated conceptual project** by Alamgir Ahmed. Kestrel & Key Global Homes is a fictional international property agency. All listings, prices and agents are invented, photos are illustrative stock images, and no client commissioned this work.

| | Link |
|---|---|
| BEFORE (live) | https://web-development-portfolio-gamma.vercel.app/ |
| AFTER (live) | https://after-delta.vercel.app/ |
| Case study page | https://portfolio-sigma-one-2gn0jugkzy.vercel.app/projects/kestrel-key-real-estate-redesign |
| BEFORE source | [`before/`](before) |
| AFTER source | [`after/`](after) |

> **Demo limitations:** listings, prices and agents are fictional. The enquiry form validates in the browser and on the server, but nothing is stored or sent. Saved homes and the currency and unit preferences are kept only in the visitor's own browser (`localStorage`). Maps show approximate areas only.

![AFTER home page](docs/screenshots/after-home.jpg)

## 1. Overview
A complete redesign case study for an agency that helps international buyers find homes in Malaysia, Thailand, Portugal, Mexico and New Zealand. The work covers research, a conceptual "before" website, a modern "after" website, automated testing and deployment.

**Audience:** overseas buyers, expats, retirees and second-home investors comparing property in several countries.

## 2. Research
Large international property portals were reviewed for patterns and pain points; the main reference was realtor.com/international, used for research only, with no affiliation, branding or content copied. Common problems found:
- Navigation that leaves the international section.
- Hidden currency and unit settings.
- Location-only search and missing filters (size, tenure).
- Agent tools shown to buyers, and unlabelled icons.
- Unstructured descriptions and no guidance on foreign-buyer rules.

## 3. BEFORE: conceptual, deliberately dated
Plain HTML, CSS and JavaScript ([`before/`](before)), fully working but with the problems above:
- A fixed 960px layout that zooms out on phones.
- Tiny mixed fonts, glossy gradients, a scrolling ticker and a cluttered sidebar.
- Raw addresses as titles, and location-only search.
- Currency hidden in the footer, and one long description paragraph.

![BEFORE home page](docs/screenshots/before-home.jpg)

## 4. AFTER: modern redesign
Next.js application ([`after/`](after)).

| Problem in BEFORE | Solution in AFTER |
|---|---|
| Fixed-width layout | Mobile-first responsive design, tested at 375 / 768 / 1024 / 1440px |
| Location-only search | Keyword, buy/rent, country, type, price, beds, baths, size and tenure filters, with removable chips, sorting, grid/list view and pagination |
| Filters lost on refresh | Filters stored in the URL: shareable links, a working Back button, server-rendered results that also work without JavaScript |
| Hidden currency | Header currency switcher (6 currencies plus local) and sq ft / m² toggle, remembered in the browser |
| Raw address titles and wall of text | Descriptive headlines, key-facts grid, highlights and a neighbourhood section |
| No buyer guidance | Destination pages with researched foreign-buyer rules, cited sources and a review date; a Buyer Guide |
| Basic forms | Enquiry form with the same validation in the browser and on the server (`POST /api/enquiry`), accessible error messages and a spam trap (demo only, nothing stored or sent) |
| No visual tools | Gallery lightbox (keyboard and swipe), repayment estimator, Leaflet/OpenStreetMap maps (approximate areas only) |

| Properties search | Property page | Phone |
|---|---|---|
| ![AFTER properties search with filters](docs/screenshots/after-properties.jpg) | ![AFTER property page](docs/screenshots/after-property.jpg) | ![AFTER properties page on a phone](docs/screenshots/after-mobile.jpg) |

**Design system:**
- **Colours:** ink navy, warm sand, paper white and a terracotta accent, all checked for WCAG AA contrast.
- **Fonts:** Fraunces for headings and Manrope for body text, self-hosted.
- **Layout and motion:** an 8px spacing scale, and gentle motion that respects the visitor's reduced-motion setting.

## 5. Technologies
| | BEFORE | AFTER |
|---|---|---|
| Core | HTML, CSS, vanilla JavaScript | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Hand-written CSS | Tailwind CSS 4 with design tokens |
| Maps | — | Leaflet 1.9 + OpenStreetMap (no API key) |
| Data | JavaScript file | Typed TypeScript data |
| Testing | Playwright (Python) | Node.js unit tests, Playwright, axe-core, Lighthouse |

No database, no paid services and no environment variables are required. (The AFTER site optionally reads `NEXT_PUBLIC_SITE_URL` for canonical URLs; on Vercel it falls back to the production domain automatically.)

## 6. Testing
All results below come from actual test runs on 2–3 December 2026.

These counts cover only this project's BEFORE and AFTER sites:
- **BEFORE:** 42 checks.
- **AFTER:** 247 checks.

The portfolio website in `portfolio/` has its own separate test suite, which is not included here.

| Suite | Result |
|---|---|
| BEFORE: pages, links, search, currency, gallery, forms, photos, layout (`tests/test_before.py`) | 42/42 |
| AFTER: data integrity (`tests/check_after_data.ts`) | 20/20 |
| AFTER: search, currency and unit logic (`tests/test_after_filters.ts`) | 31/31 |
| AFTER: validation, repayment formula, rules content (`tests/test_after_logic.ts`) | 18/18 |
| AFTER: layout, navigation, mobile menu (`tests/test_after_step1.py`) | 28/28 |
| AFTER: Properties search (`tests/test_after_step3.py`) | 56/56 |
| AFTER: all pages, links, forms, API, SEO (including canonical URLs), accessibility (axe-core), layout (`tests/test_after_phase4.py`) | 94/94 |
| **Total (BEFORE 42 + AFTER 247)** | **289/289** |

**PageSpeed Insights on the live AFTER site** (2 Dec 2026, 16:47–16:50 UTC; Lighthouse 13.6.0 lab data). Scores are Performance / Accessibility / Best Practices / SEO.

| Page | Mobile | Desktop | Report |
|---|---|---|---|
| Home | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | [PSI](https://pagespeed.web.dev/analysis/https-after-delta-vercel-app/86z4v9ozxxtq4liif0z79y) |
| Properties | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | [PSI](https://pagespeed.web.dev/analysis/https-after-delta-vercel-app-properties/gk5q2y31zujklk6sqqikt7) |
| Property (Porto townhouse) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | [PSI](https://pagespeed.web.dev/analysis/https-after-delta-vercel-app-properties-porto-restored-townhouse-foz-do-douro/kx8b7nnchs73krps4smnng) |

Notes on these results:
- **Field data:** "No Data". The Chrome UX Report does not hold enough real-user visits for this site, so INP (a real-user metric) is not available.
- **Home mobile Speed Index:** 4.1 s, which Google marks as needing improvement. It is the only metric outside the green range in these runs.
- **Variation:** lab scores vary between runs.

**BEFORE site** (local Lighthouse, mobile): 75–100 / 92–98 / 92–96 / 60–63. SEO is partly lowered on purpose: `noindex` and no mobile viewport.

**Verified on the live site:**
- map tiles;
- every sitemap page;
- filters, currency and units, saved homes, gallery, estimator and forms;
- no sideways scrolling at 390 px.

**Not yet tested:** a real screen reader and physical phones.

### Run the sites locally

```bash
cd projects/01-real-estate

# AFTER (Next.js) — Node.js 20.9 or newer
cd after && npm install && npm run dev      # http://localhost:3000

# BEFORE (static HTML) — any static server, from a second terminal
cd before && python3 -m http.server 8000    # http://localhost:8000
```

### Running the tests
Requirements:
- Node.js 22.18 or newer (it runs the TypeScript tests directly).
- Python 3 with Playwright (`pip install playwright && playwright install chromium`).

Set `CHROME_PATH` to use an installed Chrome instead.

```bash
cd projects/01-real-estate

# Unit and data tests
node tests/check_after_data.ts
node tests/test_after_filters.ts
node tests/test_after_logic.ts

# AFTER browser tests (start the site first: cd after && npm install && npm run build && npm start)
mkdir -p screenshots
node tests/expected_after_results.ts > expected.json
python3 tests/test_after_step1.py  http://localhost:3000 screenshots
python3 tests/test_after_step3.py  http://localhost:3000 screenshots expected.json
python3 tests/test_after_phase4.py http://localhost:3000 screenshots after/node_modules/axe-core/axe.min.js

# BEFORE browser tests (start the site first: cd before && python3 -m http.server 8000)
python3 tests/test_before.py http://localhost:8000 screenshots
```

## 7. Deployment (Vercel)
Two separate Vercel projects import the same repository:

| Setting | BEFORE | AFTER |
|---|---|---|
| Root Directory | `projects/01-real-estate/before` | `projects/01-real-estate/after` |
| Framework Preset | Other | Next.js |
| Build / Output | Leave empty | Defaults |
| Environment variables | None | None |

Share each project's **production domain** (Settings → Domains). Deployment-specific URLs ask visitors to log in.

## 8. Credits
- **Photos:** [Unsplash](https://unsplash.com/license), listed in [`before/CREDITS.md`](before/CREDITS.md) and [`after/CREDITS.md`](after/CREDITS.md).
- **Fonts:** Fraunces and Manrope (SIL Open Font License).
- **Map data:** © OpenStreetMap contributors.
- **Foreign-buyer rules:** summarised from the sources linked on each destination page. General information, not legal advice.
