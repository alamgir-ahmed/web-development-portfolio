# Kestrel & Key Global Homes — BEFORE Website (Conceptual Baseline)

> **Conceptual portfolio project.** This is a fictional, intentionally outdated website created by Alamgir Ahmed for a website redesign case study. Kestrel & Key Global Homes is not a real company, this is not a real client's previous website, and all listings, agents and prices are fictional.

## Purpose
This site shows the "before" state of the redesign. It deliberately has common usability and design problems while staying fully working and secure.

| Intentional design problem | Where to see it |
|---|---|
| Fixed 960px layout with no mobile viewport; phones show a zoomed-out page with horizontal scrolling | Any page on a phone |
| Small, mixed fonts (Verdana 10–11px with Georgia headings) | All pages |
| Glossy gradients, a busy patterned background and clashing orange/blue colours | Header, navigation, buttons |
| Cluttered sidebar repeated on every page | Left column |
| Scrolling news ticker | Below the navigation |
| Location-only search (no price, bedroom or type filters) | Home and Properties |
| Raw street addresses as listing titles | Listing rows and property headings |
| One long, unstructured description paragraph | Property page |
| Currency setting hidden in the footer | Footer |
| Error messages grouped in one red box, away from the fields they refer to | Forms |

## Features That Work
- Search by location text and country (Home, Properties, sidebar quick search)
- Country shortcuts in the navigation and sidebar
- Property detail pages (`property.html?id=...`) with a working thumbnail gallery
- Currency display switcher (local, USD, MYR, THB, EUR, MXN, NZD), remembered between visits with `localStorage`. Rates are fixed demo values, not live rates.
- Contact and property enquiry forms with validation. **Demo only:** nothing is sent or stored.
- A "not found" message for unknown property IDs
- A fallback style for missing photos

## Tech Stack
Plain HTML, CSS and vanilla JavaScript. There are no dependencies and no build step is needed to deploy.

```
before/
├── index.html          Home
├── listings.html       Properties / search results
├── property.html       Property detail (reads ?id=)
├── about.html          About
├── contact.html        Contact form
├── css/style.css       Intentionally dated styles
├── js/listings.js      Fictional listing data and demo exchange rates
├── js/app.js           Search, gallery, currency and form logic
└── assets/images/      Property photos (see below)
```

The HTML pages are generated from one shared template by `../tools/build_before.py` so the header, sidebar and footer stay consistent. To change shared parts, edit the script and run:

```bash
python3 ../tools/build_before.py .
```

## Run Locally
```bash
cd projects/01-real-estate/before
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to Vercel
1. In Vercel, select **Add New… → Project** and import `alamgir-ahmed/web-development-portfolio`.
2. Set **Root Directory** to `projects/01-real-estate/before`.
3. Set **Framework Preset** to **Other**.
4. Leave **Build Command** and **Output Directory** empty.
5. Select **Deploy**.

## Photos
- 37 photos from Unsplash, used under the [Unsplash License](https://unsplash.com/license). Each one is credited in [`CREDITS.md`](CREDITS.md).
- They are illustrative stock photos, not pictures of the fictional properties.
- Files are in `assets/images/`:
  - `banner.jpg`
  - `exterior/` (one per listing)
  - `interior/` (shared room photos)
- Each listing's `photos` array in `js/listings.js` sets which three files it shows.
- `../tools/fetch_photos.py` downloads the photos again at web size (960×720, banner 1400×360) and regenerates `CREDITS.md`.
- If a photo is ever missing, the site shows an "Image not available" box instead of a broken image.

## Testing
The automated checks in `../tests/test_before.py` use Python, Playwright and Chrome. They need the site running locally (see **Run Locally**). The checks cover:
- page loads and JavaScript errors
- links
- search
- the currency switcher
- the gallery
- form validation
- photos
- layout at 1440, 1024, 768 and 375px

```bash
pip install playwright && playwright install chromium   # one-time setup
mkdir -p screenshots
python3 ../tests/test_before.py http://localhost:8000 ./screenshots
```

Set `CHROME_PATH` to use an installed Chrome instead of Playwright's Chromium.

**Latest result (2 December 2026):** 42/42 checks passed, with no JavaScript errors, broken links or missing images.
