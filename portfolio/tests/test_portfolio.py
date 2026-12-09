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
MORROW = "/projects/morrow-forms"
KITALOOP = "/projects/kitaloop-ewaste-redesign"
SLOTWISE = "/projects/slotwise-appointment-booking-saas"
PAGES = {"/": "/", "/work": "/work", "/about": "/about", "/contact": "/contact", CASE: CASE, MORROW: MORROW, KITALOOP: KITALOOP, SLOTWISE: SLOTWISE}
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

    # 3. Upwork profile links: a secondary option (footer everywhere, plus Contact, About and case-study CTAs),
    #    never in the header, and always the same clean profile URL
    UPWORK = "https://www.upwork.com/freelancers/~0100ed592adb9b6084"
    EMAIL = "alamgir.webdeveloper@gmail.com"
    expected = {"/": 2, "/work": 1, "/about": 1, "/contact": 2, CASE: 2}
    for path, n in expected.items():
        page.goto(BASE + path, wait_until="networkidle")
        hrefs = page.evaluate("[...document.querySelectorAll('a[href*=\\'upwork.com\\']')].map(a => a.href)")
        check(f"{path}: {n} Upwork links", len(hrefs) == n, str(len(hrefs)))
        check(f"{path}: every Upwork link is the clean profile URL", hrefs and all(h == UPWORK for h in hrefs), str(set(hrefs)))
        check(f"{path}: no Upwork link in the header", page.locator("header a[href*='upwork.com']").count() == 0)
        body = page.locator("body").inner_text()
        stats = [w for w in ["Top Rated", "Job Success", "earned", "hours worked", "jobs completed", "100+ clients"] if w.lower() in body.lower()]
        check(f"{path}: no Upwork statistics shown", not stats, ", ".join(stats))
        if path in ("/contact", "/"):
            mails = page.evaluate("[...document.querySelectorAll('a[href^=\"mailto:\"]')].map(a => a.getAttribute('href'))")
            check(f"{path}: every email link uses the approved address", mails and all(m == "mailto:" + EMAIL for m in mails), str(mails))
        else:
            check(f"{path}: no email address shown", "@" not in re.sub(r"@(media|import)", "", body) and page.locator("a[href^='mailto:']").count() == 0)

    # 3a. Footer: page links, profiles, disclosure, copyright
    page.goto(BASE + "/", wait_until="networkidle")
    ft = page.locator("footer")
    check("Footer: links to Home, Work, About and Contact", [a.inner_text().strip() for a in ft.locator("nav[aria-label=Footer] a").all()] == ["Home", "Work", "About", "Contact"])
    check("Footer: GitHub and Upwork profile links", ft.locator("a[href='https://github.com/alamgir-ahmed']").count() == 1 and ft.locator("a[href*='upwork.com']").count() == 1)
    check("Footer: fictional-business disclosure and copyright", "self-initiated conceptual project" in ft.inner_text() and "© " in ft.inner_text())

    # 3b. Navigation: Home, Work, About, Contact on desktop; a Menu button on mobile
    NAV = [("Home", "/"), ("Work", "/work"), ("About", "/about"), ("Contact", "/contact")]
    page.goto(BASE + "/", wait_until="networkidle")
    labels = [a.inner_text().strip() for a in page.locator("nav[aria-label=Main] > ul a").all()]
    check("desktop nav shows Home, Work, About, Contact", labels == [n for n, _ in NAV], str(labels))
    for label, href in NAV:
        page.goto(BASE + "/", wait_until="networkidle")
        page.locator("nav[aria-label=Main] > ul").get_by_role("link", name=label, exact=True).click()
        page.wait_for_url(BASE + href if href != "/" else BASE + "/")
        cur = page.locator("nav[aria-label=Main] > ul a[aria-current=page]")
        check(f"desktop nav '{label}' opens {href} and is marked current", page.url.rstrip("/") == (BASE + href).rstrip("/") and cur.count() == 1 and cur.inner_text().strip() == label, page.url)
    page.goto(BASE + CASE, wait_until="networkidle")
    check("case study marks Work as current", page.locator("nav[aria-label=Main] > ul a[aria-current=page]").inner_text().strip() == "Work")
    check("Menu button hidden on desktop", not page.get_by_role("button", name="Menu").is_visible())

    mob = browser.new_context(viewport={"width": 375, "height": 800}, is_mobile=True, has_touch=True).new_page()
    mob.goto(BASE + "/", wait_until="networkidle")
    menu = mob.get_by_role("button", name="Menu")
    check("375px: Menu button visible, desktop links hidden", menu.is_visible() and mob.locator("nav[aria-label=Main] > ul").is_hidden())
    check("375px: menu starts closed", menu.get_attribute("aria-expanded") == "false")
    menu.click()
    panel = mob.locator(f"[id='{menu.get_attribute('aria-controls')}']")
    check("375px: Menu opens the panel with 4 links", menu.get_attribute("aria-expanded") == "true" and panel.is_visible() and panel.locator("a").count() == 4)
    over = mob.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check("375px: open menu causes no horizontal overflow", over <= 0, f"{over}px")
    mob.keyboard.press("Escape")
    check("375px: Escape closes the menu and returns focus to the button", menu.get_attribute("aria-expanded") == "false" and panel.is_hidden() and mob.evaluate("document.activeElement.textContent.trim()") == "Menu")
    for label, href in NAV[1:]:
        mob.get_by_role("button", name="Menu").click()
        mob.locator(f"[id='{mob.get_by_role('button', name='Menu').get_attribute('aria-controls')}']").get_by_role("link", name=label, exact=True).click()
        mob.wait_for_url(BASE + href)
        m = mob.get_by_role("button", name="Menu")
        check(f"375px: menu link '{label}' opens {href} and the menu closes", mob.url == BASE + href and m.get_attribute("aria-expanded") == "false")
    mob.context.close()

    # 3b2. Scroll position after navigation (regression: pages used to open part-way down, because
    #      the router's scroll to the new page was animated by html { scroll-behavior: smooth }).
    NAVP = [("Home", "/"), ("Work", "/work"), ("About", "/about"), ("Contact", "/contact")]
    bad = []
    for start_label, start in NAVP:
        for label, href in NAVP:
            if href == start:
                continue
            for y in (0, 900):
                page.goto(BASE + start, wait_until="networkidle")
                page.evaluate(f"window.scrollTo({{top: {y}, behavior: 'instant'}})")
                page.locator("nav[aria-label=Main] > ul").get_by_role("link", name=label, exact=True).click()
                page.wait_for_url(BASE + href if href != "/" else BASE + "/")
                page.wait_for_timeout(900)
                sy = page.evaluate("Math.round(window.scrollY)")
                if sy != 0:
                    bad.append(f"{start}@{y}->{href}: {sy}")
    check("nav: every page opens at the top (12 link pairs, from the top and scrolled down)", not bad, "; ".join(bad))
    page.goto(BASE + "/", wait_until="networkidle")
    page.evaluate("window.scrollTo({top: 1200, behavior: 'instant'})")
    page.locator("nav[aria-label=Main] > ul").get_by_role("link", name="Work", exact=True).click()
    page.wait_for_url(BASE + "/work")
    page.wait_for_timeout(600)
    page.go_back()
    page.wait_for_url(BASE + "/")
    page.wait_for_timeout(900)
    back_y = page.evaluate("Math.round(window.scrollY)")
    # The browser restores the scroll position itself. It lands about 458 px above where the page was
    # left, both before and after the navigation fix; this check makes sure Back is not reset to the top.
    check("nav: Back restores a scroll position near where the page was left (not the top)", 0 < back_y <= 1200 and 1200 - back_y <= 500, str(back_y))
    check("CSS smooth scrolling kept for in-page links", page.evaluate("getComputedStyle(document.documentElement).scrollBehavior") == "smooth")
    page.goto(BASE + CASE, wait_until="networkidle")
    page.locator("nav[aria-label='On this page'] a[href='#testing']").click()
    page.wait_for_timeout(1500)
    top = page.evaluate("Math.round(document.getElementById('testing').getBoundingClientRect().top)")
    # The section lands below the 64 px sticky header: scroll-padding-top (80 px) + the section's scroll-margin (96 px).
    check("case study: contents link scrolls to its section (below the sticky header)", 64 <= top <= 200 and page.url.endswith("#testing"), f"top={top}, url={page.url}")
    mobn = browser.new_context(viewport={"width": 375, "height": 800}, is_mobile=True, has_touch=True).new_page()
    mbad = []
    for label, href in [("Work", "/work"), ("About", "/about"), ("Contact", "/contact"), ("Home", "/")]:
        mobn.evaluate("window.scrollTo({top: 700, behavior: 'instant'})") if mobn.url.startswith("http") else None
        if not mobn.url.startswith("http"):
            mobn.goto(BASE + "/", wait_until="networkidle")
            mobn.evaluate("window.scrollTo({top: 700, behavior: 'instant'})")
        mb = mobn.get_by_role("button", name="Menu")
        mb.click()
        mobn.locator(f"[id='{mb.get_attribute('aria-controls')}']").get_by_role("link", name=label, exact=True).click()
        mobn.wait_for_url(BASE + href if href != "/" else BASE + "/")
        mobn.wait_for_timeout(900)
        sy = mobn.evaluate("Math.round(window.scrollY)")
        if sy != 0:
            mbad.append(f"->{href}: {sy}")
    check("375px: mobile menu links open each page at the top", not mbad, "; ".join(mbad))
    mobn.context.close()

    # 3c. Home Selected work and the Work page share one data source
    page.goto(BASE + "/", wait_until="networkidle")
    check("Home: 'View all projects' links to /work", page.get_by_role("link", name="View all projects").get_attribute("href") == "/work")
    hero_el = page.locator("section[aria-labelledby=hero-title]")
    check("Home: H1 is the owner's name", page.locator("main h1").inner_text().strip().endswith("Alamgir Ahmed") and page.locator("main h1").count() == 1)
    check("Home: hero shows the role and the portrait (loaded eagerly)", "AI-ASSISTED FULL-STACK WEB DEVELOPER" in hero_el.inner_text().upper() and page.evaluate("(() => { const i = document.querySelector('section[aria-labelledby=hero-title] img'); return !!i && i.alt.includes('Alamgir Ahmed') && i.loading === 'eager' && i.complete && i.naturalWidth > 0; })()"))
    check("Home: hero 'View my work' links to /work and 'Contact me' to /contact", hero_el.get_by_role("link", name="View my work").get_attribute("href") == "/work" and hero_el.get_by_role("link", name="Contact me").get_attribute("href") == "/contact")
    check("Home: supporting line shown", "From requirements to deployment: websites and web apps built, tested and shipped through an AI\u2011assisted workflow." in page.locator("main").inner_text())
    home_h2 = [h.inner_text().strip() for h in page.locator("main h2").all()]
    check("Home: 4 sections after the hero (projects, expertise, capabilities, contact)", home_h2 == ["Websites and apps I have built", "My development toolkit", "What I can do for your website", "Have a website to build or improve?"], " | ".join(home_h2))
    home_cards = page.locator("section[aria-labelledby=work-title] article")
    check("Home: one card per featured project (4)", home_cards.count() == 4, str(home_cards.count()))
    check("Home: Kestrel Key, Morrow Forms, Kitaloop, Slotwise in order", home_cards.nth(0).locator(f"a[href='{CASE}']").count() >= 1 and home_cards.nth(1).locator(f"a[href='{MORROW}']").count() >= 1 and home_cards.nth(2).locator(f"a[href='{KITALOOP}']").count() >= 1 and home_cards.nth(3).locator(f"a[href='{SLOTWISE}']").count() >= 1)
    check("Home: Slotwise card links to its live demo", home_cards.nth(3).locator("a[href='https://slotwise-booking-saas.vercel.app/']").count() == 1)
    home_text = page.locator("main").inner_text()
    check("Home: names the hands-on skills, AI-assisted stack and tools", all(w in home_text for w in ["WordPress", "Elementor", "Shopify", "HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Node.js", "PHP", "REST API", "Claude Code", "ChatGPT"]))
    check("Home: each project card links to its case study, live site and code", all(home_cards.nth(i).locator("a[href^='/projects/']").count() >= 1 and home_cards.nth(i).locator("a[href^='https://'][href*='vercel.app']").count() == 1 and home_cards.nth(i).locator("a[href^='https://github.com/']").count() == 1 for i in range(4)))
    check("Home: project cards say they are self-initiated", all("Self-initiated project" in home_cards.nth(i).inner_text() for i in range(4)))
    check("Home: 12 technology tiles", page.locator("section[aria-labelledby=skills-title] ul li.card").count() == 12)
    caps = page.locator("section[aria-labelledby=capabilities-title] li")
    check("Home: 4 capabilities, each linking to a case study", caps.count() == 4 and all(caps.nth(i).locator("a[href^='/projects/']").count() == 1 for i in range(4)))
    cta = page.locator("section[aria-labelledby=cta-title]")
    check("Home: contact section links to /contact, email and Upwork", cta.locator("a[href='/contact']").count() == 1 and cta.locator(f"a[href='mailto:{EMAIL}']").count() == 1 and cta.locator(f"a[href='{UPWORK}']").count() == 1)
    banned = [w for w in ["what we build", "our process", "what you can expect", "our team", " we "] if w in page.locator("main").inner_text().lower()]
    check("Home: no agency wording", not banned, ", ".join(banned))
    check("Home: no testimonials section", "testimonial" not in page.locator("main").inner_text().lower())
    page.goto(BASE + "/work", wait_until="networkidle")
    cards = page.locator("section[aria-label='All projects'] article")
    check("Work: one card per published project (4)", cards.count() == 4, str(cards.count()))
    check("Work: newest first (Slotwise, Kitaloop, Morrow, Kestrel)", cards.nth(0).locator(f"a[href='{SLOTWISE}']").count() == 1 and cards.nth(1).locator(f"a[href='{KITALOOP}']").count() == 1 and cards.nth(2).locator(f"a[href='{MORROW}']").count() == 1 and cards.nth(3).locator(f"a[href='{CASE}']").count() == 1)
    kc = cards.filter(has=page.locator(f"a[href='{CASE}']"))
    mc = cards.filter(has=page.locator(f"a[href='{MORROW}']"))
    check("Work: Kestrel card shows its category and case-study link", kc.count() == 1 and "Website redesign" in kc.inner_text())
    check("Work: Morrow card shows its category and case-study link", mc.count() == 1 and "SaaS product" in mc.inner_text())
    flt = page.get_by_role("group", name="Filter projects by category")
    check("Work: category filter shown with two categories", flt.count() == 1 and [b.inner_text().strip() for b in flt.get_by_role("button").all()] == ["All", "SaaS product", "Website redesign"])
    flt.get_by_role("button", name="SaaS product").click()
    page.wait_for_url(re.compile(r"category=SaaS"))
    page.wait_for_timeout(300)
    check("Work: 'SaaS product' filter shows Slotwise and Morrow, is pressed and is kept in the URL",
          cards.count() == 2 and mc.count() == 1 and cards.filter(has=page.locator(f"a[href='{SLOTWISE}']")).count() == 1 and flt.get_by_role("button", name="SaaS product").get_attribute("aria-pressed") == "true")
    flt.get_by_role("button", name="All").click()
    page.wait_for_timeout(300)
    check("Work: 'All' shows every project again", cards.count() == 4 and "category=" not in page.url)
    page.goto(BASE + "/work?category=Website%20redesign", wait_until="networkidle")
    check("Work: ?category=Website redesign shows Kitaloop and Kestrel", page.locator("section[aria-label='All projects'] article").count() == 2 and page.locator(f"section[aria-label='All projects'] a[href='{CASE}']").count() == 1 and page.locator(f"section[aria-label='All projects'] a[href='{KITALOOP}']").count() == 1)
    page.goto(BASE + "/work?category=Nope", wait_until="networkidle")
    check("Work: unknown ?category= still lists every project", page.locator("section[aria-label='All projects'] article").count() == 4)

    # 3c2. Morrow Forms product case study (no BEFORE/AFTER)
    page.goto(BASE + MORROW, wait_until="networkidle")
    art = page.locator("main > article")
    toc_ids = page.evaluate("[...document.querySelectorAll(\"nav[aria-label='On this page'] a\")].map(a => a.getAttribute('href').slice(1))")
    check("Morrow: 14 contents links (including PageSpeed), each with a matching section", len(toc_ids) == 14 and "pagespeed" in toc_ids and all(page.locator(f"section[id='{i}']").count() == 1 for i in toc_ids), ",".join(toc_ids))
    check("Morrow: no BEFORE/AFTER comparison or labels", page.get_by_role("slider").count() == 0 and not re.search(r"\b(BEFORE|AFTER)\b", art.inner_text()))
    hdr = page.locator("main > article > header").inner_text()
    check("Morrow: conceptual-project and browser-only disclosures at the top", "Self-initiated conceptual project" in hdr and "Browser-only demo" in hdr and "localStorage" in hdr)
    check("Morrow: live app and repo links", page.locator("main a[href='https://morrow-forms.vercel.app/']").count() >= 3 and page.locator("main a[href='https://github.com/alamgir-ahmed/morrow-forms']").count() >= 2)
    check("Morrow: product tour has 6 features with screenshots", page.locator("#tour article").count() == 6 and page.locator("#tour article img").count() == 6)
    check("Morrow: 10 bugs listed in 'Found and fixed'", page.locator("#fixes ol > li").count() == 10)
    check("Morrow: limitations section names the localStorage limit", "share link only works in that browser profile" in page.locator("#limitations").inner_text())
    psi = page.locator("#pagespeed")
    psi_text = psi.inner_text()
    check("Morrow: PageSpeed section has one report (mobile + desktop), labelled as lab data", psi.locator("article").count() == 1 and psi_text.count("LAB DATA") >= 2 and "LAB DATA · LIGHTHOUSE" in psi_text and "FIELD DATA" in psi_text)
    check("Morrow: PageSpeed links to Google's report for morrow-forms.vercel.app", psi.locator("a[href='https://pagespeed.web.dev/analysis/https-morrow-forms-vercel-app/7jlhkphnzvu70xnyz1jn0f']").count() >= 1)
    check("Morrow: PageSpeed shows the test date and 4 screenshots", "3 Dec 2026" in psi_text and psi.locator("img").count() == 4)
    check("Morrow: PageSpeed states there is no field data", "No Data" in psi_text and "not a measure of real visitors" in psi_text)
    check("Morrow: 'More case studies' links to Slotwise and Kitaloop", page.locator(f"nav[aria-labelledby=more-work-title] a[href='{SLOTWISE}']").count() == 1 and page.locator(f"nav[aria-labelledby=more-work-title] a[href='{KITALOOP}']").count() == 1)
    check("Morrow: Open Graph image is the Morrow cover", "02-morrow-forms/cover" in (page.locator("meta[property='og:image']").first.get_attribute("content") or ""))
    page.goto(BASE + CASE, wait_until="networkidle")
    check("Kestrel: 'More case studies' links to Slotwise", page.locator(f"nav[aria-labelledby=more-work-title] a[href='{SLOTWISE}']").count() == 1)
    # 3c2b. Slotwise full-stack product case study
    page.goto(BASE + SLOTWISE, wait_until="networkidle")
    art = page.locator("main > article")
    toc_ids = page.evaluate("[...document.querySelectorAll(\"nav[aria-label='On this page'] a\")].map(a => a.getAttribute('href').slice(1))")
    check("Slotwise: contents links each have a matching section", len(toc_ids) >= 13 and all(page.locator(f"section[id='{i}']").count() == 1 for i in toc_ids), ",".join(toc_ids))
    hdr = page.locator("main > article > header").inner_text()
    check("Slotwise: conceptual-project and demo disclosures at the top", "Self-initiated conceptual project" in hdr and "fictional" in hdr and "Live demo with a real database" in hdr and "Browser-only" not in hdr)
    check("Slotwise: live app and repo links", page.locator("main a[href='https://slotwise-booking-saas.vercel.app/']").count() >= 3 and page.locator("main a[href='https://github.com/alamgir-ahmed/slotwise-booking-saas']").count() >= 2)
    check("Slotwise: product tour has 9 features with screenshots", page.locator("#tour article").count() == 9 and page.locator("#tour article img").count() == 9)
    check("Slotwise: 6 issues listed in 'Found and fixed'", page.locator("#fixes ol > li").count() == 6)
    check("Slotwise: concurrency result stated", "1 accepted, 11 refused" in page.locator("#testing").inner_text())
    check("Slotwise: no browser-only or localStorage wording", "localStorage" not in art.inner_text() and "stays in your own browser" not in art.inner_text())
    check("Slotwise: Open Graph image is the Slotwise cover", "04-slotwise/cover" in (page.locator("meta[property='og:image']").first.get_attribute("content") or ""))
    # 3c3. Kitaloop performance redesign case study
    page.goto(BASE + KITALOOP, wait_until="networkidle")
    toc_ids = page.evaluate("[...document.querySelectorAll(\"nav[aria-label='On this page'] a\")].map(a => a.getAttribute('href').slice(1))")
    check("Kitaloop: 12 contents links, each with a matching section", len(toc_ids) == 12 and all(page.locator(f"section[id='{i}']").count() == 1 for i in toc_ids), ",".join(toc_ids))
    hdr = page.locator("main > article > header").inner_text()
    check("Kitaloop: disclosure says fictional brand and real, unaffiliated reference", "Self-initiated conceptual project" in hdr and "fictional" in hdr and "no connection" in hdr)
    sb = page.locator("#scoreboard").inner_text()
    check("Kitaloop: scoreboard shows 78 vs 100 and 420 ms vs 0 ms", "78" in sb and "100" in sb and "420 ms" in sb and "0 ms" in sb)
    check("Kitaloop: live, repo and reference links", page.locator("main a[href='https://kitaloop-ewaste-redesign.vercel.app/']").count() >= 3 and page.locator("main a[href='https://github.com/alamgir-ahmed/kitaloop-ewaste-redesign']").count() >= 2 and page.locator("main a[href='https://techwastesmsia.my/']").count() >= 1)
    psi = page.locator("#pagespeed")
    psi_text = psi.inner_text()
    check("Kitaloop: two PageSpeed reports (redesign + reference), 8 screenshots, lab data", psi.locator("article").count() == 2 and psi.locator("img").count() == 8 and "LAB DATA · LIGHTHOUSE" in psi_text)
    check("Kitaloop: links to both Google reports", psi.locator("a[href*='https-kitaloop-ewaste-redesign-vercel-app/81bgaamb7y7i230k8o4scd']").count() >= 1 and psi.locator("a[href*='https-techwastesmsia-my/zrf5ijco310e1kb9pueb37']").count() >= 1)
    check("Kitaloop: disclosures mention run variance and missing analytics", "84, 78, 73, 79 and 78" in psi_text and "no analytics" in psi_text)
    check("Kitaloop: 6 features with screenshots, 5 audit problems", page.locator("#features article").count() == 6 and page.locator("#features article img").count() == 6 and page.locator("#reference ol > li").count() == 5)
    check("Kitaloop: Open Graph image is the Kitaloop cover", "03-kitaloop/cover" in (page.locator("meta[property='og:image']").first.get_attribute("content") or ""))
    # 3d. About page: photo, honest timeline and skill labels, no repetition of Home
    page.goto(BASE + "/about", wait_until="networkidle")
    main_text = page.locator("main").inner_text()
    photo = page.locator("main img[src*='/about/alamgir-ahmed-portrait']")
    check("About: portrait shown once, loaded eagerly, with descriptive alt text", photo.count() == 1 and photo.get_attribute("loading") == "eager" and "Alamgir Ahmed" in (photo.get_attribute("alt") or "") and photo.evaluate("i => i.complete && i.naturalWidth > 0"))
    ratio = photo.evaluate("i => i.getBoundingClientRect().height / i.getBoundingClientRect().width")
    check("About: portrait keeps its 4:5 shape (not stretched)", abs(ratio - 1.25) < 0.02, f"{ratio:.3f}")
    check("About: H1 is the name and the role is 'Web Developer'", page.locator("h1").inner_text().strip() == "Alamgir Ahmed" and "Web Developer" in main_text)
    tl = page.locator("section[aria-labelledby=background-title] ol > li")
    tl_text = [tl.nth(i).inner_text() for i in range(tl.count())]
    check("About: timeline has 3 entries", tl.count() == 3, str(tl.count()))
    check("About: timeline dates match the resume", "2016 – present" in tl_text[0] and "freelance web developer" in tl_text[0].lower() and "2012 – 2015" in tl_text[1] and "PLC" in tl_text[1] and "2012" in tl_text[2] and "BSc" in tl_text[2] and "American International University-Bangladesh" in tl_text[2])
    check("About: no graphic design entry", "graphic design" not in main_text.lower())
    banned = [w for w in ["web developer since", "web development since", "years of web", "Used in client work", "expert", "testimonial", "What you can expect"] if w.lower() in main_text.lower()]
    check("About: no invented claims or Home repetition", not banned, ", ".join(banned))
    badges = page.locator("section[aria-labelledby=skills-title] li.card span.rounded-full").all_inner_texts()
    check("About: skill groups labelled hands-on, AI-assisted or tools", [b.strip().lower() for b in badges] == ["hands-on", "ai-assisted", "ai-assisted", "tools", "tools", "tools"], str(badges))
    hands = page.locator("section[aria-labelledby=skills-title] li.card").nth(0).inner_text()
    check("About: hands-on group lists HTML, CSS, WordPress, Elementor and Shopify", all(w in hands for w in ["HTML", "CSS", "WordPress", "Elementor", "Shopify"]))
    check("About: 7 development approach steps", page.locator("section[aria-labelledby=approach-title] h3").count() == 7)
    ai = page.locator("section[aria-labelledby=learning-title]").inner_text()
    check("About: AI section describes the Claude Code and ChatGPT workflow", "Claude Code" in ai and "ChatGPT" in ai and "currently learning" not in main_text.lower())
    ld = page.evaluate("JSON.parse(document.querySelector('script[type=\"application/ld+json\"]').textContent)")
    check("About: Person structured data", ld.get("@type") == "Person" and ld.get("name") == "Alamgir Ahmed" and ld.get("jobTitle") == "AI-Assisted Full-Stack Web Developer", str(ld)[:120])
    check("About: CTA links to /work and /contact", page.locator("section[aria-labelledby=about-next-title] a[href='/work']").count() == 1 and page.locator("section[aria-labelledby=about-next-title] a[href='/contact']").count() == 1)
    mob = browser.new_context(viewport={"width": 375, "height": 800}, is_mobile=True, has_touch=True).new_page()
    mob.goto(BASE + "/about", wait_until="networkidle")
    ph = mob.locator("main img[src*='portrait']").bounding_box()
    h1 = mob.locator("h1").bounding_box()
    check("375px About: photo sits above the name and fits the screen", ph["y"] < h1["y"] and ph["width"] <= 375 - 40, str(ph))
    mob.context.close()

    page.goto(BASE + "/contact", wait_until="networkidle")
    check("Contact: Upwork and GitHub options shown", page.locator("main a[href*='upwork.com']").count() == 1 and page.locator(f"main a[href='https://github.com/alamgir-ahmed']").count() == 1)
    btn = page.get_by_role("link", name="Email me", exact=True)
    check("Contact: prominent 'Email me' button with the mailto link", btn.count() == 1 and btn.get_attribute("href") == "mailto:alamgir.webdeveloper@gmail.com" and btn.is_visible())
    addr = page.locator("main a[href='mailto:alamgir.webdeveloper@gmail.com']", has_text="alamgir.webdeveloper@gmail.com")
    check("Contact: email address shown as a clickable link", addr.count() == 2 and addr.first.is_visible())
    order = page.evaluate("""() => { const all=[...document.querySelectorAll("main a")]; const e=all.findIndex(a=>a.href.startsWith('mailto:')); const u=all.findIndex(a=>a.href.includes('upwork.com')); const g=all.findIndex(a=>a.href==='https://github.com/alamgir-ahmed'); return e>-1 && e<u && e<g; }""")
    check("Contact: email comes before Upwork and GitHub (secondary)", order)
    check("Contact: no contact form", page.locator("main form, main input, main textarea").count() == 0)
    page.goto(BASE + "/", wait_until="networkidle")

    # 4. Skip link
    page.keyboard.press("Tab")
    focused = page.evaluate("document.activeElement.textContent")
    check("first Tab focuses the skip link", "Skip to main content" in focused, focused)

    # 5. 404 page
    check("unknown URL returns HTTP 404", status("/no-such-page") == 404)
    page.goto(BASE + "/no-such-page", wait_until="networkidle")
    check("404 page shows its heading", "doesn" in page.locator("h1").inner_text())
    v404 = run_axe(page)
    check("404 page: axe-core, no violations", not v404, "; ".join(v404))
    check("404 page links to Home, Work and Contact", all(page.locator(f"main a[href='{h}']").count() >= 1 for h in ["/", "/work", "/contact"]))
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
    # A real mouse drag with intermediate moves. Before the fix, the browser started a native
    # image drag here (dragstart -> pointercancel) and the handle stopped moving.
    page.evaluate("window.__evts = []; ['dragstart','pointercancel'].forEach(t => document.querySelector('div.cursor-ew-resize').addEventListener(t, () => window.__evts.push(t)))")
    page.mouse.move(box["x"] + box["width"] * 0.25, box["y"] + box["height"] / 2)
    page.mouse.down()
    page.mouse.move(box["x"] + box["width"] * 0.75, box["y"] + box["height"] / 2, steps=12)
    page.mouse.up()
    check("mouse drag moves the slider (25% -> 75%)", abs(int(slider.input_value()) - 75) <= 1, slider.input_value())
    check("mouse drag does not start a native image drag", page.evaluate("window.__evts") == [], str(page.evaluate("window.__evts")))
    check("slider images are not draggable", page.evaluate("[...document.querySelectorAll('div.cursor-ew-resize img')].every(i => i.draggable === false)"))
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
    page.locator("#pagespeed").scroll_into_view_if_needed()
    page.evaluate("document.getElementById('pagespeed').scrollIntoView()")
    page.wait_for_timeout(400)
    cur_toc = page.locator("nav[aria-label='On this page'] a[aria-current=location]")
    check("Case study: contents list marks the section being read", cur_toc.count() == 1 and cur_toc.get_attribute("href") == "#pagespeed", cur_toc.get_attribute("href") if cur_toc.count() else "none")
    check("Case study: breadcrumb links back to /work", page.locator("nav[aria-label=Breadcrumb] a[href='/work']").count() == 1)
    check("Case study: closing CTA leads to /contact, Upwork kept as a secondary link", page.locator("#links a[href='/contact']").count() == 1 and page.locator("#links a[href*='upwork.com']").count() == 1)
    check("Case study: 'More work' links to /work", page.locator("nav[aria-labelledby=more-work-title] a[href='/work']").count() == 1)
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
    check("sitemap.xml lists 8 pages (Home, Work, About, Contact, 4 case studies)", sm.count("<loc>") == 8 and all(p in sm for p in ["/work<", "/about<", "/contact<", CASE, MORROW, KITALOOP, SLOTWISE]), str(sm.count("<loc>")))
    rb = urllib.request.urlopen(BASE + "/robots.txt").read().decode()
    check("robots.txt allows crawling and names the sitemap", "Allow: /" in rb and "sitemap.xml" in rb)
    check("Open Graph image served", status("/opengraph-image.jpg") == 200)

    check("no console errors (excluding the deliberate 404 requests)", not [e for e in errors if "404" not in e], " | ".join(errors[:3]))
    browser.close()

passed = sum(1 for _, ok, _ in results if ok)
print(f"\n{passed}/{len(results)} checks passed")
sys.exit(0 if passed == len(results) else 1)
