# Kestrel & Key Global Homes — AFTER Website (Modern Redesign)

> **Conceptual portfolio project.** A modern redesign of a fictional international property agency, designed and developed by Alamgir Ahmed. Kestrel & Key Global Homes is not a real company, and all listings, prices and agents are fictional.

**Status:** in development (Phase 4, Step 4.1 complete: project setup, design system and site layout).

## Tech Stack
| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, with design tokens in `app/globals.css` |
| Fonts | Fraunces and Manrope, self-hosted via Fontsource (SIL Open Font License) |
| Data | Local TypeScript data files. No database, paid API or environment variables. |

## Project Structure
```
after/
├── app/            Routes (App Router): layout, pages, 404
├── components/     Reusable UI (header, footer, logo, ...)
├── lib/            Site settings and shared logic
└── public/         Static files
```

## Run Locally
Requires Node.js 20.9 or newer.
```bash
cd projects/01-real-estate/after
npm install
npm run dev        # development server at http://localhost:3000
```

## Quality Checks
```bash
npm run typecheck  # TypeScript
npm run lint       # ESLint (Next.js rules)
npm run build      # production build
```

## Deploy to Vercel
1. In Vercel, select **Add New… → Project** and import `alamgir-ahmed/web-development-portfolio`.
2. Set **Root Directory** to `projects/01-real-estate/after`.
3. Keep **Framework Preset** as **Next.js**, with the default build settings.
4. No environment variables are needed.
5. Select **Deploy**, then share the project's production domain (Settings → Domains), not the deployment-specific URL.
