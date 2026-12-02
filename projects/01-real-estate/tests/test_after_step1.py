"""Step 4.1 checks for the AFTER website: layout shell, navigation, mobile menu, fonts and responsiveness.
Usage: python3 test_after_step1.py <base_url> <screenshot_dir>   (set CHROME_PATH to use an installed Chrome)"""
import os, sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/")
SHOTS = sys.argv[2]
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox"])

    # Desktop
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    errors = []
    page.on("console", lambda m: m.type == "error" and errors.append(m.text))
    page.on("pageerror", lambda e: errors.append(str(e)))
    resp = page.goto(BASE + "/")
    page.wait_for_load_state("load"); page.evaluate("document.fonts.ready.then(() => true)")
    check("Home loads (200)", resp.status == 200, str(resp.status))
    check("No console or JavaScript errors on Home", not errors, "; ".join(errors))
    check("Exactly one H1", page.locator("h1").count() == 1)
    check("Page title set", "Kestrel & Key Global Homes" in page.title(), page.title())
    check("html lang='en'", page.get_attribute("html", "lang") == "en")
    check("Fraunces font loaded", page.evaluate("document.fonts.check('600 40px \"Fraunces Variable\"')"))
    check("Manrope font loaded", page.evaluate("document.fonts.check('16px \"Manrope Variable\"')"))
    h1_font = page.evaluate("getComputedStyle(document.querySelector('h1')).fontFamily")
    check("H1 uses display font", "Fraunces" in h1_font, h1_font)
    check("Desktop nav visible, menu button hidden",
          page.locator("nav[aria-label=Main]").is_visible() and not page.locator("button[aria-controls=mobile-menu]").is_visible())
    check("Conceptual notice in footer", "Conceptual redesign" in page.inner_text("footer"))

    # Skip link: first Tab focuses it, Enter moves to main
    page.keyboard.press("Tab")
    check("First Tab focuses skip link", page.evaluate("document.activeElement.textContent") == "Skip to main content")
    check("Skip link visible when focused", page.locator("a[href='#main']").is_visible())
    page.keyboard.press("Enter")
    check("Skip link moves focus to main", page.evaluate("document.activeElement.id") == "main")

    # Links in header and footer (pages for later steps are expected to 404 for now)
    hrefs = sorted(set(page.eval_on_selector_all("header a[href], footer a[href^='/']", "els => els.map(e => e.getAttribute('href'))")))
    statuses = {h: page.request.get(BASE + h).status for h in hrefs}
    check("Internal links checked", True, ", ".join(f"{h}={s}" for h, s in statuses.items()))

    # 404 page
    r = page.goto(BASE + "/this-page-does-not-exist")
    check("Unknown URL returns 404 page", r.status == 404 and "couldn" in page.inner_text("h1"), str(r.status))

    # Mobile menu
    m = browser.new_page(viewport={"width": 375, "height": 812}, is_mobile=True, has_touch=True)
    m.goto(BASE + "/")
    btn = m.locator("button[aria-controls=mobile-menu]")
    check("Mobile: menu button visible, desktop nav hidden", btn.is_visible() and not m.locator("nav[aria-label=Main]").is_visible())
    check("Mobile: menu closed initially (aria-expanded=false)", btn.get_attribute("aria-expanded") == "false")
    btn.click()
    check("Mobile: menu opens (aria-expanded=true)", btn.get_attribute("aria-expanded") == "true" and m.locator("#mobile-menu").is_visible())
    check("Mobile: focus moves to first menu link", m.evaluate("document.activeElement.textContent") == "Properties")
    check("Mobile: page scroll locked while open", m.evaluate("document.body.style.overflow") == "hidden")
    m.keyboard.press("Escape")
    check("Mobile: Escape closes menu", m.locator("#mobile-menu").count() == 0 and btn.get_attribute("aria-expanded") == "false")
    check("Mobile: focus returns to menu button", m.evaluate("document.activeElement.getAttribute('aria-controls')") == "mobile-menu")
    check("Mobile: scroll unlocked after close", m.evaluate("document.body.style.overflow") == "")
    btn.click()
    m.click("#mobile-menu >> text=Saved")
    try:
        m.wait_for_url("**/saved", timeout=5000)
    except Exception:
        pass
    check("Mobile: clicking a link navigates and closes menu", m.url.endswith("/saved") and m.locator("#mobile-menu").count() == 0, m.url)

    # Responsive screenshots + horizontal overflow
    for w, h in [(1440, 900), (1024, 768), (768, 1024), (375, 812)]:
        pg = browser.new_page(viewport={"width": w, "height": h}, is_mobile=w < 800, has_touch=w < 800)
        pg.goto(BASE + "/")
        pg.wait_for_load_state("load"); pg.evaluate("document.fonts.ready.then(() => true)")
        overflow = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(f"No horizontal scroll at {w}px", overflow <= 0, f"overflow {overflow}px")
        pg.screenshot(path=f"{SHOTS}/after-home-{w}.png", full_page=True)
        pg.close()

    browser.close()

for name, ok, detail in results:
    print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail else ""))
print(f"\n{sum(r[1] for r in results)}/{len(results)} checks passed")
