/*
 * Kestrel & Key Global Homes — BEFORE website script.
 * Plain JavaScript (no libraries), written in an older, page-based style on
 * purpose. All features still work: search, gallery, currency display and
 * form validation. Forms are demo-only and do not send or store data.
 */
(function () {
  "use strict";

  var CURRENCY_KEY = "kk_before_currency";
  var IMAGE_PATH = "assets/images/";

  /* ---------- Helpers ---------- */

  // Escape text before it is inserted as HTML (protects against injected markup).
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
  }

  function findListing(id) {
    for (var i = 0; i < LISTINGS.length; i++) {
      if (LISTINGS[i].id === id) return LISTINGS[i];
    }
    return null;
  }

  function getCurrency() {
    var saved = null;
    try { saved = window.localStorage.getItem(CURRENCY_KEY); } catch (e) { /* storage blocked */ }
    return saved && (saved === "LOCAL" || USD_RATES[saved]) ? saved : "LOCAL";
  }

  function setCurrency(code) {
    try { window.localStorage.setItem(CURRENCY_KEY, code); } catch (e) { /* storage blocked */ }
  }

  function formatMoney(amount, code) {
    var rounded = Math.round(amount);
    return code + " " + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // Price in the visitor's chosen currency ("LOCAL" keeps the listing currency).
  function priceText(listing) {
    var target = getCurrency();
    var amount = listing.priceLocal;
    var code = listing.currency;
    if (target !== "LOCAL" && target !== listing.currency) {
      amount = (listing.priceLocal / USD_RATES[listing.currency]) * USD_RATES[target];
      code = target;
    }
    var text = formatMoney(amount, code);
    return listing.status === "rent" ? text + " / month" : text;
  }

  function imageSrc(listing, n) {
    return IMAGE_PATH + listing.photos[n - 1];
  }

  /* ---------- Shared: currency selector in the footer ---------- */

  function initCurrency(onChange) {
    var select = document.getElementById("currency-select");
    if (!select) return;
    select.value = getCurrency();
    select.addEventListener("change", function () {
      setCurrency(select.value);
      if (onChange) onChange();
    });
    var asOf = document.getElementById("rates-as-of");
    if (asOf) asOf.textContent = "Rates as of " + RATES_AS_OF;
  }

  /* ---------- Shared: broken image fallback ---------- */

  document.addEventListener("error", function (event) {
    var img = event.target;
    if (img && img.tagName === "IMG" && !img.getAttribute("data-failed")) {
      img.setAttribute("data-failed", "1");
      img.classList.add("img-missing");
      img.removeAttribute("src");
    }
  }, true);

  /* ---------- Shared: search form country dropdown ---------- */

  function fillCountrySelect(select, selected) {
    if (!select) return;
    var seen = {};
    LISTINGS.forEach(function (l) {
      if (seen[l.country]) return;
      seen[l.country] = true;
      var opt = document.createElement("option");
      opt.value = l.country;
      opt.textContent = l.country;
      if (l.country === selected) opt.selected = true;
      select.appendChild(opt);
    });
  }

  /* ---------- Listing row (used on Home and Listings pages) ---------- */

  function listingRow(l) {
    var url = "property.html?id=" + encodeURIComponent(l.id);
    return (
      '<table class="listing-row" cellpadding="4" cellspacing="0"><tr>' +
        '<td class="listing-thumb"><a href="' + url + '"><img src="' + esc(imageSrc(l, 1)) +
          '" alt="' + esc(l.type + " in " + l.city) + '" width="150" height="110"></a></td>' +
        '<td class="listing-info">' +
          '<a class="listing-title" href="' + url + '">' + esc(l.address) + '</a><br>' +
          '<span class="listing-price">' + esc(priceText(l)) + '</span>' +
          (l.status === "rent" ? ' <span class="tag-rent">FOR RENT</span>' : ' <span class="tag-sale">FOR SALE!!</span>') +
          '<br><span class="listing-meta">Type: ' + esc(l.type) + ' | Beds: ' + esc(l.beds) +
          ' | Baths: ' + esc(l.baths) + ' | Ref: ' + esc(l.id) + '</span><br>' +
          '<a class="more-link" href="' + url + '">More Info &gt;&gt;</a>' +
        '</td>' +
      '</tr></table>'
    );
  }

  /* ---------- Home page ---------- */

  function initHome() {
    fillCountrySelect(document.getElementById("search-country"), "");
    var box = document.getElementById("featured-list");
    function render() {
      box.innerHTML = LISTINGS.slice(0, 6).map(listingRow).join("");
    }
    render();
    initCurrency(render);
  }

  /* ---------- Listings / search results page ---------- */

  function initListings() {
    var q = getParam("q").trim();
    var country = getParam("country");
    var qInput = document.getElementById("search-q");
    if (qInput) qInput.value = q;
    fillCountrySelect(document.getElementById("search-country"), country);

    var box = document.getElementById("results");
    var count = document.getElementById("results-count");

    function render() {
      var needle = q.toLowerCase();
      var matches = LISTINGS.filter(function (l) {
        var inCountry = !country || l.country === country;
        var text = (l.address + " " + l.city + " " + l.region + " " + l.country).toLowerCase();
        return inCountry && (!needle || text.indexOf(needle) !== -1);
      });
      var label = q ? ' for "' + q + '"' : "";
      count.textContent = "Search Results: " + matches.length + " propert" +
        (matches.length === 1 ? "y" : "ies") + " found" + label;
      box.innerHTML = matches.length
        ? matches.map(listingRow).join("")
        : '<p class="no-results">Sorry, no properties matched your search. Please try again.</p>';
    }
    render();
    initCurrency(render);
  }

  /* ---------- Property detail page ---------- */

  function initProperty() {
    var listing = findListing(getParam("id"));
    var box = document.getElementById("property");
    if (!listing) {
      box.innerHTML = '<h2>Property Not Found</h2><p>The property you requested could not be found. ' +
        '<a href="listings.html">Click here to view all properties</a>.</p>';
      initCurrency();
      return;
    }
    document.title = listing.address + " - Kestrel & Key Global Homes";

    var thumbs = "";
    for (var n = 1; n <= 3; n++) {
      thumbs += '<a href="#" class="thumb" data-src="' + esc(imageSrc(listing, n)) + '">' +
        '<img src="' + esc(imageSrc(listing, n)) + '" alt="Photo ' + n + ' of ' + esc(listing.address) +
        '" width="90" height="66"></a>';
    }

    box.innerHTML =
      '<h2 class="prop-heading">' + esc(listing.address) + '</h2>' +
      '<table class="prop-top" cellpadding="6" cellspacing="0"><tr>' +
        '<td class="prop-gallery">' +
          '<img id="main-photo" src="' + esc(imageSrc(listing, 1)) + '" alt="Main photo of ' +
            esc(listing.address) + '" width="420" height="300"><br>' +
          '<div class="thumbs">' + thumbs + '</div>' +
          '<small>Click a small picture to see it bigger</small>' +
        '</td>' +
        '<td class="prop-side">' +
          '<div class="prop-price" id="prop-price">' + esc(priceText(listing)) + '</div>' +
          '<table class="facts" border="1" cellpadding="3" cellspacing="0">' +
            '<tr><td>Ref No.</td><td>' + esc(listing.id) + '</td></tr>' +
            '<tr><td>Type</td><td>' + esc(listing.type) + '</td></tr>' +
            '<tr><td>Bedrooms</td><td>' + esc(listing.beds) + '</td></tr>' +
            '<tr><td>Bathrooms</td><td>' + esc(listing.baths) + '</td></tr>' +
            '<tr><td>Built-up</td><td>' + esc(listing.builtSqft) + ' sq ft</td></tr>' +
            '<tr><td>Agent</td><td>' + esc(listing.agent) + '</td></tr>' +
          '</table>' +
          '<p><a href="#enquiry" class="btn-old">ENQUIRE NOW!!!</a></p>' +
        '</td>' +
      '</tr></table>' +
      '<h3>Description</h3>' +
      '<p class="prop-desc">' + esc(listing.description) + ' Tenure: ' + esc(listing.tenure) +
        '. Year built: ' + esc(listing.year) + '.' +
        (listing.landSqft ? ' Land size approx ' + esc(listing.landSqft) + ' sq ft.' : '') +
        ' Location: ' + esc(listing.city + ", " + listing.region + ", " + listing.country) +
        '. Call or email our office today for more details or to arrange a viewing!!</p>';

    // Gallery: clicking a thumbnail swaps the main photo.
    var main = document.getElementById("main-photo");
    Array.prototype.forEach.call(box.querySelectorAll(".thumb"), function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        main.removeAttribute("data-failed");
        main.classList.remove("img-missing");
        main.src = a.getAttribute("data-src");
      });
    });

    var refField = document.getElementById("enquiry-ref");
    if (refField) refField.value = listing.id;

    initCurrency(function () {
      document.getElementById("prop-price").textContent = priceText(listing);
    });
    initForm("enquiry-form");
  }

  /* ---------- Forms (demo only — nothing is sent or stored) ---------- */

  function initForm(formId) {
    var form = document.getElementById(formId);
    if (!form) return;
    var errorBox = form.querySelector(".form-errors");
    var success = document.getElementById(formId + "-success");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var phone = form.elements.phone ? form.elements.phone.value.trim() : "";
      var message = form.elements.message.value.trim();
      var errors = [];

      if (name.length < 2) errors.push("Please enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("Please enter a valid email address.");
      if (phone && !/^[+()\d\s-]{6,20}$/.test(phone)) errors.push("Phone number can only contain numbers, spaces, +, - and brackets.");
      if (message.length < 10) errors.push("Please enter a message (at least 10 characters).");

      if (errors.length) {
        errorBox.innerHTML = "<b>ERROR!</b><br>" + errors.map(esc).join("<br>");
        errorBox.style.display = "block";
        return;
      }
      errorBox.style.display = "none";
      form.style.display = "none";
      success.style.display = "block";
    });
  }

  /* ---------- Simple pages (About, Contact) ---------- */

  function initSimple() {
    initCurrency();
    initForm("contact-form");
  }

  /* ---------- Start ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "home") initHome();
    else if (page === "listings") initListings();
    else if (page === "property") initProperty();
    else initSimple();
  });
})();
