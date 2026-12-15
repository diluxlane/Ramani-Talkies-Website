/* Ramani Talkies — motion layer
   The original site's behaviour, reproduced: CSS transitions for every hover and
   control, IntersectionObserver for the small fade-up on scroll, a slow linear
   marquee, and Lenis for smooth scrolling. No scroll choreography of our own.
   Everything falls back to plain static content without JS or with reduced motion. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;

  /* ------------------------------------------------------------ smooth scroll */
  var lenis = null;
  if (!reduce && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true, touchMultiplier: 1.6 });
    var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (!id || id === "#") return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -8, duration: 1.15 });
      });
    });
  }
  root.classList.add("js");

  /* ------------------------------------------------------- reveal on scroll */
  var reveals = document.querySelectorAll("[data-reveal], [data-reveal-group] > *, .bts, .stat");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }
  document.querySelectorAll("[data-split], [data-clip]").forEach(function (el) { el.classList.add("is-in"); });

  /* ------------------------------------------------------------------ marquee */
  var track = document.querySelector("[data-marquee]");
  if (track && !reduce) {
    var shift = 0;
    var speed = 0.35; /* px per frame, the slow drift the original uses */
    var half = 0;
    var measure = function () { half = track.scrollWidth / 2; };
    measure();
    window.addEventListener("resize", measure);
    var step = function () {
      shift -= speed;
      if (half && -shift >= half) shift += half;
      track.style.transform = "translate3d(" + shift + "px,0,0)";
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------------------- nav */
  var nav = document.querySelector(".nav");
  var lastY = 0;
  var onScroll = function (y) {
    if (!nav) return;
    nav.classList.toggle("is-solid", y > 60);
    nav.classList.toggle("is-hidden", y > 320 && y > lastY);
    lastY = y;
  };
  window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });

  /* ------------------------------------------------------------- mobile sheet */
  var toggle = document.querySelector(".nav-toggle");
  var sheet = document.getElementById("menu-sheet");
  var sheetClose = sheet ? sheet.querySelector(".sheet-close") : null;
  var setSheet = function (open) {
    if (!sheet || !toggle) return;
    sheet.classList.toggle("is-open", open);
    sheet.setAttribute("aria-hidden", open ? "false" : "true");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  if (toggle) toggle.addEventListener("click", function () { setSheet(!sheet.classList.contains("is-open")); });
  if (sheetClose) sheetClose.addEventListener("click", function () { setSheet(false); });
  if (sheet) sheet.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setSheet(false); }); });

  /* ------------------------------------------------------------------- tabs */
  var tabs = document.querySelectorAll(".service-list button");
  var panels = document.querySelectorAll(".service-panel");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.setAttribute("aria-selected", t === tab ? "true" : "false"); });
      panels.forEach(function (p) { p.hidden = p.id !== tab.getAttribute("aria-controls"); });
    });
  });

  /* ------------------------------------------------------------ testimonials */
  var quotes = [
    { text: "Ramani Talkies transformed our vision into a cinematic masterpiece. Their attention to detail and creative expertise is unmatched.", name: "Sarah Johnson", role: "Founder of Lumina Works" },
    { text: "We arrived with a rough idea for a launch film. They left us with something we still run two years later.", name: "Ayesha Raman", role: "Founder at Verdant House" },
    { text: "Every cut, every frame, every note of the mix was considered. It is the calmest shoot we have ever run.", name: "Daniel Reyes", role: "Brand Director, Northlight" }
  ];
  var qi = 0;
  var qText = document.querySelector("[data-quote-text]");
  var qName = document.querySelector("[data-quote-name]");
  var qRole = document.querySelector("[data-quote-role]");
  var qLive = document.querySelector("[data-quote-live]");
  function paintQuote() {
    if (!qText) return;
    qText.textContent = quotes[qi].text;
    qName.textContent = quotes[qi].name;
    qRole.textContent = quotes[qi].role;
    if (qLive) qLive.textContent = quotes[qi].name + ", " + quotes[qi].role;
  }
  var prev = document.querySelector(".testi-prev");
  var next = document.querySelector(".testi-next");
  if (prev) prev.addEventListener("click", function () { qi = (qi - 1 + quotes.length) % quotes.length; paintQuote(); });
  if (next) next.addEventListener("click", function () { qi = (qi + 1) % quotes.length; paintQuote(); });

  /* ------------------------------------------------------------ credits card */
  var dialog = document.getElementById("credits-dialog");
  var openers = document.querySelectorAll("[data-credits-open]");
  var closer = dialog ? dialog.querySelector(".dialog-close") : null;
  function openDialog() {
    if (!dialog) return;
    dialog.classList.add("is-open");
    dialog.setAttribute("aria-hidden", "false");
    if (closer) closer.focus();
  }
  function closeDialog() {
    if (!dialog) return;
    dialog.classList.remove("is-open");
    dialog.setAttribute("aria-hidden", "true");
  }
  openers.forEach(function (b) { b.addEventListener("click", openDialog); });
  if (closer) closer.addEventListener("click", closeDialog);
  if (dialog) dialog.addEventListener("click", function (e) { if (e.target === dialog) closeDialog(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDialog(); });

  /* ---------------------------------------------------------------- newsletter */
  var form = document.querySelector(".news-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      var input = form.querySelector("input");
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
      note.textContent = ok ? "Thanks. This concept site does not store addresses." : "Enter a valid email address to continue.";
      if (ok) input.value = "";
    });
  }
})();
