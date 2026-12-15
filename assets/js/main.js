/* Ramani Talkies — motion layer
   Toolkit rows used: Smooth scroll (Lenis), Loader/intro reveal, Text reveal,
   Scroll reveal, Clip-path reveal, Parallax, Marquee, Counter, Carousel, Hover.
   Everything degrades to static content if a library is missing or the visitor
   asks for reduced motion. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = typeof window.gsap !== "undefined";
  var hasST = typeof window.ScrollTrigger !== "undefined";

  if (!hasGSAP || !hasST || reduce) {
    document.body.classList.add("intro-in");
    root.classList.remove("js");
    document.querySelectorAll("[data-split]").forEach(function (el) { el.style.opacity = 1; });
    document.querySelectorAll("[data-reveal],[data-clip],[data-reveal-group] > *").forEach(function (el) {
      el.style.opacity = 1;
    });
    initStatic();
    return;
  }

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------------------------------------------------------- smooth scroll */
  var lenis = null;
  if (typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true, touchMultiplier: 1.6 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function scrollToTarget(target) {
    if (lenis) {
      lenis.scrollTo(target, { offset: -8, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ------------------------------------------------------------ text split */
  function word(text) {
    var w = document.createElement("span");
    w.className = "w";
    var i = document.createElement("span");
    i.className = "wi";
    i.textContent = text;
    w.appendChild(i);
    return w;
  }

  function split(el) {
    var nodes = Array.prototype.slice.call(el.childNodes);
    el.textContent = "";
    nodes.forEach(function (node) {
      var text = (node.textContent || "").replace(/\s+/g, " ").trim();
      if (!text) return;
      var line = document.createElement("span");
      line.className = "ln";
      text.split(" ").forEach(function (t) { line.appendChild(word(t)); });
      el.appendChild(line);
    });
    return el.querySelectorAll(".wi");
  }

  var splitTargets = [];
  document.querySelectorAll("[data-split]").forEach(function (el) {
    var words = split(el);
    splitTargets.push({ el: el, words: words });
    gsap.set(words, { yPercent: 112 });
    gsap.set(el, { opacity: 1 });
  });

  /* ------------------------------------------------------------------ hero */
  var hero = document.querySelector(".hero");
  var heroImg = document.querySelector(".hero-media img");
  var marquee = document.querySelector("[data-marquee]");

  var intro = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.12 });

  if (heroImg) {
    gsap.set(heroImg, { scale: 1.06, opacity: 0 });
    intro.to(heroImg, { scale: 1, opacity: 1, duration: 1.5 }, 0);
  }
  requestAnimationFrame(function () { document.body.classList.add("intro-in"); });

  if (marquee) {
    var firstWords = marquee.querySelectorAll("span");
    gsap.set(marquee, { yPercent: 34, opacity: 0 });
    intro.to(marquee, { yPercent: 0, opacity: 1, duration: 1.2 }, 0.35);

    var loop = gsap.to(marquee, {
      xPercent: -50,
      duration: 30,
      ease: "none",
      repeat: -1,
      paused: true
    });
    intro.call(function () { loop.play(); }, null, 1.3);

    if (hero) {
      hero.addEventListener("mouseenter", function () { gsap.to(loop, { timeScale: 0.25, duration: 0.6 }); });
      hero.addEventListener("mouseleave", function () { gsap.to(loop, { timeScale: 1, duration: 0.6 }); });
    }
  }

  /* ------------------------------------------------------------ scroll work */
  splitTargets.forEach(function (t) {
    gsap.to(t.words, {
      yPercent: 0,
      duration: 1.05,
      ease: "expo.out",
      stagger: 0.045,
      scrollTrigger: { trigger: t.el, start: "top 72%", once: true }
    });
  });

  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    gsap.set(el, { opacity: 0, y: 30 });
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.85, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 82%", once: true }
    });
  });

  document.querySelectorAll("[data-reveal-group]").forEach(function (group) {
    var kids = group.children;
    gsap.set(kids, { opacity: 0, y: 22 });
    gsap.to(kids, {
      opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07,
      scrollTrigger: { trigger: group, start: "top 84%", once: true }
    });
  });

  document.querySelectorAll("[data-clip]").forEach(function (fig, i) {
    gsap.set(fig, { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" });
    gsap.to(fig, {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.15,
      ease: "power4.inOut",
      delay: i * 0.09,
      scrollTrigger: { trigger: fig, start: "top 84%", once: true }
    });
  });

  document.querySelectorAll("[data-parallax]").forEach(function (layer) {
    var amount = parseFloat(layer.getAttribute("data-parallax")) || 0.12;
    var section = layer.parentElement;
    gsap.fromTo(layer, { yPercent: -amount * 100 }, {
      yPercent: amount * 100,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var obj = { v: 0 };
    el.textContent = "0" + suffix;
    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: function () {
        gsap.to(obj, {
          v: target,
          duration: 1.7,
          ease: "power2.out",
          onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; }
        });
      }
    });
  });

  /* ------------------------------------------------------------------- nav */
  var nav = document.getElementById("site-nav");
  var lastY = 0;

  function onScroll(y) {
    if (!nav) return;
    nav.classList.toggle("is-solid", y > 60);
    if (y > 420 && y > lastY + 6) {
      nav.classList.add("is-hidden");
    } else if (y < lastY - 6) {
      nav.classList.remove("is-hidden");
    }
    lastY = y;
  }

  if (lenis) {
    lenis.on("scroll", function (e) { onScroll(e.scroll); });
  } else {
    window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });
  }

  /* anchors through Lenis */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeSheet();
      scrollToTarget(target);
    });
  });

  /* ------------------------------------------------------------ mobile sheet */
  var sheet = document.getElementById("menu-sheet");
  var toggle = document.querySelector(".nav-toggle");
  var closeBtn = sheet ? sheet.querySelector(".sheet-close") : null;

  function openSheet() {
    if (!sheet) return;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    if (lenis) lenis.stop();
  }

  function closeSheet() {
    if (!sheet || !sheet.classList.contains("is-open")) return;
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    if (lenis) lenis.start();
  }

  if (toggle) toggle.addEventListener("click", openSheet);
  if (closeBtn) closeBtn.addEventListener("click", closeSheet);

  /* ------------------------------------------------------------ service tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.service-list [role="tab"]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".service-panel"));

  function selectTab(index) {
    tabs.forEach(function (tab, i) {
      var on = i === index;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (panel, i) {
      var on = i === index;
      if (on) {
        panel.classList.add("is-active");
        gsap.fromTo(panel, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" });
        var img = panel.querySelector("img");
        if (img) {
          gsap.fromTo(img, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power4.inOut" });
        }
      } else {
        panel.classList.remove("is-active");
      }
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(i); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % tabs.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        tabs[next].focus();
        selectTab(next);
      }
    });
  });

  /* -------------------------------------------------------- testimonials */
  var quotes = [
    {
      text: "Ramani Talkies transformed our vision into a cinematic masterpiece. Their attention to detail & creative expertise is unmatched.",
      name: "Sarah Johnson",
      role: "Creative Director at Stellar Studios"
    },
    {
      text: "Nine shoot days, one clear plan. Every frame came back logged, graded and ready to cut.",
      name: "Marcus Feld",
      role: "Head of Brand at Northline"
    },
    {
      text: "We arrived with a rough idea for a launch film. They left us with something we still run two years later.",
      name: "Ayesha Raman",
      role: "Founder at Verdant House"
    }
  ];
  var qIndex = 0;
  var qText = document.querySelector("[data-quote-text]");
  var qName = document.querySelector("[data-quote-name]");
  var qRole = document.querySelector("[data-quote-role]");
  var qLive = document.querySelector("[data-quote-live]");

  function showQuote(dir) {
    qIndex = (qIndex + dir + quotes.length) % quotes.length;
    var item = quotes[qIndex];
    var block = document.querySelector(".testi-body blockquote");
    gsap.to(block, {
      opacity: 0, y: 8, duration: 0.24, ease: "power2.in",
      onComplete: function () {
        if (qText) qText.textContent = item.text;
        if (qName) qName.textContent = item.name;
        if (qRole) qRole.textContent = item.role;
        if (qLive) qLive.textContent = item.name + ", " + item.role;
        gsap.fromTo(block, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
      }
    });
  }

  var prevBtn = document.querySelector(".testi-prev");
  var nextBtn = document.querySelector(".testi-next");
  if (prevBtn) prevBtn.addEventListener("click", function () { showQuote(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { showQuote(1); });

  /* ------------------------------------------------------------- dialog */
  var dialog = document.getElementById("credits-dialog");
  var creditsBtn = document.querySelector(".credits-btn");
  var dialogClose = dialog ? dialog.querySelector(".dialog-close") : null;
  var lastFocus = null;

  function openDialog() {
    if (!dialog) return;
    lastFocus = document.activeElement;
    dialog.classList.add("is-open");
    dialog.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    if (lenis) lenis.stop();
    if (dialogClose) dialogClose.focus();
  }

  function closeDialog() {
    if (!dialog || !dialog.classList.contains("is-open")) return;
    dialog.classList.remove("is-open");
    dialog.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lenis) lenis.start();
    if (lastFocus) lastFocus.focus();
  }

  if (creditsBtn) creditsBtn.addEventListener("click", openDialog);
  if (dialogClose) dialogClose.addEventListener("click", closeDialog);
  if (dialog) {
    dialog.addEventListener("click", function (e) { if (e.target === dialog) closeDialog(); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDialog();
      closeSheet();
    }
  });

  /* ---------------------------------------------------------- newsletter */
  var form = document.querySelector(".news-form");
  if (form) {
    var note = form.querySelector(".form-note");
    var input = form.querySelector("input");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = input ? input.value.trim() : "";
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      if (!note) return;
      note.textContent = ok
        ? "Thanks. This concept site does not store addresses."
        : "Enter a valid email address to continue.";
      if (ok && input) input.value = "";
    });
  }

  /* --------------------------------------------------------------- finish */
  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });

  root.classList.add("rt-ready");
  window.__rtReady = true;
})();

