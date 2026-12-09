import type { ProductProject, Shot } from "../types.ts";

// Every fact below comes from the slotwise-booking-saas repository (README.md, docs/) and from
// test runs that were actually performed. Nothing here describes real users, customers or results.

const shot = (name: string, alt: string): Shot => ({ asset: `04-slotwise/${name}`, alt });

const LIVE = "https://slotwise-booking-saas.vercel.app/";

export const slotwise: ProductProject = {
  format: "product",
  slug: "slotwise-appointment-booking-saas",
  number: "04",
  published: true,
  featured: 4,
  category: "SaaS product",
  title: "Slotwise",
  tagline: "A full-stack appointment booking app: clients book, move and cancel online, and the studio runs its calendar, services and hours from one dashboard.",
  sector: "Appointment scheduling",
  year: "2026",
  kind: "Full-stack product case study",
  summary:
    "A full-stack booking SaaS with real accounts, a Postgres database, client and admin roles, and double-booking blocked by the database itself.",
  cover: {
    main: shot("cover", "Slotwise home page: the headline “Appointment booking that never double-books.” beside a live availability panel with open and hatched, taken times."),
    mobile: shot("mobile-book", "Slotwise booking screen on a phone: a week strip with open-slot counts and a grid of times, one selected in yellow and taken ones hatched."),
  },
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Zod", "Playwright"],
  highlights: [
    { value: "1 of 12", label: "simultaneous requests for one time slot succeeds; the other 11 get “just taken”" },
    { value: "132", label: "automated checks: unit, API integration and browser tests" },
    { value: "100", label: "PageSpeed score in all four categories on the live home page, mobile and desktop" },
  ],
  links: { live: LIVE, repo: "https://github.com/alamgir-ahmed/slotwise-booking-saas" },
  role: "Product research, UX/UI design, full-stack development, database design, testing, deployment",
  stack: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, PostgreSQL (Neon), Drizzle ORM, Zod, Vercel",
  disclosure:
    "Self-initiated conceptual project. Slotwise is a product I designed and built for this portfolio. Tidewater Physio, its staff and its clients are fictional, and no client commissioned the work. Acuity Scheduling and Cal.com were looked at for category research only; none of their branding, copy or interfaces were copied.",
  demoNotice:
    "Accounts, bookings and notifications are stored in a real Postgres database, but the demo data is reset every day. Two one-click demo accounts (a client and the studio admin) are available. No emails or texts are sent, and no payments are taken. Use example details only.",
  copy: {
    demoLabel: "Live demo with a real database. ",
    results: "132 automated checks passed · 12 simultaneous bookings, exactly 1 accepted · live PageSpeed 100 × 4",
    productTitle: "Book, move, cancel and manage, on one shared calendar",
    mainCaption: "Home page with live availability, desktop",
    mobileCaption: "Choosing a time on a phone",
    designTitle: "Hatching means “not available”, everywhere",
    fixesTitle: "Found by testing, then fixed",
    technologiesIntro: "Everything runs on free tiers: Vercel for the app and the daily reset job, Neon for Postgres. No paid APIs or secret third-party keys.",
    linksNote: "Demo data resets every day. Use example names and emails only.",
  },
  overview: [
    "Slotwise is an appointment booking product for small appointment-based businesses such as clinics, studios and salons. The live demo is set up for Tidewater Physio, a fictional physiotherapy studio in New York.",
    "Unlike my earlier front-end projects, this one is a complete web application: a database, an API, sign-up and sign-in, two user roles and server-side business rules. Everything you can click in the demo reads and writes the real database.",
    "The central engineering problem is booking integrity: two people must never get the same time, even if they press “Book” at the same moment. Slotwise solves it in the database, not only in application code, and the test suite proves it.",
  ],
  problem: {
    statement:
      "Small appointment businesses still lose hours to phone tag: booking, moving and cancelling by phone or message, then keeping a paper or spreadsheet calendar in sync. Clients want to see real availability and change plans themselves; the business wants a calendar it can trust, with its own hours, breaks and rules.",
    audience: [
      { title: "Clients", text: "Want to see open times, book in a minute and reschedule without calling." },
      { title: "Studio owners and front desk", text: "Need one calendar, control of hours and services, and no double bookings." },
      { title: "Practitioners", text: "Need cleanup time between sessions and a clear view of the day." },
    ],
    needs: [
      "See real open times before choosing",
      "Book, reschedule and cancel online, within the studio's rules",
      "Never double-book, including cleanup time",
      "Manage services, opening hours, breaks and time off",
      "Know when something changes",
    ],
  },
  research: {
    intro: "I reviewed public help pages and category guides for established schedulers on 4 December 2026, looking for patterns clients and businesses expect. Product details change over time.",
    competitors: [
      {
        name: "Acuity Scheduling",
        strengths: "Clients can schedule, reschedule and cancel on their own, from links in their confirmation.",
        opportunity: "Keep self-service rescheduling inside one signed-in dashboard, with the rules shown up front.",
      },
      {
        name: "Cal.com",
        strengths: "Frames the scheduler as an always-on receptionist: clients book, reschedule or cancel without the business stepping in.",
        opportunity: "Show availability before the first click, so clients don't open full days.",
      },
      {
        name: "Category guides (Software Advice, Capterra)",
        strengths: "Buyers ask most for online self-scheduling, calendar management and reminders, and complain about limited self-service.",
        opportunity: "Make self-service and the business's own calendar the core, and leave payments and integrations out of an MVP.",
      },
    ],
    sources: [
      { label: "Acuity: how clients book", href: "https://it.acuityscheduling.com/learn/how-clients-book-with-acuity" },
      { label: "Cal.com: small business scheduling guide", href: "https://cal.com/pl/blog/a-small-business-guide-to-appointment-scheduling-software" },
      { label: "Software Advice: appointment scheduling software", href: "https://www.softwareadvice.com/appointment-scheduling/" },
      { label: "Capterra: key scheduling features", href: "https://www.capterra.com/resources/key-appointment-scheduling-software-features/" },
    ],
    takeaway:
      "Mature schedulers compete on integrations and payments. A credible full-stack MVP should nail the core loop (accurate availability, self-service changes, a trustworthy calendar) and prove it can't double-book.",
  },
  scope: {
    journey: ["Visitor", "Live availability", "Create account", "Book", "Notification", "Reschedule or cancel", "Studio calendar", "Mark completed"],
    inScope: [
      "Registration, sign-in and sign-out with real password hashing and sessions",
      "Client and admin roles, checked on every page and API route",
      "Service list, week strip with open-slot counts, time picker",
      "Booking with notes; rescheduling; cancelling with a reason",
      "Client dashboard: upcoming and history",
      "Admin overview with today's schedule and key numbers",
      "Week calendar with opening hours, breaks and time off",
      "Appointments list with search, filters and paging",
      "Services: add, edit, hide; length, cleanup buffer, price, colour",
      "Opening hours with breaks, time off, booking rules",
      "In-app notifications for both roles",
      "Daily demo reset",
    ],
    outOfScope:
      "Payments, email and SMS, several staff calendars, recurring appointments, external calendar sync and multi-business sign-up. Each needs paid services or much more scope; they are listed as next steps rather than half-built.",
  },
  design: {
    voice: "Calm, precise and practical, like a good front desk.",
    palette: [
      { name: "Canvas", hex: "#f2f4f7" },
      { name: "Ink", hex: "#18202e" },
      { name: "Harbour teal", hex: "#0f5c6e" },
      { name: "Marigold (your pick)", hex: "#f4b43a" },
      { name: "Fern (completed)", hex: "#256b3f" },
      { name: "Line", hex: "#d7dde6" },
    ],
    type: "Bricolage Grotesque for headings, dates and times, and Figtree for interface text, both self-hosted under the SIL Open Font License. Times use tabular figures so columns line up.",
    layout: [
      "One visual rule: diagonal hatching means unavailable. Taken times, full days, closed hours and time off all use it, and so does the logo",
      "Marigold is reserved for the time you picked, so the choice stands out on any screen",
      "Client appointments are drawn as ticket stubs: a date stub, a dashed perforation, then the details",
      "Desktop booking puts services and the time picker side by side; phones stack them with large touch targets",
    ],
  },
  tour: [
    {
      title: "Live availability on the home page",
      text: "The panel next to the headline is the real slot picker, reading the live database. Choosing a time carries it straight into the booking page.",
      shot: shot("desktop-landing", "Slotwise home page with the live availability panel; most times on the chosen day are hatched as taken and one is selected."),
    },
    {
      title: "Three-step booking",
      text: "Choose a service, pick a day from a week strip that shows how many times are open, then pick a time. Visitors are asked to create an account at the last step, and the chosen time survives the sign-up.",
      shot: shot("desktop-book", "Booking page: a list of five services with prices, and the time picker with a week strip, open times and one selected time."),
    },
    {
      title: "My appointments",
      text: "Upcoming and past appointments as ticket-style cards, with the client's note, the status and who cancelled. Changes close two hours before the start, as the studio's rules say.",
      shot: shot("desktop-dashboard", "Client dashboard with two upcoming appointment cards that have Reschedule and Cancel buttons, and a history list."),
    },
    {
      title: "Rescheduling that knows where you are",
      text: "The picker ignores the appointment being moved, so its own time and neighbours become available, and marks the current time so it isn't picked by mistake.",
      shot: shot("desktop-reschedule", "Reschedule dialog showing a week strip, open and taken times, and a Move to button for the newly chosen time."),
    },
    {
      title: "In-app notifications",
      text: "Clients are told when a booking is confirmed, moved or cancelled, including changes made by the studio. Admins hear about new bookings and client changes.",
      shot: shot("desktop-notifications", "Notification panel open under the bell icon, listing booking confirmations with an unread marker."),
    },
    {
      title: "Studio overview",
      text: "Today's schedule with one-click outcomes (completed or no-show), what's coming up, and key numbers such as confirmed visits and expected takings for the next seven days.",
      shot: shot("desktop-admin", "Admin overview with six number tiles, today's schedule and an upcoming list."),
    },
    {
      title: "Week calendar",
      text: "Appointments placed by time in service colours, with closed hours, lunch breaks and time off hatched. Opening an appointment shows contact details and lets the studio move or cancel it.",
      shot: shot("desktop-calendar-dialog", "Week calendar with an appointment dialog open, showing the client's name, email, phone, note, status and Reschedule and Cancel buttons."),
    },
    {
      title: "Hours, time off and rules",
      text: "Weekly hours with breaks, time off that is refused if it would clash with bookings, and rules for slot interval, minimum notice, booking horizon and bookings per client.",
      shot: shot("desktop-availability", "Availability page: weekly opening hours with split days, a time-off list and the booking rules form."),
    },
    {
      title: "Built for phones",
      text: "The whole product works from 375 px: a menu sheet replaces the top navigation, the time grid uses three large columns and dialogs fit the screen.",
      shot: shot("mobile-dashboard", "Slotwise client dashboard on a phone with ticket-style appointment cards."),
      phone: true,
    },
  ],
  architecture: {
    intro:
      "A single Next.js application: server components read data directly through a small domain layer, and the browser changes data through JSON API routes. Business rules live in one module, and the slot maths is a pure, unit-tested function.",
    modules: [
      { name: "src/lib/slots.ts", role: "Pure slot engine: opening hours, service length, cleanup buffer, step, minimum notice and booking horizon in the business time zone. Unit-tested, including a daylight-saving change." },
      { name: "src/lib/booking.ts", role: "Business rules: booking, rescheduling, cancelling, status changes, limits and notifications. Every API route goes through it." },
      { name: "src/app/api/*", role: "REST-style route handlers with Zod validation, consistent JSON errors, role checks and a same-origin check on every write." },
      { name: "src/lib/auth.ts", role: "scrypt password hashing, database sessions, brute-force lockout, and role guards for pages and APIs." },
      { name: "src/db/*", role: "Drizzle schema, SQL migrations, demo seed, and driver selection: Neon over HTTPS in production, PGlite (Postgres in WebAssembly) locally and in tests." },
    ],
    dataModel:
      "Nine tables: users, sessions, auth_attempts, business_settings, services, weekly_hours, time_off, appointments and notifications. Appointments store a blocked_until time (end plus cleanup buffer), and an exclusion constraint on tstzrange(starts_at, blocked_until) refuses any two active appointments that overlap, so a race between two requests can only ever produce one booking.",
    security: [
      "Passwords hashed with scrypt; session tokens are random, http-only, SameSite cookies, and only their SHA-256 hash is stored",
      "Five failed sign-ins in 15 minutes lock that email temporarily",
      "Every write checks the request's Origin; every admin route checks the role on the server",
      "Other people's appointments return 404, so their ids can't be probed",
      "All input validated with Zod on the server; post-login redirects accept same-site paths only",
      "Security headers: nosniff, frame denial, referrer and permissions policies",
    ],
    productionPath:
      "For a real business: email confirmations and reminders, staff-level calendars, payments or deposits, calendar sync, audit history, and rate limiting at the edge.",
  },
  continuation: {
    intro: "Automated tests and screenshot reviews found these issues before release. Each was fixed and then covered by a test.",
    found: [
      { title: "Rescheduling showed the client's own day as full", fix: "The day summary now ignores the appointment being moved, and the current time is labelled “Current”." },
      { title: "The admin “Appointments today” tile showed a date", fix: "Two values shared a field name in the stats object; it was renamed and a browser check now expects a number." },
      { title: "Signed-out visitors to private pages got a 200 page that redirected later", fix: "A proxy now sends a real 307 to sign-in, and role redirects happen before any page is streamed." },
      { title: "The first migration failed to run", fix: "A comment contained the statement separator; the comment was reworded." },
      { title: "Text contrast and accessible names failed axe on some screens", fix: "Two colour tokens were darkened, and the bell, day buttons and calendar events now expose names that match what's on screen." },
      { title: "Today's schedule cards had a fully coloured border", fix: "The colour is now a single accent bar on the left." },
    ],
    ownQa: [
      "The concurrency test fires 12 simultaneous bookings at one slot: exactly one 201, eleven 409s",
      "A test that booked back-to-back times hit the cleanup-buffer rule, which confirmed the rule works; the test now uses non-overlapping times",
      "Booking flows were checked by hand in a desktop browser and an emulated phone",
    ],
  },
  technologies: [
    { area: "Framework", used: "Next.js 16 App Router (server components, route handlers, proxy), React 19, TypeScript" },
    { area: "Styling", used: "Tailwind CSS 4 with design tokens, self-hosted fonts, lucide icons, native <dialog>" },
    { area: "Database", used: "PostgreSQL on Neon (serverless HTTP driver), PGlite locally, Drizzle ORM, SQL migrations" },
    { area: "Validation and auth", used: "Zod, Node crypto (scrypt, SHA-256), database sessions" },
    { area: "Testing", used: "Vitest (unit and API integration), Playwright (Chromium), axe-core" },
    { area: "Hosting", used: "Vercel (app and daily reset cron), Neon free tier" },
  ],
  testing: {
    date: "Results from runs on 4 December 2026 against a production build with a fresh local Postgres (PGlite) database.",
    rows: [
      { check: "Unit tests: slot engine and time-zone helpers (Vitest)", result: "11 / 11 passed" },
      { check: "API integration tests against the running app (Vitest)", result: "17 / 17 passed" },
      { check: "End-to-end checks (Playwright, Chromium): client and admin journeys, page basics", result: "104 / 104 passed" },
      { check: "12 simultaneous booking requests for one slot", result: "1 accepted, 11 refused with 409" },
      { check: "axe-core accessibility scans on 16 pages and dialogs", result: "0 violations" },
      { check: "Horizontal overflow at 375, 768, 1024 and 1440 px", result: "None" },
      { check: "Role checks: client calling admin APIs, cross-site write, someone else's booking", result: "403, 403 and 404 as expected" },
      { check: "Console errors during the full browser run", result: "None (apart from the deliberate 404 and validation tests)" },
      { check: "Google PageSpeed Insights, live home page, mobile and desktop (4 Dec 2026, 04:21 MYT, lab data)", result: "100 / 100 / 100 / 100 on both" },
    ],
    live: [
      "Home page loads live availability from the Neon database",
      "Demo client: booked, rescheduled (current time marked) and cancelled an appointment; all three notifications appeared",
      "Booking an already-taken time through the API returned 409 “slot_taken”",
      "Client calling an admin API got 403; signed-out API calls got 401; signed-out /admin redirected to sign-in",
      "Demo admin: all six admin pages load with one H1 and no horizontal overflow, and the client's cancellation appears in admin notifications",
      "Security headers, robots.txt and sitemap.xml present; the reset endpoint refuses requests without its secret",
    ],
    notTested: [
      "Safari and Firefox (tested in Chromium only)",
      "Screen readers with a real user (automated checks are not full WCAG conformance)",
      "Load beyond the 12-request concurrency test",
      "PageSpeed field data: the demo has no real-user traffic, so Google shows “No Data”",
    ],
  },
  limitations: [
    "One business and one calendar; no separate staff calendars yet.",
    "Notifications are in-app only: no email or SMS.",
    "No payments; prices are paid at the studio.",
    "Demo data, including accounts created by visitors, is reset every day.",
    "On the free tier the database sleeps when idle, so the first request after a quiet period can take several seconds.",
  ],
};
