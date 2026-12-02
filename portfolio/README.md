# Alamgir Ahmed — Web Development Portfolio (site)

The central portfolio website: a home page with the project gallery, one case-study page per project, an About page and a custom 404 page.

> Every case study is a **self-initiated conceptual project**. The businesses, listings and people in them are fictional.

## Tech stack
- **Framework:** Next.js 16 (App Router, fully static pages), React 19 and TypeScript.
- **Styling:** Tailwind CSS 4 with design tokens in `app/globals.css`.
- **Fonts:** Space Grotesk and Inter, self-hosted from Fontsource through `next/font/local` (SIL Open Font License).
- **Services:** no database, API keys or paid services.

## Project structure
```
portfolio/
├── app/
│   ├── page.tsx                  Home: introduction, project gallery, skills, process
│   ├── projects/[slug]/page.tsx  Case-study page (one per project, generated from data)
│   ├── about/page.tsx            About
│   ├── not-found.tsx             404 page
│   ├── sitemap.ts, robots.ts, icon.svg, opengraph-image.jpg
│   └── globals.css               Design tokens
├── components/                   Header, footer, project card, comparison slider, PageSpeed section…
├── lib/
│   ├── site.ts                   Name, links and the Upwork profile URL
│   ├── profile.ts                Skills, process and working principles
│   ├── projects.ts               List of projects
│   ├── projects/real-estate.ts   Project 01 content
│   ├── types.ts                  The Project type every case study follows
│   └── assets.ts                 Image list (file names and sizes)
├── public/projects/01-real-estate/   WebP screenshots for Project 01
└── tests/test_portfolio.py       Browser tests
```

## Run locally
Requires Node.js 20.9 or newer.

```bash
cd portfolio
npm install
npm run dev        # development server on http://localhost:3000
npm run build && npm start   # production build
```

Quality checks: `npm run typecheck` and `npm run lint`.

## Settings
- **Upwork link:** `upworkUrl` in `lib/site.ts` holds the clean profile URL. It is used by the header, home page, About page, case-study page and footer. Set it to an empty string to hide every Upwork button.
- **Site address:** canonical URLs, the sitemap and Open Graph tags use the following, in this order:
  1. `NEXT_PUBLIC_SITE_URL`, if it is set.
  2. Otherwise, Vercel's production domain (`VERCEL_PROJECT_PRODUCTION_URL`), added automatically on Vercel.
  3. Otherwise, `http://localhost:3000`.

  No environment variables are required.

## Adding a project (Project 02 and later)
1. Put the project's WebP screenshots in `public/projects/<folder>/`.
2. Add one entry per image to `lib/assets.ts`. Each entry gives the file name, width and height for every size.
3. Create `lib/projects/<name>.ts` that exports a `Project` object. Use `lib/projects/real-estate.ts` as the template; TypeScript reports any missing field.
4. Add the project to the list in `lib/projects.ts`. Put the newest project first.

These update automatically:
- the home-page gallery card;
- the case-study page;
- the About page list;
- the sitemap;
- the page metadata.

## Screenshots
The images are resized WebP copies of the approved Step 8.2 screenshots. Each image is available in one or two widths.
- **Site screenshots:** taken from the production builds of the Kestrel & Key BEFORE and AFTER sites.
- **PageSpeed screenshots:** cropped from Google PageSpeed Insights reports of the live AFTER site.

The images are not edited apart from cropping and resizing.

**Credits**
- **Property photos** inside the screenshots are from [Unsplash](https://unsplash.com/license) and are credited in [`projects/01-real-estate/after/CREDITS.md`](../projects/01-real-estate/after/CREDITS.md) and [`projects/01-real-estate/before/CREDITS.md`](../projects/01-real-estate/before/CREDITS.md).
- **PageSpeed images** are screenshots of Google PageSpeed Insights reports.
- **Fonts:** Space Grotesk and Inter are under the SIL Open Font License.

## Testing
**Latest result (3 December 2026, local production build): 147/147 checks passed in 3 separate runs.**

This suite tests only the portfolio website. It is separate from the 289 checks for Project 01's BEFORE and AFTER sites, which live in `projects/01-real-estate/tests/`. The two counts should not be added together.

```bash
npm run build && npm start              # in one terminal (port 3000)
pip install playwright                  # one-time setup
python3 tests/test_portfolio.py http://localhost:3000 node_modules/axe-core/axe.min.js
```
The tests cover:
- every page: status, title, H1, description, canonical URL, Open Graph image, images and alt text;
- internal links and anchors;
- the skip link and the 404 page;
- the comparison slider (keyboard, buttons, click, page switching, side-by-side view);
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
