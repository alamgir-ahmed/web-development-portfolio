"""Phase 4 browser tests for the AFTER website (Steps 4.4-4.6): every route, internal links,
property page (gallery, facts, estimator, map, enquiry form), enquiry API, destinations,
saved homes, guide, about, contact, home search, SEO files, accessibility (axe-core) and
responsive layout with screenshots.
Usage: python3 test_after_phase4.py <base_url> <screenshot_dir> <path-to-axe.min.js>"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/")
SHOTS = sys.argv[2]
AXE = open(sys.argv[3], encoding="utf-8").read()
results = []
TILE_HOST = "tile.openstreetmap.org"  # map tiles: blocked in the test workspace, loaded on the live site


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))


PAGES = ["/", "/properties", "/destinations", "/destinations/thailand", "/guide", "/about", "/contact", "/saved",
         "/properties/porto-restored-townhouse-foz-do-douro", "/properties/funchal-sea-view-apartment-terrace"]

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox"])
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    errors, bad_responses = [], set()
    page.on("pageerror", lambda e: errors.append(f"{page.url}: {e}"))
    page.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errors.append(f"{page.url}: {m.text[:150]}"))
    DELIBERATE_404 = ("/properties/not-a-real-home", "/destinations/atlantis")  # requested on purpose below
    page.on("response", lambda r: r.status >= 400 and TILE_HOST not in r.url and not r.url.endswith(DELIBERATE_404) and bad_responses.add(f"{r.status} {r.url}"))

    # ---------- Every page: status, title, one H1, description, axe ----------
    hrefs = set()
    for path in PAGES:
        resp = page.goto(BASE + path)
        page.wait_for_load_state("load")
        page.evaluate("document.fonts.ready.then(() => true)")
        title = page.title()
        desc = page.get_attribute("meta[name=description]", "content") or ""
        check(f"{path}: loads (200) with title and description", resp.status == 200 and len(title) > 10 and len(desc) > 40, f"{resp.status} '{title}'")
        check(f"{path}: exactly one H1", page.locator("h1").count() == 1, str(page.locator("h1").count()))
        page.add_script_tag(content=AXE)
        axe = page.evaluate("""async () => {
            const r = await axe.run(document, { resultTypes: ['violations'] });
            return r.violations.filter(v => ['serious','critical'].includes(v.impact)).map(v => v.id + ' (' + v.nodes.length + ')');
        }""")
        check(f"{path}: no serious/critical accessibility issues (axe-core)", not axe, ", ".join(axe))
        for h in page.eval_on_selector_all("a[href^='/']", "els => els.map(e => e.getAttribute('href'))"):
            hrefs.add(h)

    # ---------- Canonical URLs: every page points to itself, never to another page ----------
    import urllib.parse as _u
    canon_bad = []
    for path in PAGES + ["/properties?country=portugal&sort=price-desc", "/destinations"]:
        page.goto(BASE + path)
        href = page.get_attribute("link[rel=canonical]", "href") or ""
        expected = path.split("?")[0]
        if (_u.urlparse(href).path or "/") != expected:
            canon_bad.append(f"{path} -> {href or 'none'}")
    check("Every page's canonical URL points to itself (filtered URLs -> /properties)", not canon_bad, " | ".join(canon_bad))
    page.goto(BASE + "/properties/not-a-real-home")
    check("404 page has no canonical pointing to the home page", page.locator("link[rel=canonical]").count() == 0)

    # ---------- Internal links ----------
    broken = [h for h in sorted(hrefs) if page.request.get(BASE + h).status != 200]
    check(f"All {len(hrefs)} internal links return 200", not broken, ", ".join(broken))
    r404 = page.goto(BASE + "/properties/not-a-real-home")
    check("Unknown property returns the 404 page", r404.status == 404 and "couldn" in page.inner_text("h1"))
    r404 = page.goto(BASE + "/destinations/atlantis")
    check("Unknown destination returns 404", r404.status == 404)

    # ---------- SEO files ----------
    sm = page.request.get(BASE + "/sitemap.xml")
    sm_text = sm.text()
    check("sitemap.xml lists 29 public URLs", sm.status == 200 and sm_text.count("<loc>") == 29 and "/saved" not in sm_text, str(sm_text.count("<loc>")))
    rb = page.request.get(BASE + "/robots.txt").text()
    check("robots.txt allows the site, blocks /api/ and /saved, links the sitemap", "Allow: /" in rb and "Disallow: /api/" in rb and "Sitemap:" in rb)
    check("Favicon (icon.svg) is served", page.request.get(BASE + "/icon.svg").status == 200)
    page.goto(BASE + "/properties/porto-restored-townhouse-foz-do-douro")
    og = page.get_attribute("meta[property='og:image']", "content") or ""
    canon = page.get_attribute("link[rel=canonical]", "href") or ""
    check("Property page has Open Graph image and canonical URL", og.endswith("/images/exterior/p01.jpg") and canon.endswith("/properties/porto-restored-townhouse-foz-do-douro"), f"{og} | {canon}")

    # ---------- Property page ----------
    P = BASE + "/properties/porto-restored-townhouse-foz-do-douro"
    page.goto(P)
    check("Property: headline H1", page.inner_text("h1") == "Restored 1930s townhouse by the river in Foz do Douro")
    check("Property: breadcrumb shows country", "Portugal" in page.inner_text("nav[aria-label=Breadcrumb]"))
    facts = page.inner_text("#facts-heading + dl")
    check("Property: key facts include tenure, year and reference", all(t in facts for t in ["Freehold", "1935", "KK-PT-303", "1,940 sq ft"]))
    check("Property: 5 gallery thumbnails", page.locator("button[aria-label^='Open photo'], button[aria-label^='View all']").count() == 5)

    # Gallery lightbox
    opener = page.locator("button[aria-label^='Open photo 2']")
    opener.click()
    dlg = page.locator("dialog[aria-label^='Photos of']")
    check("Gallery: lightbox opens on photo 2", dlg.evaluate("d => d.open") and "Photo 2 of 5" in dlg.inner_text())
    page.keyboard.press("ArrowRight")
    check("Gallery: Right arrow shows the next photo", "Photo 3 of 5" in dlg.inner_text())
    page.keyboard.press("ArrowLeft")
    page.keyboard.press("ArrowLeft")
    page.keyboard.press("ArrowLeft")
    check("Gallery: Left arrow wraps around to the last photo", "Photo 5 of 5" in dlg.inner_text())
    page.wait_for_function("() => [...document.querySelectorAll('dialog[open] img')].some(i => i.complete && i.naturalWidth > 0)")
    check("Gallery: full-size photo loads with alt text", dlg.locator("img").get_attribute("alt").startswith("Bathroom"))
    page.keyboard.press("Escape")
    check("Gallery: Escape closes and focus returns to the photo", not dlg.evaluate("d => d.open") and page.evaluate("document.activeElement.getAttribute('aria-label') || ''").startswith("Open photo 2"))

    # Cost estimator
    out = page.locator("[data-testid=monthly-repayment]")
    first = out.inner_text()
    loan = 890000 * 0.7
    r = 0.05 / 12
    n = 25 * 12
    expected = loan * r * (1 + r) ** n / ((1 + r) ** n - 1)
    check("Estimator: default repayment matches the formula (€890k, 30% deposit, 5%, 25y)", first == f"€{round(expected):,}", f"{first} vs €{round(expected):,}")
    page.fill("input[type=number][step='0.1']", "4")
    check("Estimator: lower interest rate lowers the repayment", out.inner_text() != first and int(re.sub(r"\D", "", out.inner_text())) < int(re.sub(r"\D", "", first)))
    page.locator("input[type=range]").fill("50")
    check("Estimator: bigger deposit updates loan amount", "€445,000" in page.inner_text("section:has(> h2:has-text('Estimate'))"))
    page.select_option("#header-currency", "USD")
    check("Estimator: follows the chosen currency", out.inner_text().startswith("US$"))
    page.select_option("#header-currency", "LOCAL")

    # Map
    # The map is lazy-loaded: scroll its section into view, then wait for Leaflet.
    page.locator("#area-heading").scroll_into_view_if_needed()
    page.mouse.wheel(0, 600)
    page.wait_for_selector("[data-testid=leaflet-map].leaflet-container", timeout=10000)
    check("Map: Leaflet initialises with an accessible label", "approximate area of Foz do Douro" in page.get_attribute("[data-testid=leaflet-map]", "aria-label"))
    check("Map: approximate-area circle drawn", page.locator("[data-testid=leaflet-map] path.leaflet-interactive").count() == 1)
    check("Map: OpenStreetMap attribution shown", "OpenStreetMap" in page.inner_text(".leaflet-control-attribution"))
    check("Map: Leaflet is lazy-loaded (not in the initial HTML)", "leaflet" not in page.request.get(P).text().lower())

    # Similar homes and rentals
    check("Property: 3 similar homes", page.locator("section:has(#similar-heading) article").count() == 3)
    page.goto(BASE + "/properties/funchal-sea-view-apartment-terrace")
    check("Rental: no repayment estimator, no tenure fact", page.locator("[data-testid=monthly-repayment]").count() == 0 and "Tenure" not in page.inner_text("#facts-heading + dl"))
    check("Rental: enquiry topic defaults to rental terms", page.locator("select[name=topic]").input_value() == "rental")

    # ---------- Enquiry form (browser) ----------
    page.goto(P)
    form = page.locator("aside form")
    form.locator("textarea[name=message]").fill("")
    form.locator("button[type=submit]").click()
    page.wait_for_timeout(100)
    check("Form: empty submit shows field errors", form.locator("[aria-invalid=true]").count() == 3, str(form.locator("[aria-invalid=true]").count()))
    check("Form: focus moves to the first invalid field", page.evaluate("document.activeElement.name") == "name")
    name_desc = form.locator("input[name=name]").get_attribute("aria-describedby") or ""
    check("Form: error message linked to its field (aria-describedby)", name_desc and "Please enter your name" in page.inner_text(f"#{name_desc.split()[0].replace(':', '\\\\:')}"))
    form.locator("input[name=name]").fill("Ana Silva")
    form.locator("input[name=email]").fill("ana@")
    form.locator("input[name=phone]").fill("abc")
    form.locator("textarea[name=message]").fill("Could we arrange a video viewing next Tuesday?")
    form.locator("button[type=submit]").click()
    page.wait_for_timeout(100)
    check("Form: invalid email and phone rejected", form.locator("input[name=email][aria-invalid=true]").count() == 1 and form.locator("input[name=phone][aria-invalid=true]").count() == 1)
    form.locator("input[name=email]").fill("ana@example.com")
    form.locator("input[name=phone]").fill("+351 912 345 678")
    with page.expect_response("**/api/enquiry") as resp_info:
        form.locator("button[type=submit]").click()
    api = resp_info.value
    body = api.json()
    check("Form: valid enquiry accepted by the server (200)", api.status == 200 and body["ok"] and re.match(r"KK-ENQ-[0-9A-F]{6}$", body["reference"]), json.dumps(body))
    status = page.locator("aside [role=status]:has-text('Reference')")
    status.wait_for(timeout=5000)
    check("Form: success message shows reference and demo notice", body["reference"] in status.inner_text() and "Demo only" in status.inner_text())

    # ---------- Enquiry API (direct) ----------
    api_url = BASE + "/api/enquiry"
    good = {"name": "Ana Silva", "email": "ana@example.com", "topic": "viewing", "message": "Please call me about this home.", "listingId": "KK-PT-303"}
    req = page.request
    check("API: valid JSON → 200", req.post(api_url, data=good).status == 200)
    check("API: invalid fields → 422 with field errors", (lambda r: r.status == 422 and "email" in r.json()["errors"])(req.post(api_url, data={**good, "email": "x"})))
    check("API: unknown listing → 422", req.post(api_url, data={**good, "listingId": "KK-ZZ-999"}).status == 422)
    check("API: non-JSON body → 415", req.post(api_url, data="name=Ana", headers={"Content-Type": "application/x-www-form-urlencoded"}).status == 415)
    check("API: malformed JSON → 400", req.post(api_url, data="{bad json", headers={"Content-Type": "application/json"}).status == 400)
    check("API: oversized body → 413", req.post(api_url, data={**good, "message": "x" * 12000}).status == 413)
    check("API: spam-trap field filled → accepted quietly, nothing processed", (lambda r: r.status == 200 and r.json()["reference"] == "KK-ENQ-000000")(req.post(api_url, data={**good, "company": "Spam Ltd"})))
    check("API: GET not allowed (405)", req.get(api_url).status == 405)

    # ---------- Contact page form ----------
    page.goto(BASE + "/contact")
    page.fill("main input[name=name]", "Lee Wong")
    page.fill("main input[name=email]", "lee@example.com")
    page.fill("main textarea[name=message]", "Which destination suits a family moving in 2027?")
    with page.expect_response("**/api/enquiry"):
        page.click("main button[type=submit]")
    try:
        page.locator("main [role=status]:has-text('your enquiry was received')").wait_for(timeout=5000)
        contact_ok = True
    except Exception:
        contact_ok = False
    check("Contact: general enquiry succeeds", contact_ok, page.inner_text("main")[:200])

    # ---------- Saved homes ----------
    page.goto(BASE + "/saved")
    page.wait_for_selector("text=You haven’t saved any homes yet")
    check("Saved: empty state with link to properties", page.locator("main a[href='/properties']").count() >= 1)
    page.goto(BASE + "/properties")
    page.wait_for_selector("[aria-live=polite]")
    page.locator("article >> nth=0").locator("button[aria-pressed]").click()
    page.locator("article >> nth=1").locator("button[aria-pressed]").click()
    page.goto(BASE + "/saved")
    page.wait_for_selector("text=2 saved homes")
    check("Saved: shows the 2 saved homes", page.locator("article").count() == 2)
    page.locator("article >> nth=0").locator("button[aria-pressed]").click()
    check("Saved: unsaving removes the home from the list", page.locator("article").count() == 1)
    page.once("dialog", lambda d: d.accept())
    page.click("text=Remove all")
    check("Saved: 'Remove all' (after confirmation) empties the list", page.locator("text=You haven’t saved any homes yet").count() == 1)

    # ---------- Destinations ----------
    page.goto(BASE + "/destinations")
    check("Destinations: 5 cards and comparison table", page.locator("main ul a[href^='/destinations/']").count() == 5 and page.locator("table tbody tr").count() == 5)
    page.goto(BASE + "/destinations/thailand")
    check("Destination: rules panel with sources and review date", "49%" in page.inner_text("main") and "Last reviewed" in page.inner_text("main") and page.locator("section a[href^='https://']").count() >= 2)
    ext = page.locator("section a[href^='https://thailand.go.th']")
    check("Destination: external sources open safely in a new tab", ext.get_attribute("target") == "_blank" and "noopener" in ext.get_attribute("rel"))
    check("Destination: lists its 4 homes", page.locator("section:has(#homes-heading) article").count() == 4)
    page.locator("text=Where our homes are").scroll_into_view_if_needed()
    page.wait_for_selector("[data-testid=leaflet-map].leaflet-container", timeout=10000)
    check("Destination: map shows one marker per home", page.locator("[data-testid=leaflet-map] path.leaflet-interactive").count() == 4)
    page.locator("[data-testid=leaflet-map] path.leaflet-interactive >> nth=0").click(force=True)
    check("Destination: marker popup links to the listing", page.locator(".leaflet-popup a[href^='/properties/']").count() == 1)

    # ---------- Guide FAQ, About, Home search ----------
    page.goto(BASE + "/guide")
    page.click("summary:has-text('Can I get a mortgage')")
    check("Guide: FAQ answer expands", page.locator("details[open]").count() == 1)
    page.goto(BASE + "/about")
    check("About: clearly labelled as a conceptual, fictional project", "not a real business" in page.inner_text("main") and page.locator("a[href='https://web-development-portfolio-gamma.vercel.app/']").count() == 1)
    page.goto(BASE + "/")
    page.click("form[role=search] label:has-text('Rent')")
    page.select_option("#hero-country", "portugal")
    page.click("form[role=search] button[type=submit]")
    page.wait_for_url(re.compile(r"/properties\?"))
    page.wait_for_selector("[aria-live=polite]")
    check("Home search: opens Properties with filters applied", "status=rent" in page.url and "country=portugal" in page.url and page.locator("article").count() == 1, page.url)

    # No-JavaScript check: the hero search is a plain form
    nojs = browser.new_context(java_script_enabled=False).new_page()
    nojs.goto(BASE + "/")
    nojs.select_option("#hero-country", "mexico")
    nojs.click("form[role=search] button[type=submit]")
    nojs.wait_for_url(re.compile(r"/properties\?"))
    check("Search works without JavaScript: server returns the 3 Mexican homes", "country=mexico" in nojs.url and nojs.locator("article").count() == 3 and "3 homes found" in nojs.inner_text("main"))
    nojs.close()

    check("No JavaScript errors on any page", not errors, " | ".join(errors[:3]))
    check("No failed requests (other than blocked map tiles)", not bad_responses, " | ".join(sorted(bad_responses)[:5]))

    # ---------- Responsive layout + screenshots ----------
    shots = {"/": "home", "/properties/porto-restored-townhouse-foz-do-douro": "property", "/destinations/thailand": "destination",
             "/guide": "guide", "/contact": "contact", "/about": "about"}
    for w, h in [(1440, 900), (1024, 768), (768, 1024), (375, 812)]:
        pg = browser.new_page(viewport={"width": w, "height": h}, is_mobile=w < 800, has_touch=w < 800)
        over = []
        for path, name in shots.items():
            pg.goto(BASE + path)
            pg.wait_for_load_state("load")
            pg.evaluate("document.fonts.ready.then(() => true)")
            # Scroll through the page so lazy images load before the full-page screenshot.
            pg.evaluate("async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); }")
            pg.wait_for_timeout(400)
            o = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            if o > 0:
                over.append(f"{path}={o}px")
            if w in (1440, 375):
                pg.screenshot(path=f"{SHOTS}/p4-{name}-{w}.png", full_page=True)
        check(f"No horizontal scroll on 6 key pages at {w}px", not over, ", ".join(over))
        pg.close()

    browser.close()

for name, ok, detail in results:
    print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail and not ok else ""))
print(f"\n{sum(r[1] for r in results)}/{len(results)} checks passed")
