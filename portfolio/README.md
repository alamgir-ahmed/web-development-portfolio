# Alamgir Ahmed — Web Development Portfolio (site)

The central portfolio website: a home page with selected work, a Work page listing every published project, one case-study page per project, About and Contact pages, and a custom 404 page.

> Every case study is a **self-initiated conceptual project**. The businesses, products, listings and people in them are fictional.

## Tech stack
- **Framework:** Next.js 16 (App Router, fully static pages), React 19 and TypeScript.
- **Styling:** Tailwind CSS 4 with design tokens in `app/globals.css`.
- **Fonts:** Space Grotesk and Inter, self-hosted from Fontsource through `next/font/local` (SIL Open Font License).
- **Services:** no database, API keys or paid services.

## Project structure
```
portfolio/
├── app/
│   ├── page.tsx                  Home: hero, what I build, selected work, skills, how I work, what you can expect, contact CTA
│   ├── work/page.tsx             Work: every published project (category filter appears with 2+ categories)
│   ├── projects/[slug]/page.tsx  Case-study page (one per project, generated from data)
│   ├── about/page.tsx            About
│   ├── contact/page.tsx          Contact: Upwork and GitHub
│   ├── not-found.tsx             404 page
│   ├── sitemap.ts, robots.ts, icon.svg, opengraph-image.jpg
│   └── globals.css               Design tokens
├── components/                   Header and mobile menu, footer, page header, project and Work cards,
│                                 comparison slider, case-study contents list, PageSpeed section…
├── lib/
│   ├── site.ts                   Name, links and the Upwork profile URL
│   ├── profile.ts                About content: introduction, skills with evidence labels, timeline, approach, learning
│   ├── home.ts                   Home page text (hero, services, approach, expectations)
│   ├── projects.ts               Project list and helpers (published, featured, categories)
│   ├── nav.ts                    Main navigation (header, mobile menu, footer)
│   ├── projects/real-estate.ts   Project 01 content (redesign)
│   ├── projects/morrow-forms.ts  Project 02 content (original product)
│   ├── projects/kitaloop.ts      Project 03 content (performance redesign; code in alamgir-ahmed/kitaloop-ewaste-redesign)
│   ├── projects/slotwise.ts      Project 04 content (full-stack product; code in alamgir-ahmed/slotwise-booking-saas)
│   ├── types.ts                  Project types: RedesignProject and ProductProject
│   └── assets.ts                 Image list (file names and sizes)
├── public/projects/01-real-estate/   WebP screenshots for Project 01
├── public/projects/04-slotwise/      WebP screenshots for Project 04 (from the running Slotwise production build, 4 Dec 2026)
├── public/projects/03-kitaloop/      WebP screenshots for Project 03 (live redesign, reference site captured 3 Dec 2026, cropped PageSpeed reports)
├── public/projects/02-morrow-forms/  WebP screenshots for Project 02 (from the morrow-forms repo's docs/screenshots)
├── public/about/                 About portrait (crop of the owner's photo, 400 and 680 px WebP)
└── tests/
    ├── test_portfolio.py         Browser tests (Playwright + axe-core)
    └── projects-data.test.ts     Project data rules (Node's built-in test runner)
```

## Run locally
Requires Node.js 20.9 or newer.

```bash
cd portfolio
npm install
npm run dev        # development server on http://localhost:3000
npm run build && npm start   # production build
```

Quality checks: `npm run typecheck`, `npm run lint` and `npm run test:data` (the data test needs Node.js 22.6 or newer).

## Settings
- **Upwork link:** `upworkUrl` in `lib/site.ts` holds the clean profile URL. It is used by the Contact page, About page, case-study page and footer. It is deliberately not in the header. Set it to an empty string to hide every Upwork button.
- **Site address:** canonical URLs, the sitemap and Open Graph tags use the following, in this order:
  1. `NEXT_PUBLIC_SITE_URL`, if it is set.
  2. Otherwise, Vercel's production domain (`VERCEL_PROJECT_PRODUCTION_URL`), added automatically on Vercel.
  3. Otherwise, `http://localhost:3000`.

  No environment variables are required.

