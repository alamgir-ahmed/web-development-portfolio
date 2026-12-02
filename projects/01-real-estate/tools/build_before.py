"""Generates the static HTML pages of the BEFORE website from one shared template.
Run: python3 build_before.py <before-folder>
The generated .html files are plain static files (no build step needed to deploy)."""
import sys, pathlib

OUT = pathlib.Path(sys.argv[1])

NOTICE = (
    '<div class="concept-notice" role="note"><strong>Conceptual portfolio demo:</strong> '
    'this is a fictional "before" website created by Alamgir Ahmed for a redesign case study. '
    'Kestrel &amp; Key Global Homes is not a real company, and all listings are fictional.</div>'
)

NAV = [("index.html", "Home", "home"), ("listings.html", "Properties", "listings"),
       ("listings.html?country=Malaysia", "Malaysia", ""), ("listings.html?country=Portugal", "Portugal", ""),
       ("about.html", "About Us", "about"), ("contact.html", "Contact Us", "contact")]

SIDEBAR = """
      <div class="box">
        <div class="box-title">Quick Search</div>
        <div class="box-body">
          <form action="listings.html" method="get">
            <label for="side-q">Location:</label><br>
            <input type="text" id="side-q" name="q" size="18"><br><br>
            <button type="submit">GO &gt;&gt;</button>
          </form>
        </div>
      </div>
      <div class="box">
        <div class="box-title">*** HOT DEALS ***</div>
        <div class="box-body">
          <span class="hot">NEW!</span> <a href="property.html?id=KK-TH-201">Pool villa in Phuket</a><br><br>
          <span class="hot">NEW!</span> <a href="property.html?id=KK-PT-303">Restored townhouse in Porto</a><br><br>
          <span class="hot">NEW!</span> <a href="property.html?id=KK-NZ-502">Lake view home, Queenstown</a>
        </div>
      </div>
      <div class="box">
        <div class="box-title">Useful Links</div>
        <div class="box-body">
          &raquo; <a href="listings.html">All Properties</a><br>
          &raquo; <a href="listings.html?country=Thailand">Thailand Properties</a><br>
          &raquo; <a href="listings.html?country=Mexico">Mexico Properties</a><br>
          &raquo; <a href="listings.html?country=New%20Zealand">New Zealand Properties</a><br>
          &raquo; <a href="about.html">About Our Company</a><br>
          &raquo; <a href="contact.html">Contact Our Office</a>
        </div>
      </div>
      <div class="box">
        <div class="box-title">Did You Know?</div>
        <div class="box-body">Rules for foreign buyers are different in every country. Contact our office to find out more before you buy!!</div>
      </div>"""

FOOTER = """
    <div id="footer">
      <a href="index.html">Home</a> | <a href="listings.html">Properties</a> | <a href="about.html">About Us</a> |
      <a href="contact.html">Contact Us</a><br>
      <label for="currency-select">Show prices in:</label>
      <select id="currency-select">
        <option value="LOCAL">Local currency</option>
        <option value="USD">USD</option><option value="MYR">MYR</option><option value="THB">THB</option>
        <option value="EUR">EUR</option><option value="MXN">MXN</option><option value="NZD">NZD</option>
      </select>
      <span id="rates-as-of"></span><br>
      Copyright &copy; 2026 Kestrel &amp; Key Global Homes (fictional business). All Rights Reserved.<br>
      Best viewed in a 1024x768 screen resolution.
    </div>"""


def page(filename, title, page_id, content):
    active = ' class="active"'
    nav = "".join(
        f'<a href="{href}"{active if pid and pid == page_id else ""}>{label}</a>'
        for href, label, pid in NAV
    )
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>{title}</title>
  <meta name="keywords" content="property, real estate, overseas property, Malaysia, Thailand, Portugal, Mexico, New Zealand, buy, rent, villa, condo">
  <meta name="description" content="Kestrel &amp; Key Global Homes - fictional conceptual BEFORE website for a portfolio case study.">
  <meta name="robots" content="noindex">
  <link rel="stylesheet" href="css/style.css">
</head>
<body data-page="{page_id}">
  {NOTICE}
  <div id="wrapper">
    <div id="header">
      <a id="logo" href="index.html">Kestrel &amp; Key<small>Global Homes - Your Key To Property Worldwide!!</small></a>
      <div id="header-contact">
        Email: <a href="mailto:hello@kestrelandkey.example">hello@kestrelandkey.example</a><br>
        Office Hours: Mon - Fri 9am - 6pm (Malaysia Time)
      </div>
    </div>
    <div id="nav">{nav}</div>
    <div id="ticker"><span>*** NEW!! Sea view apartments in Penang now available *** Ask us about villas in Portugal and Mexico *** Our office is closed on public holidays *** Rental homes in Chiang Mai and Wellington *** Call us today!! ***</span></div>
    <div id="columns">
      <div id="sidebar">{SIDEBAR}
      </div>
      <div id="content">
{content}
      </div>
    </div>{FOOTER}
  </div>
  <script src="js/listings.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
