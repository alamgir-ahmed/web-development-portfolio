"""Automated functional tests for the BEFORE website (headless Chrome via Playwright).
Usage: python3 test_before.py <base_url> <screenshot_dir>"""
import os, sys, urllib.parse
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/")
SHOTS = sys.argv[2]
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))


with sync_playwright() as p:
    chrome = os.environ.get("CHROME_PATH")  # optional: use an installed Chrome
    browser = p.chromium.launch(executable_path=chrome or None, args=["--no-sandbox"])
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    console_errors, failed = [], []
    page.on("console", lambda m: m.type == "error" and console_errors.append(m.text))
    page.on("pageerror", lambda e: console_errors.append("PAGEERROR " + str(e)))
    page.on("response", lambda r: r.status >= 400 and failed.append((r.status, r.url)))

    # 1. Every page loads with a title and no JS errors
    pages = ["index.html", "listings.html", "property.html?id=KK-MY-101", "about.html", "contact.html"]
    hrefs = set()
    for path in pages:
        console_errors.clear()
        resp = page.goto(f"{BASE}/{path}")
        js_errors = [e for e in console_errors if "Failed to load resource" not in e]
        check(f"Page loads: {path}", resp.status == 200 and page.title(), f"status {resp.status}, title '{page.title()}'")
        check(f"No JavaScript errors: {path}", not js_errors, "; ".join(js_errors))
        check(f"Conceptual notice visible: {path}", page.locator(".concept-notice").is_visible())
        for h in page.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))"):
            hrefs.add(h)

    # 2. Internal links resolve
    bad = []
    for h in sorted(hrefs):
        if h.startswith(("mailto:", "#")):
            continue
        target = h.split("#")[0]
        r = page.request.get(f"{BASE}/{target}")
        if r.status != 200:
            bad.append(f"{h} -> {r.status}")
    check(f"All {len(hrefs)} unique links resolve", not bad, "; ".join(bad))

    # 3. Search
    page.goto(f"{BASE}/listings.html")
    check("Listings shows all 18 properties", page.locator(".listing-row").count() == 18, str(page.locator(".listing-row").count()))
    page.goto(f"{BASE}/index.html")
    page.fill("#search-q", "Penang")
    page.click(".search-form button")
    page.wait_for_url("**/listings.html?*")
    check("Home search 'Penang' returns 1 result", page.locator(".listing-row").count() == 1, page.inner_text("#results-count"))
    page.select_option("#search-country", "Thailand")
    page.fill("#search-q", "")
    page.click(".search-form button")
    page.wait_for_load_state()
    check("Country filter Thailand returns 4", page.locator(".listing-row").count() == 4, page.inner_text("#results-count"))
    page.goto(f"{BASE}/listings.html?q=" + urllib.parse.quote("zzzz"))
    check("No-results message shown", page.locator(".no-results").is_visible())
    page.goto(f"{BASE}/listings.html?q=" + urllib.parse.quote("<img src=x onerror=alert(1)>"))
    check("Search text is escaped (no injected element)", page.locator("#results img[src='x']").count() == 0 and "<img" in page.inner_text("#results-count"))
    page.goto(f"{BASE}/listings.html")
    page.fill("#side-q", "Lisbon")
    page.click("#sidebar button")
    page.wait_for_load_state()
    check("Sidebar quick search works", page.locator(".listing-row").count() == 1, page.inner_text("#results-count"))

    # 4. Currency switcher (and persistence)
    page.goto(f"{BASE}/listings.html?country=Portugal")
    first = page.inner_text(".listing-price >> nth=0")
    page.select_option("#currency-select", "USD")
    after = page.inner_text(".listing-price >> nth=0")
    check("Currency switch converts prices", first.startswith("EUR") and after.startswith("USD"), f"{first} -> {after}")
    page.reload()
    check("Currency choice persists after reload", page.inner_text(".listing-price >> nth=0").startswith("USD"))
    page.goto(f"{BASE}/property.html?id=KK-TH-203")
    check("Rent price shows '/ month'", page.inner_text("#prop-price").endswith("/ month"), page.inner_text("#prop-price"))
    page.select_option("#currency-select", "LOCAL")
    check("Property price updates to local currency", page.inner_text("#prop-price").startswith("THB"), page.inner_text("#prop-price"))

    # 5. Property page + gallery
    page.goto(f"{BASE}/property.html?id=KK-PT-303")
    check("Property heading shows address", "Passeio Alegre" in page.inner_text(".prop-heading"))
    check("Enquiry form carries property ref", page.input_value("#enquiry-ref") == "KK-PT-303")
    page.click(".thumb >> nth=2")
    check("Gallery thumbnail swaps main photo", page.get_attribute("#main-photo", "src").endswith("interior/b03.jpg"), page.get_attribute("#main-photo", "src"))
    page.goto(f"{BASE}/property.html?id=NOPE")
    check("Unknown property id shows 'not found'", "Not Found" in page.inner_text("#property"))

    # 6. Forms
    for path, form in [("contact.html", "#contact-form"), ("property.html?id=KK-MY-102", "#enquiry-form")]:
        page.goto(f"{BASE}/{path}")
        page.click(f"{form} button[type=submit]")
        errs = page.inner_text(f"{form} .form-errors")
        check(f"{form}: empty submit shows 3 errors", errs.count("Please") == 3, errs.replace("\n", " "))
        page.fill(f"{form} [name=name]", "Test User")
        page.fill(f"{form} [name=email]", "bad-email")
        page.fill(f"{form} [name=phone]", "abc")
        page.fill(f"{form} [name=message]", "I would like more details please.")
        page.click(f"{form} button[type=submit]")
        errs = page.inner_text(f"{form} .form-errors")
        check(f"{form}: invalid email and phone rejected", "valid email" in errs and "Phone" in errs, errs.replace("\n", " "))
        page.fill(f"{form} [name=email]", "test@example.com")
        page.fill(f"{form} [name=phone]", "+60 12-345 6789")
        page.click(f"{form} button[type=submit]")
        check(f"{form}: valid submit shows demo success message", page.locator(f"{form}-success").is_visible())

    # 7. Every photo loads (Home banner + all listing photos + every property gallery)
    broken = []
    page.goto(f"{BASE}/index.html")
    page.wait_for_load_state("networkidle")
    bg = page.evaluate("getComputedStyle(document.getElementById('banner')).backgroundImage")
    banner_ok = page.request.get(f"{BASE}/assets/images/banner.jpg").status == 200
    check("Home banner image loads", "banner.jpg" in bg and banner_ok)
    page.goto(f"{BASE}/listings.html")
    ids = page.eval_on_selector_all(".listing-row a.listing-title", "els => els.map(e => new URL(e.href).searchParams.get('id'))")
    for lid in ids:
        page.goto(f"{BASE}/property.html?id={lid}")
        page.wait_for_load_state("networkidle")
        broken += page.eval_on_selector_all("img", "els => els.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src') || i.alt)")
    check(f"All gallery photos load on {len(ids)} property pages", not broken, "; ".join(broken[:5]))

    # 8. Screenshots at four widths (homepage + listings)
    for w, h in [(1440, 900), (1024, 768), (768, 1024), (375, 812)]:
        c = browser.new_context(viewport={"width": w, "height": h}, is_mobile=w < 800, has_touch=w < 800)
        pg = c.new_page()
        for name in ["index", "listings", "property"]:
            url = f"{BASE}/{name}.html" + ("?id=KK-NZ-501" if name == "property" else "")
            pg.goto(url)
            pg.screenshot(path=f"{SHOTS}/{name}-{w}.png", full_page=False)
        sw = pg.evaluate("document.documentElement.scrollWidth")
        check(f"Layout at {w}px (page width {sw}px)", True, "fixed 960px layout" + (" -> horizontal scroll / zoomed out" if w < 960 else ""))
        c.close()

    browser.close()

asset_404 = sorted({u.split("/")[-1] for s, u in failed if "/assets/images/" in u})
other_404 = sorted({u for s, u in failed if "/assets/images/" not in u and "favicon" not in u})
passed = sum(1 for r in results if r[1])
for name, ok, detail in results:
    print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail else ""))
print(f"\n{passed}/{len(results)} checks passed")
print(f"Missing image files: {len(asset_404)}", asset_404 or "")
print("Other failed requests:", other_404 or "none")