## Adding a project (Project 02 and later)
1. Put the project's WebP screenshots in `public/projects/<folder>/`.
2. Add one entry per image to `lib/assets.ts`. Each entry gives the file name, width and height for every size.
3. Create `lib/projects/<name>.ts` that exports a `Project` object. There are two formats; TypeScript reports any missing field:
   - a **website redesign** (`RedesignProject`, with BEFORE/AFTER sites): use `lib/projects/real-estate.ts` as the template;
   - an **original product** (`ProductProject`, `format: "product"`, no BEFORE/AFTER): use `lib/projects/morrow-forms.ts` as the template. Its page is rendered by `components/case-study/ProductCaseStudy.tsx`, and its PageSpeed section appears only once `psi` reports are added. Template wording (header labels, section titles, captions) can be overridden per project with the optional `copy` field; see `lib/projects/slotwise.ts`.
   - a **performance redesign benchmarked against a real reference site** (`PerformanceProject`, `format: "performance"`): use `lib/projects/kitaloop.ts` as the template. Its page is rendered by `components/case-study/PerformanceCaseStudy.tsx` (scoreboard, reference audit, side-by-side screenshots, both PageSpeed reports).
4. Add the project to the list in `lib/projects.ts`. Put the newest project first.
5. In the project file, set:
   - `published: true` to show it (`false` keeps it as a hidden draft);
   - `featured: 1`, `2` or `3` to also show it in Home's Selected work, in that order (leave it out to show it on the Work page only);
   - `category`, e.g. `"Website redesign"`. The Work page shows a category filter once published projects use two or more categories.

These update automatically:
- the Work page and, for featured projects, Home's Selected work;
- the case-study page;
- the About page list;
- the sitemap;
- the page metadata.

## Screenshots
The images are resized WebP copies of the approved Step 8.2 screenshots. Each image is available in one or two widths.
- **Site screenshots:** taken from the production builds of the Kestrel & Key BEFORE and AFTER sites.
- **Morrow Forms screenshots:** taken from the running Morrow Forms app (desktop 1440 × 900 and an emulated 390 × 844 phone), copied from that repository's `docs/screenshots/` and resized.
- **PageSpeed screenshots:** cropped from Google PageSpeed Insights reports of the live AFTER site.

The images are not edited apart from cropping and resizing.

**Credits**
- **Property photos** inside the screenshots are from [Unsplash](https://unsplash.com/license) and are credited in [`projects/01-real-estate/after/CREDITS.md`](../projects/01-real-estate/after/CREDITS.md) and [`projects/01-real-estate/before/CREDITS.md`](../projects/01-real-estate/before/CREDITS.md).
- **PageSpeed images** are screenshots of Google PageSpeed Insights reports.
- **Fonts:** Space Grotesk and Inter are under the SIL Open Font License.

## Testing
**Latest result (3 December 2026, local production build, Project 03 added): 381/381 browser checks passed, plus 11/11 project-data tests.**

This suite tests only the portfolio website. It is separate from the 289 checks for Project 01's BEFORE and AFTER sites, which live in `projects/01-real-estate/tests/`, and from Morrow Forms' own tests in its repository. The counts should not be added together.

```bash
npm run build && npm start              # in one terminal (port 3000)
pip install playwright                  # one-time setup
python3 tests/test_portfolio.py http://localhost:3000 node_modules/axe-core/axe.min.js
npm run test:data                       # project data rules (no browser needed)
```
The tests cover:
- every page: status, title, H1, description, canonical URL, Open Graph image, images and alt text;
- internal links and anchors;
- navigation: desktop links and current-page marker, the mobile Menu (open, Escape, focus return, links);
- Home's Selected work, the Work page gallery and the Contact options;
- the About page: portrait, confirmed timeline, honest skill labels, no invented claims, structured data;
- Upwork links (clean URL, never in the header), no Upwork statistics and no email address on any page;
- the footer, the case-study breadcrumb, contents highlighting, closing CTA and More work link;
- the skip link and the 404 page (including axe);
- the comparison slider (keyboard, buttons, click, a real mouse drag, page switching, side-by-side view);
- the PageSpeed section;
- no sideways scrolling at 375, 768, 1024 and 1440 px;
- axe-core accessibility checks on desktop and mobile;
- `sitemap.xml` and `robots.txt`.

Set `CHROME_PATH` to use an installed Chrome.

## Deploy to Vercel
Create a separate Vercel project that imports this repository:

| Setting | Value |
|---|---|
| Root Directory | `portfolio` |
| Framework Preset | Next.js |
| Build, output and install commands | Defaults |
| Environment variables | None |