"""
    (OUT / filename).write_text(html, encoding="utf-8")


SEARCH_FORM = """        <form class="search-form" action="listings.html" method="get">
          <b>SEARCH PROPERTY:</b>
          <label for="search-q">Location</label>
          <input type="text" id="search-q" name="q" size="25">
          <label for="search-country">Country</label>
          <select id="search-country" name="country"><option value="">-- All Countries --</option></select>
          <button type="submit">SEARCH</button>
        </form>"""


def contact_form(form_id, heading, with_ref=False):
    ref = ('<input type="hidden" id="enquiry-ref" name="ref" value="">' if with_ref else "")
    interest = "" if with_ref else """
            <tr><td><label for="contact-country">Country of interest:</label></td><td>
              <select id="contact-country" name="country">
                <option>Malaysia</option><option>Thailand</option><option>Portugal</option>
                <option>Mexico</option><option>New Zealand</option><option>Not sure yet</option>
              </select></td></tr>"""
    p = form_id.split("-")[0]
    return f"""        <h3 id="{'enquiry' if with_ref else 'contact'}">{heading}</h3>
        <form id="{form_id}" class="old-form" novalidate>
          <div class="form-errors" role="alert"></div>
          {ref}
          <table>
            <tr><td><label for="{p}-name">Your Name: *</label></td><td><input type="text" id="{p}-name" name="name"></td></tr>
            <tr><td><label for="{p}-email">Email: *</label></td><td><input type="email" id="{p}-email" name="email"></td></tr>
            <tr><td><label for="{p}-phone">Phone:</label></td><td><input type="text" id="{p}-phone" name="phone"></td></tr>{interest}
            <tr><td><label for="{p}-message">Message: *</label></td><td><textarea id="{p}-message" name="message"></textarea></td></tr>
            <tr><td></td><td><button type="submit">SUBMIT</button> <small>* required fields</small></td></tr>
          </table>
        </form>
        <div class="form-success" id="{form_id}-success" role="status">
          Thank you! Your message has been received.<br>
          <small>Demo only: this fictional website does not send or store any messages.</small>
        </div>"""


page("index.html", "Kestrel & Key Global Homes - Overseas Property For Sale and Rent", "home", f"""
        <div id="banner"><div id="banner-text">Welcome To Kestrel &amp; Key Global Homes!!<span>Property in Malaysia * Thailand * Portugal * Mexico * New Zealand</span></div></div>
{SEARCH_FORM}
        <h2>Welcome to our website</h2>
        <p>Kestrel &amp; Key Global Homes is an agency helping international buyers to find property overseas. We have homes, villas, condominiums and apartments for sale and for rent in many countries. Please use the search box or browse our latest properties below. If you have any questions, please do not hesitate to contact our friendly office staff by email.</p>
        <h3>Latest Properties</h3>
        <div id="featured-list"></div>
        <p><a href="listings.html" class="btn-old">VIEW ALL PROPERTIES &gt;&gt;</a></p>""")

page("listings.html", "Properties - Kestrel & Key Global Homes", "listings", f"""
        <h2>Our Properties</h2>
{SEARCH_FORM}
        <div id="results-count" aria-live="polite"></div>
        <div id="results"></div>""")

page("property.html", "Property Details - Kestrel & Key Global Homes", "property", f"""
        <p><a href="listings.html">&lt;&lt; Back to Properties</a></p>
        <div id="property"></div>
{contact_form("enquiry-form", "Send An Enquiry About This Property", with_ref=True)}""")

page("about.html", "About Us - Kestrel & Key Global Homes", "about", """
        <h2>About Us</h2>
        <p><b>Kestrel &amp; Key Global Homes</b> is a fictional property agency created for a portfolio case study. In this story, the agency helps people from around the world to buy or rent homes in Malaysia, Thailand, Portugal, Mexico and New Zealand.</p>
        <h3>Our Services</h3>
        <ul>
          <li>Property for sale and for rent in five countries</li>
          <li>Help with viewings, including video calls</li>
          <li>Introductions to local lawyers and banks</li>
          <li>Information about the rules for foreign buyers</li>
        </ul>
        <h3>Our Agents</h3>
        <table border="1" cellpadding="4" cellspacing="0">
          <tr><th>Country</th><th>Agents</th></tr>
          <tr><td>Malaysia</td><td>Farah Idris, Daniel Tan</td></tr>
          <tr><td>Thailand</td><td>Narin Somchai, Ploy Wattana</td></tr>
          <tr><td>Portugal</td><td>In&ecirc;s Carvalho, Miguel Sousa</td></tr>
          <tr><td>Mexico</td><td>Luc&iacute;a Herrera, Carlos Mendoza</td></tr>
          <tr><td>New Zealand</td><td>Hannah Clarke, James Walker</td></tr>
        </table>
        <p><i>All agent names are fictional.</i></p>""")

page("contact.html", "Contact Us - Kestrel & Key Global Homes", "contact", f"""
        <h2>Contact Us</h2>
        <p>Please fill in the form below and our staff will reply as soon as possible. You can also email us at <a href="mailto:hello@kestrelandkey.example">hello@kestrelandkey.example</a>.</p>
        <p><b>Office Hours:</b> Monday to Friday, 9am to 6pm (Malaysia Time). Closed on weekends and public holidays.</p>
{contact_form("contact-form", "Contact Form")}""")

print("Generated pages in", OUT)
