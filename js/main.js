/* =========================================================
   Concrete Surface Pros — Home page interactions
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     CONFIG — edit pricing and blends here
     Prices are per square foot (low, high).
     Garage flake ($4–$6) comes from the client's current site.
     Every other number is an estimate: confirm with the client.
  --------------------------------------------------------- */
  var PRICING = {
    finishes: {
      flake:    { low: 4.0, high: 6.0 },
      metallic: { low: 6.5, high: 9.5 },
      quartz:   { low: 5.0, high: 7.5 },
      solid:    { low: 3.5, high: 5.0 }
    },
    typeFactor: { garage: 1, pool: 1.1, patio: 1.05, commercial: 0.9 },
    largeAreaDiscount: { over: 1500, factor: 0.9 },
    addons: {
      cracks:   { low: 250, high: 600 },              // flat
      stem:     { low: 300, high: 550 },              // flat
      antislip: { low: 0.25, high: 0.5, perSqft: true }
    },
    minimum: 1000
  };

  // Quote form step 2 size options per project type
  var SIZE_OPTIONS = {
    garage:     [["1-car", "1-car garage"], ["2-car", "2-car garage"], ["3-car+", "3-car+ garage"], ["Not sure", "Not sure"]],
    pool:       [["Small", "Pool deck under 400 sq ft"], ["Medium", "Pool deck 400-800 sq ft"], ["Large", "Pool deck 800+ sq ft"], ["Not sure", "Not sure"]],
    patio:      [["Small", "Patio under 200 sq ft"], ["Medium", "Patio 200-400 sq ft"], ["Large", "Patio 400+ sq ft"], ["Not sure", "Not sure"]],
    commercial: [["Under 1,500 sq ft", "Under 1,500 sq ft"], ["1,500-5,000 sq ft", "1,500-5,000 sq ft"], ["5,000+ sq ft", "5,000+ sq ft"], ["Not sure", "Not sure"]]
  };

  var BLENDS = [
    { name: "Graphite Storm", base: "#3a3d42", flakes: ["#16171a", "#5f636a", "#a3a8ae", "#e4e5e6", "#2b2d31"] },
    { name: "Harbor Fog",     base: "#8c9095", flakes: ["#ffffff", "#565a5f", "#b9bdc2", "#2a2c2f", "#d8dadc"] },
    { name: "Saddle Ridge",   base: "#8a7a66", flakes: ["#43352a", "#c8b597", "#f1e9d6", "#6c5843", "#a08a6c"] },
    { name: "Midnight Ember", base: "#1e1f22", flakes: ["#050505", "#b4471b", "#e07b3d", "#5b5e63", "#8e9196"] },
    { name: "Glacier",        base: "#d8dbdf", flakes: ["#ffffff", "#9aa1a8", "#5d6670", "#c5d1da", "#7e8790"] },
    { name: "Coastal Slate",  base: "#4e5c67", flakes: ["#202d36", "#8ea2b0", "#dde6eb", "#6c7e8b", "#b7c4cd"] }
  ];

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var money = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };

  /* ---------- Dynamic bits ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header: scrolled state + mobile CTA ---------- */
  var header = $("#header");
  var mobileCta = $("#mobileCta");
  var hero = $(".hero");
  var contact = $("#contact");
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    if (mobileCta && hero) {
      var pastHero = y > hero.offsetHeight * 0.6;
      var atContact = contact && contact.getBoundingClientRect().top < window.innerHeight * 0.6 && contact.getBoundingClientRect().bottom > 0;
      mobileCta.classList.toggle("is-visible", pastHero && !atContact);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var navToggle = $("#navToggle");
  var nav = $("#nav");
  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }
  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", closeNav); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = $$(".reveal", el.parentElement);
          var idx = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = Math.min(idx * 80, 320) + "ms";
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Count-up stats ---------- */
  var counters = $$("[data-count]");
  function runCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (reduceMotion) { el.textContent = target.toLocaleString("en-US", { minimumFractionDigits: decimals }); return; }
    var start = performance.now();
    var dur = 1400;
    (function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(runCount);
  }

  /* ---------- Form helpers ---------- */
  function digits(v) { return (v || "").replace(/\D/g, ""); }
  function formatPhone(v) {
    var d = digits(v).slice(0, 10);
    if (d.length > 6) return "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
    if (d.length > 3) return "(" + d.slice(0, 3) + ") " + d.slice(3);
    if (d.length > 0) return "(" + d;
    return "";
  }
  $$('input[type="tel"]').forEach(function (input) {
    input.addEventListener("input", function () {
      var atEnd = input.selectionStart === input.value.length;
      input.value = formatPhone(input.value);
      if (atEnd) input.setSelectionRange(input.value.length, input.value.length);
    });
  });
  $$('input[name="zip"]').forEach(function (input) {
    input.addEventListener("input", function () { input.value = digits(input.value).slice(0, 5); });
  });

  var validators = {
    name: function (v) { return v.trim().length >= 2; },
    phone: function (v) { return digits(v).length === 10; },
    zip: function (v) { return /^\d{5}$/.test(v.trim()); },
    email: function (v) { return v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    project: function (v) { return v !== ""; }
  };

  function setFieldError(form, name, hasError) {
    var input = form.elements[name];
    if (!input) return;
    var field = (input.closest ? input.closest(".field") : null);
    var err = $('[data-error-for="' + name + '"]', form);
    if (field) field.classList.toggle("has-error", hasError);
    else if (err) err.classList.toggle("is-visible", hasError);
    if (input.setAttribute && !input.length) input.setAttribute("aria-invalid", hasError ? "true" : "false");
  }

  function validateFields(form, names) {
    var firstBad = null;
    names.forEach(function (name) {
      var el = form.elements[name];
      if (!el) return;
      var value = el.value || "";
      var ok = validators[name] ? validators[name](value) : value !== "";
      setFieldError(form, name, !ok);
      if (!ok && !firstBad) firstBad = el.length ? el[0] : el;
    });
    if (firstBad && firstBad.focus) firstBad.focus();
    return !firstBad;
  }

  // Clear an error as soon as the user fixes it
  $$("form").forEach(function (form) {
    form.addEventListener("input", function (e) {
      var name = e.target.name;
      if (!name) return;
      var el = form.elements[name];
      var value = el.value || "";
      if (validators[name] ? validators[name](value) : value !== "") setFieldError(form, name, false);
    });
  });

  function firstName(form) {
    var n = (form.elements.name && form.elements.name.value || "").trim().split(/\s+/)[0];
    return n ? ", " + n : "";
  }

  /* Hook for a real backend (CRM, Zapier, Formspree...).
     Replace the body of this function with a fetch() to the client's endpoint. */
  function sendLead(data) {
    if (window.dataLayer) window.dataLayer.push({ event: "lead_submit", form: data.source });
    return Promise.resolve();
  }

  function formData(form) {
    var obj = {};
    $$("input, select, textarea", form).forEach(function (el) {
      if (!el.name) return;
      if ((el.type === "radio" || el.type === "checkbox") && !el.checked) return;
      obj[el.name] = el.value;
    });
    return obj;
  }

  /* ---------- Multi-step quote form ---------- */
  var quoteForm = $("#quoteForm");
  if (quoteForm) {
    var steps = $$(".step", quoteForm);
    var current = 0;
    var btnNext = $("#quoteNext");
    var btnBack = $("#quoteBack");
    var btnSubmit = $("#quoteSubmit");
    var bar = $("#quoteProgress");
    var label = $("#quoteStepLabel");

    var radioRequired = { 0: ["project"], 1: ["size", "timeline"] };

    function showStep(i) {
      current = i;
      steps.forEach(function (s, idx) { s.classList.toggle("is-active", idx === i); });
      btnBack.hidden = i === 0;
      btnNext.hidden = i === steps.length - 1;
      btnSubmit.hidden = i !== steps.length - 1;
      bar.style.width = ((i + 1) / steps.length * 100) + "%";
      label.textContent = "Step " + (i + 1) + " of " + steps.length;
    }

    function validateRadios(names) {
      var ok = true;
      names.forEach(function (name) {
        var checked = quoteForm.querySelector('input[name="' + name + '"]:checked');
        var err = $('[data-error-for="' + name + '"]', quoteForm);
        if (err) err.classList.toggle("is-visible", !checked);
        if (!checked) ok = false;
      });
      return ok;
    }

    btnNext.addEventListener("click", function () {
      if (!validateRadios(radioRequired[current] || [])) return;
      showStep(current + 1);
      var firstInput = $("input:not([type=radio])", steps[current]);
      if (firstInput && window.innerWidth > 720) firstInput.focus({ preventScroll: true });
    });
    btnBack.addEventListener("click", function () { showStep(current - 1); });

    // Size options follow the project type
    var sizeChips = $$("#sizeChips .chip");
    function setSizeOptions(type) {
      var opts = SIZE_OPTIONS[type] || SIZE_OPTIONS.garage;
      sizeChips.forEach(function (chip, i) {
        var input = $("input", chip);
        input.value = opts[i][1];
        input.checked = false;
        $("span", chip).textContent = opts[i][0];
      });
    }

    // Auto-advance when the first step tile is picked
    $$('input[name="project"]', quoteForm).forEach(function (r) {
      r.addEventListener("change", function () {
        var err = $('[data-error-for="project"]', quoteForm);
        if (err) err.classList.remove("is-visible");
        setSizeOptions(r.value);
        setTimeout(function () { if (current === 0) showStep(1); }, 220);
      });
    });
    $$('input[name="size"], input[name="timeline"]', quoteForm).forEach(function (r) {
      r.addEventListener("change", function () {
        var err = $('[data-error-for="' + r.name + '"]', quoteForm);
        if (err) err.classList.remove("is-visible");
      });
    });

    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (current !== steps.length - 1) { btnNext.click(); return; }
      if (!validateFields(quoteForm, ["name", "phone", "zip", "email"])) return;
      var data = formData(quoteForm); data.source = "hero-quote";
      btnSubmit.disabled = true;
      sendLead(data).then(function () {
        var success = $("#quoteSuccess");
        $("[data-success-name]", success).textContent = firstName(quoteForm);
        quoteForm.hidden = true;
        $(".quote-card__head .progress").hidden = true;
        label.hidden = true;
        success.hidden = false;
        success.focus();
      });
    });

    showStep(0);
  }

  /* ---------- Service card "Get a Quote" picks the project in the quote form ---------- */
  $$("[data-quote-project]").forEach(function (link) {
    link.addEventListener("click", function () {
      var radio = quoteForm && quoteForm.querySelector('input[name="project"][value="' + link.dataset.quoteProject + '"]');
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event("change", { bubbles: true })); }
    });
  });

  /* ---------- Contact form ---------- */
  var contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateFields(contactForm, ["name", "phone", "email", "zip", "project"])) return;
      var data = formData(contactForm); data.source = "contact";
      sendLead(data).then(function () {
        var success = $("#contactSuccess");
        $("[data-success-name]", success).textContent = firstName(contactForm);
        contactForm.hidden = true;
        success.hidden = false;
        success.focus();
      });
    });
  }

  /* ---------- Cost estimator ---------- */
  var estForm = $("#estimatorForm");
  if (estForm) {
    var range = $("#esize");
    var sizeOut = $("#esizeOut");
    var presetBtns = $$("#sizePresets button");
    var lowEl = $("#estLow"), highEl = $("#estHigh");
    var priceWrap = $(".estimator__price");
    var lastLow = null;

    function roundTo(n, step) { return Math.round(n / step) * step; }

    function calc() {
      var type = estForm.querySelector('input[name="etype"]:checked').value;
      var finish = estForm.querySelector('input[name="efinish"]:checked').value;
      var sqft = parseInt(range.value, 10);
      var f = PRICING.finishes[finish];
      var factor = PRICING.typeFactor[type] || 1;
      if (sqft > PRICING.largeAreaDiscount.over) factor *= PRICING.largeAreaDiscount.factor;

      var low = sqft * f.low * factor;
      var high = sqft * f.high * factor;

      $$('input[name="addon"]:checked', estForm).forEach(function (a) {
        var ad = PRICING.addons[a.value];
        low += ad.perSqft ? ad.low * sqft : ad.low;
        high += ad.perSqft ? ad.high * sqft : ad.high;
      });

      low = Math.max(PRICING.minimum, roundTo(low, 50));
      high = Math.max(low + 300, roundTo(high, 50));

      lowEl.textContent = money(low);
      highEl.textContent = money(high);

      if (lastLow !== null && lastLow !== low && !reduceMotion) {
        priceWrap.classList.remove("flash"); void priceWrap.offsetWidth; priceWrap.classList.add("flash");
      }
      lastLow = low;

      sizeOut.textContent = sqft.toLocaleString("en-US") + " sq ft";
      var pct = (sqft - range.min) / (range.max - range.min) * 100;
      range.style.setProperty("--fill", pct + "%");
      presetBtns.forEach(function (b) { b.classList.toggle("is-active", parseInt(b.dataset.size, 10) === sqft); });

      return { type: type, finish: finish, sqft: sqft, low: low, high: high };
    }

    estForm.addEventListener("input", calc);
    estForm.addEventListener("change", calc);
    presetBtns.forEach(function (b) {
      b.addEventListener("click", function () { range.value = b.dataset.size; calc(); });
    });

    // Update the size presets to suit the project type
    var presetSets = {
      garage:     [["1-car", 250], ["2-car", 450], ["3-car", 650], ["4-car", 850]],
      pool:       [["Small", 300], ["Medium", 600], ["Large", 900], ["X-large", 1200]],
      patio:      [["Small", 150], ["Medium", 300], ["Large", 500], ["X-large", 800]],
      commercial: [["1,500", 1500], ["2,500", 2500], ["3,500", 3500], ["5,000", 5000]]
    };
    var defaults = { garage: 450, pool: 600, patio: 300, commercial: 2500 };
    $$('input[name="etype"]', estForm).forEach(function (r) {
      r.addEventListener("change", function () {
        var set = presetSets[r.value];
        presetBtns.forEach(function (b, i) {
          b.textContent = r.value === "commercial" ? set[i][0] + " sq ft" : set[i][0];
          b.dataset.size = set[i][1];
        });
        range.value = defaults[r.value];
        calc();
      });
    });

    // "Lock in my exact price" carries the estimate into the contact form
    var estCta = $("#estimateCta");
    estCta.addEventListener("click", function () {
      var r = calc();
      if (!contactForm) return;
      var sel = contactForm.elements.project;
      if (sel) sel.value = r.type;
      var msg = contactForm.elements.message;
      if (msg && !msg.value) {
        msg.value = "Online estimate: " + r.sqft + " sq ft " + r.type + ", " + r.finish + " finish (" + money(r.low) + "–" + money(r.high) + ").";
      }
      setTimeout(function () { var n = $("#c-name"); if (n) n.focus({ preventScroll: true }); }, 600);
    });

    calc();
  }

  /* ---------- Flake blend preview ---------- */
  function seeded(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function drawFlake(canvas, blend, density, scale) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width, h = canvas.height;
    var rand = seeded(1337);
    ctx.fillStyle = blend.base;
    ctx.fillRect(0, 0, w, h);
    var count = Math.round(w * h * density);
    for (var i = 0; i < count; i++) {
      var x = rand() * w, y = rand() * h;
      var size = (2 + rand() * 6) * scale;
      var sides = 4 + Math.floor(rand() * 3);
      var rot = rand() * Math.PI * 2;
      ctx.fillStyle = blend.flakes[Math.floor(rand() * blend.flakes.length)];
      ctx.beginPath();
      for (var s = 0; s < sides; s++) {
        var a = rot + (s / sides) * Math.PI * 2;
        var r = size * (0.55 + rand() * 0.6);
        var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.8;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
  }

  var flakeCanvas = $("#flakeCanvas");
  var swatchWrap = $("#swatches");
  if (flakeCanvas && swatchWrap) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    flakeCanvas.width = 720 * dpr;
    flakeCanvas.height = 540 * dpr;
    var blendName = $("#blendName");

    function selectBlend(i) {
      drawFlake(flakeCanvas, BLENDS[i], 0.012 / dpr, 1.15 * dpr);
      blendName.textContent = BLENDS[i].name;
    }

    BLENDS.forEach(function (b, i) {
      var label = document.createElement("label");
      label.className = "swatch";
      label.innerHTML = '<input type="radio" name="blend" value="' + i + '"' + (i === 0 ? " checked" : "") + '><canvas width="220" height="138" aria-hidden="true"></canvas><span>' + b.name + "</span>";
      swatchWrap.appendChild(label);
      drawFlake($("canvas", label), b, 0.03, 0.7);
      $("input", label).addEventListener("change", function () { selectBlend(i); });
    });
    selectBlend(0);
  }

  /* ---------- FAQ: one open at a time ---------- */
  var faqs = $$(".faq-item");
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
