"""Browser tests for the portfolio site (Playwright + axe-core).

Usage (start the production build first: npm run build && npm start):
    python3 tests/test_portfolio.py http://localhost:3000 node_modules/axe-core/axe.min.js

Set CHROME_PATH to use an installed Chrome instead of Playwright's Chromium.
"""
import os
import re
import sys
import urllib.request
from urllib.error import HTTPError

from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3000"
AXE = open(sys.argv[2] if len(sys.argv) > 2 else "node_modules/axe-core/axe.min.js").read()
CASE = "/projects/kestrel-key-real-estate-redesign"
PAGES = {"/": "/", "/about": "/about", CASE: CASE}
WIDTHS = [375, 768, 1024, 1440]

results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail and not ok else ""))


def status(path):
    try:
        return urllib.request.urlopen(BASE + path).status
    except HTTPError as e:
        return e.code


def load_all_images(page):
    height = page.evaluate("document.body.scrollHeight")
    for y in range(0, height, 600):
        page.evaluate(f"window.scrollTo(0, {y})")
        page.wait_for_timeout(40)
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_load_state("networkidle")
    page.evaluate("window.scrollTo(0, 0)")


def run_axe(page):
    page.add_script_tag(content=AXE)
    return page.evaluate(
        "async () => (await axe.run(document, {runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']})).violations.map(v => v.id + ' x' + v.nodes.length)"
    )


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROME_PATH"))
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))

    internal_links, external_links = set(), set()

    # 1. Every page: status, title, H1, description, canonical, Open Graph image, images, axe
    for path, canonical in PAGES.items():
        check(f"{path}: HTTP 200", status(path) == 200)
        page.goto(BASE + path, wait_until="networkidle")
        check(f"{path}: has a title", len(page.title()) > 10, page.title())
        check(f"{path}: exactly one H1", page.locator("h1").count() == 1, str(page.locator("h1").count()))
        desc = page.locator("meta[name=description]").get_attribute("content") or ""
        check(f"{path}: meta description 70-200 chars", 70 <= len(desc) <= 200, str(len(desc)))
        canon = page.locator("link[rel=canonical]").get_attribute("href") or ""
        check(f"{path}: canonical points to itself", canon.rstrip("/").endswith(canonical.rstrip("/")) or (canonical == "/" and re.fullmatch(r"https?://[^/]+/?", canon)), canon)
        check(f"{path}: Open Graph image", page.locator("meta[property='og:image']").count() >= 1)
        check(f"{path}: html lang=en", page.locator("html").get_attribute("lang") == "en")
        load_all_images(page)
        # Images inside closed <details> are lazy-loaded only when opened, so they are checked separately.
        broken = page.evaluate("[...document.images].filter(i => !i.closest('details:not([open])')).filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)")
        check(f"{path}: all visible images load ({page.locator('img').count()})", not broken, ", ".join(broken[:3]))
        no_alt = page.evaluate("[...document.images].filter(i => !i.hasAttribute('alt')).length")
        check(f"{path}: every image has an alt attribute", no_alt == 0, str(no_alt))
        for href in page.evaluate("[...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'))"):
            (internal_links if href.startswith("/") or href.startswith("#") else external_links).add(href if not href.startswith("#") else path + href)
        violations = run_axe(page)
        check(f"{path}: axe-core desktop, no violations", not violations, "; ".join(violations))

    # 2. Internal links and in-page anchors
    for href in sorted(internal_links):
        base, _, frag = href.partition("#")
        if base and not base.startswith("/projects/01-real-estate/"):
            check(f"link {base}: HTTP 200", status(base) == 200)
        elif base:
            check(f"image link {base}: HTTP 200", status(base) == 200)
        if frag:
            page.goto(BASE + (base or "/"), wait_until="domcontentloaded")
            check(f"anchor #{frag} exists on {base or '/'}", page.locator(f"[id='{frag}']").count() == 1)
    check("external links are https", all(h.startswith("https://") or h.startswith("mailto:") for h in external_links), ", ".join(sorted(external_links)))
    print("External links found:", len(external_links))
    for h in sorted(external_links):
        print("   ", h)

    # 3. Upwork profile links: present on every page, all pointing to the same clean profile URL
    UPWORK = "https://www.upwork.com/freelancers/~0100ed592adb9b6084"
    expected = {"/": 4, "/about": 3, CASE: 3}  # header + footer everywhere; plus home hero + closing CTA, About CTA, case-study CTA
    for path, n in expected.items():
        page.goto(BASE + path, wait_until="networkidle")
        hrefs = page.evaluate("[...document.querySelectorAll('a[href*=\\'upwork.com\\']')].map(a => a.href)")
        check(f"{path}: {n} Upwork links", len(hrefs) == n, str(len(hrefs)))
        check(f"{path}: every Upwork link is the clean profile URL", hrefs and all(h == UPWORK for h in hrefs), str(set(hrefs)))
        visible = page.locator("a[href*='upwork.com']").filter(visible=True).count()
        check(f"{path}: Upwork links visible at 1440px", visible == n, str(visible))
    mob = browser.new_context(viewport={"width": 375, "height": 800}).new_page()
    mob.goto(BASE + "/", wait_until="networkidle")
    check("375px: header Upwork button hidden (space), other Upwork links still visible", mob.locator("header a[href*='upwork.com']").filter(visible=True).count() == 0 and mob.locator("main a[href*='upwork.com']").filter(visible=True).count() == 2)
    mob.context.close()
    page.goto(BASE + "/", wait_until="networkidle")

    # 4. Skip link
    page.keyboard.press("Tab")
    focused = page.evaluate("document.activeElement.textContent")
    check("first Tab focuses the skip link", "Skip to main content" in focused, focused)

    # 5. 404 page
    check("unknown URL returns HTTP 404", status("/no-such-page") == 404)
    page.goto(BASE + "/no-such-page", wait_until="networkidle")
    check("404 page shows its heading", "doesn" in page.locator("h1").inner_text())
    check("404 page is noindex", "noindex" in (page.locator("meta[name=robots]").first.get_attribute("content") or ""))
    check("unknown project slug returns 404", status("/projects/not-a-project") == 404)

    # 6. Comparison slider and viewer
    page.goto(BASE + CASE, wait_until="networkidle")
    slider = page.get_by_role("slider", name=re.compile("Compare BEFORE and AFTER"))
    check("slider exists with an accessible name", slider.count() == 1)
    check("slider starts at 50", slider.input_value() == "50")
    slider.focus()
    page.keyboard.press("ArrowRight")
    page.keyboard.press("ArrowRight")
    check("arrow keys move the slider", slider.input_value() == "52", slider.input_value())
    check("slider announces its value", "52%" in (slider.get_attribute("aria-valuetext") or ""))
    page.get_by_role("button", name="Show BEFORE").click()
    check("'Show BEFORE' sets the slider to 100", slider.input_value() == "100")
    clip = page.evaluate("document.querySelector('[style*=clip-path]').style.clipPath")
    check("BEFORE image fully revealed at 100", "inset(0px 0% 0px 0px)" in clip or "inset(0px 0%" in clip, clip)
    page.get_by_role("button", name="Show AFTER").click()
    check("'Show AFTER' sets the slider to 0", slider.input_value() == "0")
    box = page.locator("div.cursor-ew-resize").bounding_box()
    page.mouse.click(box["x"] + box["width"] * 0.25, box["y"] + box["height"] / 2)
    check("clicking the image moves the slider (25%)", abs(int(slider.input_value()) - 25) <= 1, slider.input_value())
    page.get_by_role("button", name="Search", exact=True).click()
    src = page.locator("div.cursor-ew-resize img").first.get_attribute("src")
    check("page buttons switch the comparison (Search)", "desktop-search-after" in src, src)
    check("Search button is marked as selected", page.get_by_role("button", name="Search", exact=True).get_attribute("aria-pressed") == "true")
    page.get_by_role("button", name="Side by side").click()
    imgs = page.locator("#compare figure img")
    srcs = [imgs.nth(i).get_attribute("src") for i in range(2)]
    check("side-by-side view shows BEFORE and AFTER", "desktop-search-before" in srcs[0] and "desktop-search-after" in srcs[1], str(srcs))
    check("side-by-side images have alt text", all(len(imgs.nth(i).get_attribute("alt") or "") > 20 for i in range(2)))

    # 7. PageSpeed section
    psi = page.locator("#pagespeed")
    text = psi.inner_text()
    check("PSI: three report cards", psi.locator("article").count() == 3)
    check("PSI: links to the three Google reports", psi.locator("a[href^='https://pagespeed.web.dev/analysis/']").count() == 3)
    for needle in ["Performance", "Accessibility", "Best Practices", "SEO", "First Contentful Paint", "Largest Contentful Paint", "Total Blocking Time", "Cumulative Layout Shift", "Speed Index"]:
        check(f"PSI: shows '{needle}'", needle in text)
    check("PSI: lab and field data explained separately", "LAB DATA" in text and "FIELD DATA" in text and "No Data" in text and "INP" in text)
    check("PSI: home mobile Speed Index 4.1 s disclosed", "4.1 s" in text and "NEEDS IMPROVEMENT" in text.upper())
    check("PSI: test date and tested URLs shown", "2 Dec 2026, 16:47 UTC" in text and "https://after-delta.vercel.app/properties" in text)
    check("PSI: genuine report screenshots visible (6)", psi.locator("figure img[src*='psi-'][src*='-top-']").count() == 6)
    psi.locator("summary").first.click()
    check("PSI: metrics screenshot opens on demand", psi.locator("details[open] img[src*='-metrics-']").count() == 1)
    for i in range(psi.locator("summary").count()):
        s = psi.locator("summary").nth(i)
        if s.locator("xpath=..").get_attribute("open") is None:
            s.click()
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(500)
    bad = page.evaluate("[...document.querySelectorAll('#pagespeed details img')].filter(i => !i.complete || i.naturalWidth === 0).length")
    check("PSI: all 6 metrics screenshots load when opened", psi.locator("details[open]").count() == 6 and bad == 0, f"{bad} not loaded")
    check("Map feature included", "Leaflet and OpenStreetMap" in page.locator("#improvements").inner_text())
    check("Conceptual-project disclosure at the top", "Self-initiated conceptual project" in page.locator("main > article > header").inner_text())

    # 8. Responsive layout: no sideways scrolling, plus axe on mobile
    for w in WIDTHS:
        mctx = browser.new_context(viewport={"width": w, "height": 900}, is_mobile=w < 768, has_touch=w < 768)
        mp = mctx.new_page()
        for path in list(PAGES) + ["/no-such-page"]:
            mp.goto(BASE + path, wait_until="networkidle")
            over = mp.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            check(f"{w}px {path}: no horizontal overflow", over <= 0, f"{over}px")
            if w == 375 and path in PAGES:
                v = run_axe(mp)
                check(f"375px {path}: axe-core, no violations", not v, "; ".join(v))
        mctx.close()

    # 9. SEO files
    sm = urllib.request.urlopen(BASE + "/sitemap.xml").read().decode()
    check("sitemap.xml lists 3 pages", sm.count("<loc>") == 3 and CASE in sm, str(sm.count("<loc>")))
    rb = urllib.request.urlopen(BASE + "/robots.txt").read().decode()
    check("robots.txt allows crawling and names the sitemap", "Allow: /" in rb and "sitemap.xml" in rb)
    check("Open Graph image served", status("/opengraph-image.jpg") == 200)

    check("no console errors (excluding the deliberate 404 requests)", not [e for e in errors if "404" not in e], " | ".join(errors[:3]))
    browser.close()

passed = sum(1 for _, ok, _ in results if ok)
print(f"\n{passed}/{len(results)} checks passed")
sys.exit(0 if passed == len(results) else 1)
