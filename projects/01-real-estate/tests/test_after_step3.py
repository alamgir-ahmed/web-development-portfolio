"""Step 4.3 browser tests: Properties page search, filters, chips, URL sharing, sorting,
pagination, layout toggle, currency/unit preferences, saving, mobile dialog and responsiveness.
Usage: python3 test_after_step3.py <base_url> <screenshot_dir> <expected.json>
(expected.json comes from: node tests/expected_after_results.ts)"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/")
SHOTS = sys.argv[2]
EXPECTED = json.load(open(sys.argv[3]))
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))


def headlines(page):
    return page.locator("article h2").all_inner_texts()


def wait_results(page):
    page.locator("[aria-live=polite]").wait_for(state="visible")
    page.wait_for_load_state("load")


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox"])
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    errors, not_found = [], set()
    # Pages planned for Steps 4.4-4.5; Next.js prefetches links to them, which return 404 until they exist.
    PLANNED = re.compile(r"/(properties/[a-z0-9-]+|destinations(/[a-z-]+)?|guide|about|contact|saved)$")
    page.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errors.append(m.text))
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: r.status >= 400 and not_found.add(r.url.split("?")[0].replace(BASE, "")))

    # --- Initial load ---
    raw = page.request.get(BASE + "/properties").text()
    check("Server HTML already contains listings (SEO)", EXPECTED[""][0] in raw and raw.count("<article") >= 9)
    resp = page.goto(BASE + "/properties")
    wait_results(page)
    check("Properties page loads (200)", resp.status == 200)
    check("Exactly one H1", page.locator("h1").count() == 1)
    check("Shows '18 homes found'", page.inner_text("[aria-live=polite]") == "18 homes found")
    check("Page 1 shows 9 cards, newest first", headlines(page) == EXPECTED[""][:9])
    check("Every card image has alt text", page.eval_on_selector_all("article img", "els => els.every(i => i.alt.length > 10)"))
    check("Card facts have text labels (beds/baths/size)", "beds" in page.inner_text("article >> nth=0") and "sq ft" in page.inner_text("article >> nth=0"))

    # --- Filters update results and the URL ---
    page.click("aside label:has-text('Rent')")
    page.wait_for_url(re.compile(r"status=rent"))
    check("Rent filter: URL updated", "status=rent" in page.url, page.url)
    check("Rent filter: 5 homes", headlines(page) == EXPECTED["status=rent"])
    check("Rent filter: chip shown", page.locator("button[aria-label='Remove filter: For rent']").count() == 1)
    page.click("button[aria-label='Remove filter: For rent']")
    page.wait_for_url(re.compile(r"/properties$"))
    check("Removing chip clears the filter", page.inner_text("[aria-live=polite]") == "18 homes found")

    page.select_option("#desktop-country", "thailand")
    page.wait_for_url(re.compile(r"country=thailand"))
    check("Country filter: 4 homes in Thailand", headlines(page) == EXPECTED["country=thailand"])
    page.click("aside label:has-text('Villa')")
    page.wait_for_url(re.compile(r"type=Villa"))
    check("Country + type combine (2 Thai villas)", page.locator("article").count() == 2, page.inner_text("[aria-live=polite]"))
    page.click("aside button:has-text('Clear all')")
    page.wait_for_url(re.compile(r"/properties$"))
    check("Clear all resets every filter", page.locator("article").count() == 9 and page.locator("[aria-label^='Remove filter']").count() == 0)

    page.fill("#desktop-pmin", "500000")
    page.press("#desktop-pmin", "Enter")
    page.wait_for_url(re.compile(r"pmin=500000"))
    check("Min price (USD) applies on Enter: 7 homes", sorted(headlines(page)) == sorted(EXPECTED["pmin=500000"]), page.inner_text("[aria-live=polite]"))
    check("Price chip shows the amount", page.locator("button[aria-label='Remove filter: From US$500,000']").count() == 1)

    page.fill("#desktop-q", "romantica")
    page.press("#desktop-q", "Enter")
    page.wait_for_url(re.compile(r"q=romantica"))
    check("Keyword + price with no match shows empty state", "No homes match" in page.inner_text("main"))
    page.click("main button:has-text('Clear all filters')")
    page.wait_for_url(re.compile(r"/properties$"))
    check("Empty-state 'Clear all filters' works", page.locator("article").count() == 9)

    # --- Sorting, pagination and layout ---
    page.select_option("#sort", "price-asc")
    page.wait_for_url(re.compile(r"sort=price-asc"))
    page.click("aside label:has-text('Buy')")
    page.wait_for_url(re.compile(r"status=sale"))
    check("Sort price low-high (homes for sale)", headlines(page) == EXPECTED["status=sale&sort=price-asc"][:9])
    page.click("nav[aria-label=Pagination] button:has-text('Next')")
    page.wait_for_url(re.compile(r"page=2"))
    check("Pagination: page 2 shows the rest", headlines(page) == EXPECTED["status=sale&sort=price-asc"][9:])
    check("Pagination: Next disabled on last page", page.is_disabled("nav[aria-label=Pagination] button:has-text('Next')"))
    check("Pagination: current page marked", page.get_attribute("button[aria-current=page]", "aria-label") == "Page 2")
    page.click("button[aria-label='List view']")
    page.wait_for_url(re.compile(r"view=list"))
    check("List view: URL updated and button pressed", page.get_attribute("button[aria-label='List view']", "aria-pressed") == "true")
    box = page.locator("article >> nth=0").bounding_box()
    check("List view: cards are wide rows", box["width"] > 700, f"width {box['width']:.0f}px")
    page.go_back()
    page.wait_for_url(re.compile(r"^(?!.*view=list)"))
    check("Browser Back restores the previous results", "view=list" not in page.url, page.url)

    # --- Shared links and invalid input ---
    page.goto(BASE + "/properties?country=portugal&sort=price-desc")
    wait_results(page)
    check("Shared link opens with filters applied", headlines(page) == EXPECTED["country=portugal&sort=price-desc"])
    check("Shared link: form shows the applied filter", page.input_value("#desktop-country") == "portugal")
    page.goto(BASE + "/properties?beds=4&sort=size-desc")
    wait_results(page)
    check("Shared link: 4+ beds largest first", headlines(page) == EXPECTED["beds=4&sort=size-desc"])
    page.goto(BASE + "/properties?status=nonsense&country=mars&beds=abc&page=99")
    wait_results(page)
    check("Invalid URL values are ignored safely", page.inner_text("[aria-live=polite]") == "18 homes found")

    # --- Currency and unit preferences ---
    page.goto(BASE + "/properties?country=portugal")
    wait_results(page)
    first = page.locator("article >> nth=0")
    check("Local currency by default (EUR for Portugal)", first.locator("p.font-display").inner_text().startswith("€"))
    page.select_option("#header-currency", "USD")
    check("Switching to USD converts prices (marked ≈)", first.locator("p.font-display").inner_text().startswith("≈ US$"))
    check("Converted price shows the original", "Listed at €" in first.inner_text())
    check("Rate note appears when converted", "indicative demo rates" in page.inner_text("main"))
    page.select_option("#header-unit", "m2")
    check("Switching to m² converts sizes", "m²" in first.inner_text() and "sq ft" not in first.inner_text())
    page.reload()
    wait_results(page)
    check("Currency and unit are remembered after reload",
          page.locator("article >> nth=0").locator("p.font-display").inner_text().startswith("≈ US$") and "m²" in page.inner_text("article >> nth=0"))
    check("Price filter label follows the chosen currency", "Price (USD)" in page.inner_text("aside"))
    page.select_option("#header-currency", "EUR")
    page.fill("#desktop-pmax", "800000")
    page.press("#desktop-pmax", "Enter")
    page.wait_for_url(re.compile(r"pmax="))
    usd_val = int(re.search(r"pmax=(\d+)", page.url).group(1))
    check("EUR price filter is stored as USD in the URL", abs(usd_val - 869565) < 2, str(usd_val))
    check("EUR max price filter applied (≤ €800,000: Cascais sale + Funchal rental)", page.locator("article").count() == 2, page.inner_text("[aria-live=polite]"))
    page.select_option("#header-currency", "LOCAL")
    page.select_option("#header-unit", "sqft")

    # --- Saving ---
    page.goto(BASE + "/properties")
    wait_results(page)
    save = page.locator("article >> nth=0").locator("button[aria-pressed]")
    check("Save button has an accessible name", save.get_attribute("aria-label").startswith("Save "))
    save.click()
    check("Save toggles on (aria-pressed=true)", save.get_attribute("aria-pressed") == "true")
    check("Header shows 1 saved home", "1" in page.inner_text("header a[href='/saved']"))
    page.reload()
    wait_results(page)
    save = page.locator("article >> nth=0").locator("button[aria-pressed]")
    check("Saved state is remembered after reload", save.get_attribute("aria-pressed") == "true")
    save.click()
    check("Save toggles off again", save.get_attribute("aria-pressed") == "false" and page.locator("header a[href='/saved'] .rounded-full").count() == 0)

    check("No console or JavaScript errors (desktop)", not errors, "; ".join(errors[:3]))
    unexpected = sorted(u for u in not_found if not PLANNED.search(u))
    check(f"Only planned-but-not-built pages return 404 ({len(not_found)} prefetched)", not unexpected, ", ".join(unexpected))

    # --- Mobile filter dialog ---
    m = browser.new_page(viewport={"width": 375, "height": 812}, is_mobile=True, has_touch=True)
    m_errors = []
    m.on("pageerror", lambda e: m_errors.append(str(e)))
    m.goto(BASE + "/properties")
    wait_results(m)
    check("Mobile: sidebar hidden, Filters button visible", not m.locator("aside").is_visible() and m.locator("button:has-text('Filters')").is_visible())
    m.click("button:has-text('Filters')")
    check("Mobile: filter dialog opens as a modal", m.evaluate("document.querySelector('dialog').open"))
    check("Mobile: focus moves into the dialog", m.evaluate("document.querySelector('dialog').contains(document.activeElement)"))
    m.click("dialog label:has-text('Rent')")
    m.wait_for_url(re.compile(r"status=rent"))
    check("Mobile: dialog button shows live count", m.locator("dialog button:has-text('Show 5 homes')").is_visible())
    m.click("dialog button:has-text('Show 5 homes')")
    check("Mobile: 'Show N homes' closes dialog", not m.evaluate("document.querySelector('dialog').open") and m.locator("article").count() == 5)
    m.click("button:has-text('Filters')")
    m.keyboard.press("Escape")
    check("Mobile: Escape closes the dialog", not m.evaluate("document.querySelector('dialog').open"))
    check("Mobile: no JavaScript errors", not m_errors, "; ".join(m_errors[:3]))

    # --- Responsive layout and screenshots ---
    for w, h in [(1440, 900), (1024, 768), (768, 1024), (375, 812)]:
        pg = browser.new_page(viewport={"width": w, "height": h}, is_mobile=w < 800, has_touch=w < 800)
        pg.goto(BASE + "/properties")
        wait_results(pg)
        pg.evaluate("document.fonts.ready.then(() => true)")
        pg.wait_for_function("() => [...document.querySelectorAll('article img')].slice(0, 3).every(i => i.complete && i.naturalWidth > 0)")
        overflow = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(f"No horizontal scroll at {w}px", overflow <= 0, f"overflow {overflow}px")
        pg.screenshot(path=f"{SHOTS}/properties-{w}.png", full_page=False)
        pg.close()

    browser.close()

for name, ok, detail in results:
    print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail and not ok else ""))
print(f"\n{sum(r[1] for r in results)}/{len(results)} checks passed")