/* static fallback wiring for reduced-motion / no-JS-library visitors */
function initStatic() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.service-list [role="tab"]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".service-panel"));
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t, j) {
        t.setAttribute("aria-selected", j === i ? "true" : "false");
        t.tabIndex = j === i ? 0 : -1;
      });
      panels.forEach(function (p, j) { p.classList.toggle("is-active", j === i); });
    });
  });

  var sheet = document.getElementById("menu-sheet");
  var toggle = document.querySelector(".nav-toggle");
  var closeBtn = sheet ? sheet.querySelector(".sheet-close") : null;
  if (toggle) toggle.addEventListener("click", function () {
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
  });
  if (closeBtn) closeBtn.addEventListener("click", function () {
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
  });

  var dialog = document.getElementById("credits-dialog");
  var creditsBtn = document.querySelector(".credits-btn");
  if (creditsBtn && dialog) {
    creditsBtn.addEventListener("click", function () {
      dialog.classList.add("is-open");
      dialog.setAttribute("aria-hidden", "false");
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog || e.target.classList.contains("dialog-close")) {
        dialog.classList.remove("is-open");
        dialog.setAttribute("aria-hidden", "true");
      }
    });
  }

  var quotes = [
    { text: "Ramani Talkies transformed our vision into a cinematic masterpiece. Their attention to detail & creative expertise is unmatched.", name: "Sarah Johnson", role: "Creative Director at Stellar Studios" },
    { text: "Nine shoot days, one clear plan. Every frame came back logged, graded and ready to cut.", name: "Marcus Feld", role: "Head of Brand at Northline" },
    { text: "We arrived with a rough idea for a launch film. They left us with something we still run two years later.", name: "Ayesha Raman", role: "Founder at Verdant House" }
  ];
  var i = 0;
  var qText = document.querySelector("[data-quote-text]");
  var qName = document.querySelector("[data-quote-name]");
  var qRole = document.querySelector("[data-quote-role]");
  function paint() {
    if (!qText) return;
    qText.textContent = quotes[i].text;
    qName.textContent = quotes[i].name;
    qRole.textContent = quotes[i].role;
  }
  var prev = document.querySelector(".testi-prev");
  var next = document.querySelector(".testi-next");
  if (prev) prev.addEventListener("click", function () { i = (i - 1 + quotes.length) % quotes.length; paint(); });
  if (next) next.addEventListener("click", function () { i = (i + 1) % quotes.length; paint(); });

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
}
