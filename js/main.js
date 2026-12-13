/* ============================================================
   MAIN.JS — Logique commune à toutes les pages :
   thème, langue FR/EN, rendu des sections, animations.
   Le contenu vient de js/data.js, le HTML de js/templates.js.
   ============================================================ */

/* ---------- UTILITAIRES ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- ÉTAT ---------- */
const urlLang = new URLSearchParams(location.search).get("lang");
const state = {
  lang: urlLang === "en" || urlLang === "fr" ? urlLang : (localStorage.getItem("portfolio-lang") || "fr"),
  theme: localStorage.getItem("portfolio-theme") || "dark"
};
function t(obj) { return TPL.tr(obj, state.lang); }

/* ---------- THÈME ---------- */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#08090d" : "#f4f2ec";
}

/* ---------- LIBELLÉS FIXES ---------- */
const staticTranslations = {
  fr: {
    "nav.about": "À propos", "nav.projects": "Projets", "nav.skills": "Compétences",
    "nav.journey": "Parcours", "nav.contact": "Contact", "nav.cv": "CV",
    "hero.title": "Développeur Full-Stack", "hero.available": "Disponible pour des opportunités internationales",
    "hero.viewProjects": "Voir mes projets", "hero.cv": "Télécharger mon CV", "hero.location": "Tizi-Ouzou, Algérie",
    "about.title": "À propos",
    "lang.title": "Langues", "qual.title": "Qualités",
    "projects.title": "Projets sélectionnés",
    "projects.sub": "Des produits SaaS et des outils métier livrés à de vrais clients.",
    "projects.all": "Voir tous les projets",
    "projects.pageTitle": "Tous les projets",
    "projects.pageSub": "SaaS, applications web et logiciels de gestion : filtrez par type ou par statut.",
    "projects.empty": "Aucun projet ne correspond à ce filtre.",
    "skills.title": "Compétences",
    "journey.title": "Parcours", "exp.title": "Expérience", "edu.title": "Formation",
    "assoc.title": "Engagement associatif",
    "contact.kicker": "Contact", "contact.title": "Construisons quelque chose ensemble.",
    "contact.sub": "Poste, stage, mission freelance ou hackathon : je réponds en français, en anglais ou en arabe.",
    "contact.copy": "Copier l'e-mail", "contact.copied": "E-mail copié ✓",
    "footer.made": "Conçu et codé à la main, sans framework.", "footer.top": "Haut de page ↑",
    "detail.back": "← Tous les projets",
    "a11y.nav": "Navigation principale", "a11y.lang": "Langue", "a11y.theme": "Changer le thème",
    "a11y.menu": "Ouvrir le menu", "a11y.portrait": "Portrait de Hicham Mellal",
    "title.home": "Hicham Mellal — Développeur Full-Stack", "title.projects": "Projets — Hicham Mellal",
    "meta.home": "Hicham Mellal, développeur Full-Stack (Laravel, React, TypeScript, PostgreSQL) basé en Algérie : applications web, SaaS et logiciels de gestion.",
    "term.role": "développeur full-stack", "term.status": "Rentivo en construction",
    "hero.mobility": "Mobilité internationale", "contact.phone": "Téléphone",
    "detail.home": "← Accueil", "projects.count": "projets",
    "a11y.skip": "Aller au contenu", "a11y.top": "Haut de page", "a11y.filters": "Filtres",
    "a11y.close": "Fermer", "a11y.lightbox": "Captures en plein écran"
  },
  en: {
    "nav.about": "About", "nav.projects": "Work", "nav.skills": "Skills",
    "nav.journey": "Journey", "nav.contact": "Contact", "nav.cv": "Resume",
    "hero.title": "Full-Stack Developer", "hero.available": "Open to international opportunities",
    "hero.viewProjects": "See my work", "hero.cv": "Download my resume", "hero.location": "Tizi-Ouzou, Algeria",
    "about.title": "About",
    "lang.title": "Languages", "qual.title": "Strengths",
    "projects.title": "Selected work",
    "projects.sub": "SaaS products and business tools shipped for real clients.",
    "projects.all": "See all projects",
    "projects.pageTitle": "All projects",
    "projects.pageSub": "SaaS, web apps and management software: filter by type or status.",
    "projects.empty": "No project matches this filter.",
    "skills.title": "Skills",
    "journey.title": "Journey", "exp.title": "Experience", "edu.title": "Education",
    "assoc.title": "Volunteering",
    "contact.kicker": "Contact", "contact.title": "Let's build something together.",
    "contact.sub": "Full-time role, internship, freelance work or hackathon: I reply in English, French or Arabic.",
    "contact.copy": "Copy email", "contact.copied": "Email copied ✓",
    "footer.made": "Designed and hand-coded, no framework.", "footer.top": "Back to top ↑",
    "detail.back": "← All projects",
    "a11y.nav": "Main navigation", "a11y.lang": "Language", "a11y.theme": "Toggle theme",
    "a11y.menu": "Open menu", "a11y.portrait": "Portrait of Hicham Mellal",
    "title.home": "Hicham Mellal — Full-Stack Developer", "title.projects": "Projects — Hicham Mellal",
    "meta.home": "Hicham Mellal, Full-Stack Developer (Laravel, React, TypeScript, PostgreSQL) based in Algeria: web applications, SaaS and business software.",
    "term.role": "full-stack developer", "term.status": "building Rentivo",
    "hero.mobility": "International mobility", "contact.phone": "Phone",
    "detail.home": "← Home", "projects.count": "projects",
    "a11y.skip": "Skip to content", "a11y.top": "Back to top", "a11y.filters": "Filters",
    "a11y.close": "Close", "a11y.lightbox": "Full-screen screenshots"
  }
};

/* ---------- RENDU ---------- */
function fill(key, html) {
  $$(`[data-pr="${key}"]`).forEach((el) => { el.innerHTML = html; });
}

function renderAll() {
  const d = portfolioData, L = state.lang;
  document.documentElement.lang = L;

  const T = staticTranslations[L];
  $$("[data-i18n]").forEach((el) => { const v = T[el.dataset.i18n]; if (v) el.textContent = v; });
  $$("[data-i18n-aria]").forEach((el) => { const v = T[el.dataset.i18nAria]; if (v) el.setAttribute("aria-label", v); });
  $$("[data-i18n-alt]").forEach((el) => { const v = T[el.dataset.i18nAlt]; if (v) el.setAttribute("alt", v); });
  const page = document.body.dataset.page;
  if (T["title." + page]) document.title = T["title." + page];
  if (page === "home") $('meta[name="description"]')?.setAttribute("content", T["meta.home"]);

  fill("heroText", TPL.esc(t(d.personal.heroText)));
  fill("marquee", TPL.marquee(d));
  fill("about", TPL.esc(t(d.about)));
  fill("stats", TPL.stats(d, L));
  fill("languages", TPL.languages(d, L));
  fill("qualities", TPL.qualities(d, L));
  fill("skills", TPL.skills(d, L));
  fill("experience", TPL.experience(d, L));
  fill("education", TPL.education(d, L));
  fill("assocRole", TPL.esc(t(d.associative.role)));
  fill("assocPeriod", TPL.esc(t(d.associative.period)));
  fill("assocDesc", TPL.esc(t(d.associative.description)));
  fill("homeProjects", TPL.homeProjects(d, L));
  fill("projectCount", `${TPL.pad(d.projects.length)} ${T["projects.count"]}`);

  // CV dans la langue affichée, liens publics masqués s'ils sont vides
  $$("[data-cv-link]").forEach((a) => { a.href = t(d.personal.cvLink); });
  ["github", "linkedin"].forEach((key) => {
    const url = d.personal[key];
    $$(`[data-link="${key}"]`).forEach((a) => { if (url) a.href = url; });
    $$(`[data-link-row="${key}"]`).forEach((row) => { row.hidden = !url; });
  });

  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  $$(".lang-switch [data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === L)));

  document.dispatchEvent(new CustomEvent("portfolio:rendered"));
  enhance();
}

/* Tout ce qui doit être (re)branché après un rendu */
function enhance(root = document) {
  splitWords(root);
  observeReveals(root);
  initGalleries(root);
  countUp(root);
  moveIndicator();
}

function applyLang(lang) {
  state.lang = lang;
  localStorage.setItem("portfolio-lang", lang);
  const url = new URL(location.href);
  if (lang === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
  history.replaceState(null, "", url);
  renderAll();
  startRotator();
}

/* ---------- TITRES : APPARITION MOT PAR MOT ---------- */
function splitWords(root = document) {
  $$("[data-split]", root).forEach((el) => {
    const target = el.querySelector("a") || el;
    if (target.querySelector(".w")) return;
    const words = target.textContent.trim().split(/\s+/);
    target.innerHTML = words.map((w, i) =>
      `<span class="w"><span style="--i:${i}">${TPL.esc(w)}</span></span>`).join(" ");
  });
}

/* ---------- APPARITION AU SCROLL ---------- */
let revealObserver;
function observeReveals(root = document) {
  const els = $$(".reveal:not(.visible), [data-split]:not(.visible), [data-reveal-media]:not(.visible), .stat:not(.visible)", root);
  if (reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  revealObserver ??= new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  els.forEach((el) => revealObserver.observe(el));
}

/* ---------- CHIFFRES QUI DÉFILENT (9+, 20+) ---------- */
function countUp(root = document) {
  $$("[data-count]:not([data-counted])", root).forEach((el) => {
    el.dataset.counted = "1";
    const m = el.dataset.count.match(/^(\d+)(\D*)$/);
    if (!m || reduceMotion || +m[1] > 999) return; // les années restent telles quelles
    const end = +m[1], suffix = m[2];
    const run = () => {
      const t0 = performance.now(), dur = 1100;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * e) + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.6 });
    io.observe(el);
  });
}

/* ---------- GALERIES DE CAPTURES ---------- */
function initGalleries(root = document) {
  $$("[data-gallery]:not([data-ready])", root).forEach((g) => {
    g.dataset.ready = "1";
    const track = $(".gallery-track", g);
    const slides = $$(".slide", g);
    const dots = $$("[data-goto]", g);
    const cur = $("[data-current]", g);
    const bar = $(".gallery-progress span", g);
    const prev = $('[data-dir="-1"]', g), next = $('[data-dir="1"]', g);
    let index = 0;

    const items = () => slides.map((s) => ({
      src: $("img", s)?.getAttribute("src"),
      caption: $("figcaption", s)?.lastChild?.textContent?.trim() || ""
    }));
    const pad = () => parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
    const go = (i, smooth = true) => {
      index = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[index].offsetLeft - pad(), behavior: smooth && !reduceMotion ? "smooth" : "auto" });
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      const x = track.scrollLeft + pad();
      let best = 0, dist = Infinity;
      slides.forEach((s, i) => { const d = Math.abs(s.offsetLeft - x); if (d < dist) { dist = d; best = i; } });
      if (p > 0.985) best = slides.length - 1;
      index = best;
      if (bar) bar.style.transform = `scaleX(${slides.length > 1 ? Math.max((best + 1) / slides.length, p) : 1})`;
      if (cur) cur.textContent = TPL.pad(best + 1);
      dots.forEach((d, i) => d.toggleAttribute("aria-current", i === best));
      slides.forEach((s, i) => s.classList.toggle("is-active", i === best));
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max - 2;
    };
    let raf = 0;
    track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    prev?.addEventListener("click", () => go(index - 1));
    next?.addEventListener("click", () => go(index + 1));
    dots.forEach((d) => d.addEventListener("click", () => go(+d.dataset.goto)));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
    });

    // Glisser à la souris (le tactile utilise le défilement natif)
    let drag = null;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || slides.length < 2) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; track.classList.add("is-dragging"); }
      if (drag.moved) track.scrollLeft = drag.left - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!drag) return;
      const moved = drag.moved;
      track.classList.remove("is-dragging");
      drag = null;
      if (moved) {
        update(); go(index);
        track.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
      }
    });

    $$("[data-open]", g).forEach((b) => b.addEventListener("click", () => {
      Lightbox.open(items(), +b.dataset.open, b);
    }));
    update();
  });
}

/* ---------- PLEIN ÉCRAN ---------- */
const Lightbox = (() => {
  let dlg, img, cap, count, list = [], i = 0, opener = null;
  const icon = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${d}"/></svg>`;
  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.innerHTML = `
      <div class="lb-top">
        <span class="lb-count mono"></span>
        <button type="button" class="lb-btn lb-close" data-lb="close">${icon("M6 6l12 12M18 6L6 18")}</button>
      </div>
      <div class="lb-stage"><img alt="" decoding="async"></div>
      <div class="lb-bottom">
        <button type="button" class="lb-btn" data-lb="prev">${icon("M19 12H5M11 6l-6 6 6 6")}</button>
        <p class="lb-caption"></p>
        <button type="button" class="lb-btn" data-lb="next">${icon("M5 12h14M13 6l6 6-6 6")}</button>
      </div>`;
    document.body.appendChild(dlg);
    img = $("img", dlg); cap = $(".lb-caption", dlg); count = $(".lb-count", dlg);
    dlg.addEventListener("click", (e) => {
      const a = e.target.closest("[data-lb]")?.dataset.lb;
      if (a === "close") close();
      else if (a === "prev") show(i - 1);
      else if (a === "next") show(i + 1);
      else if (e.target === dlg || e.target.classList.contains("lb-stage")) close();
    });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(i + 1);
      if (e.key === "ArrowLeft") show(i - 1);
    });
    dlg.addEventListener("close", () => { document.documentElement.classList.remove("lb-open"); opener?.focus(); });
    let sx = null, sy = null;
    dlg.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
    dlg.addEventListener("pointerup", (e) => {
      if (sx == null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
    });
  }
  function labels() {
    const T = staticTranslations[state.lang], L = TPL.L[state.lang];
    dlg.setAttribute("aria-label", T["a11y.lightbox"]);
    $('[data-lb="close"]', dlg).setAttribute("aria-label", T["a11y.close"]);
    $('[data-lb="prev"]', dlg).setAttribute("aria-label", L.prev);
    $('[data-lb="next"]', dlg).setAttribute("aria-label", L.next);
  }
  function show(n) {
    if (!list.length) return;
    i = (n + list.length) % list.length;
    const it = list[i];
    dlg.classList.toggle("is-single", list.length < 2);
    img.classList.add("is-changing");
    const done = () => requestAnimationFrame(() => img.classList.remove("is-changing"));
    const swap = () => {
      img.onload = done; img.onerror = done;
      img.src = it.src; img.alt = it.caption;
      if (img.complete) done();
    };
    reduceMotion ? swap() : setTimeout(swap, 140);
    cap.textContent = it.caption;
    count.textContent = `${TPL.pad(i + 1)} / ${TPL.pad(list.length)}`;
    [i + 1, i - 1].forEach((k) => { const s = list[(k + list.length) % list.length]; if (s) new Image().src = s.src; });
  }
  function open(items, start, from) {
    if (!dlg) build();
    labels();
    list = items; opener = from || null;
    document.documentElement.classList.add("lb-open");
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    show(start);
  }
  function close() { dlg.close ? dlg.close() : dlg.removeAttribute("open"); }
  return { open };
})();

/* ---------- NAVIGATION : SECTION ACTIVE ---------- */
let activeSection = null;
function setActive(id) {
  activeSection = id;
  $$(".nav a[data-section]").forEach((a) => {
    const on = a.dataset.section === id;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
  moveIndicator();
}
function moveIndicator() {
  const ind = $(".nav-indicator"), a = $(".nav a.active");
  if (!ind) return;
  if (!a || window.innerWidth <= 960) { ind.style.opacity = "0"; return; }
  ind.style.opacity = "1";
  ind.style.width = a.offsetWidth + "px";
  ind.style.transform = `translateX(${a.offsetLeft}px)`;
}
function watchSections() {
  const page = document.body.dataset.page;
  if (page !== "home") { setActive("work"); return; }
  const sections = $$("main section[id]");
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === "home" ? null : e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
}

/* ---------- MOT QUI DÉFILE DANS LE HERO ---------- */
let rotatorTimer;
function startRotator() {
  const el = $("#rotator");
  if (!el) return;
  const words = ["Laravel", "React", "TypeScript", "PostgreSQL", "Next.js", "SaaS"];
  let i = 0;
  clearInterval(rotatorTimer);
  if (reduceMotion) return;
  rotatorTimer = setInterval(() => {
    if (document.hidden || window.scrollY > window.innerHeight) return; // pas d'animation inutile hors écran
    i = (i + 1) % words.length;
    el.classList.add("out");
    setTimeout(() => { el.textContent = words[i]; el.classList.remove("out"); }, 250);
  }, 2400);
}

/* ---------- PARALLAXE LÉGÈRE (ordinateur uniquement) ---------- */
function initParallax() {
  if (reduceMotion || !finePointer) return;
  let ticking = false;
  const run = () => {
    ticking = false;
    const vh = window.innerHeight;
    $$("[data-parallax]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const k = ((r.top + r.height / 2) - vh / 2) / vh; // -1 … 1
      el.style.setProperty("--py", `${(k * -parseFloat(el.dataset.parallax || 24)).toFixed(1)}px`);
    });
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  document.addEventListener("portfolio:rendered", () => requestAnimationFrame(run));
  run();
}

/* ---------- INITIALISATION ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  renderAll();
  startRotator();
  watchSections();
  initParallax();
  requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));

  $("#themeToggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  $$(".lang-switch [data-lang]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang !== state.lang) applyLang(b.dataset.lang); }));

  // Menu mobile
  const hamburger = $("#hamburger"), nav = $("#nav");
  const closeNav = () => { document.body.classList.remove("nav-open"); hamburger?.setAttribute("aria-expanded", "false"); };
  hamburger?.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    hamburger.setAttribute("aria-expanded", open);
  });
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) closeNav(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNav(); });

  // En-tête : compact, masqué en descendant, visible en remontant ; progression ; retour en haut
  const header = $("#header"), bar = $("#scrollProgress"), toTop = $("#toTop");
  let lastY = window.scrollY;
  const onScroll = () => {
    const h = document.documentElement, y = h.scrollTop;
    const p = y / Math.max(1, h.scrollHeight - h.clientHeight);
    header?.classList.toggle("scrolled", y > 20);
    if (!document.body.classList.contains("nav-open")) header?.classList.toggle("is-hidden", y > 400 && y > lastY + 4);
    if (y < lastY - 4 || y < 400) header?.classList.remove("is-hidden");
    lastY = y;
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (toTop) {
      toTop.classList.toggle("is-visible", y > window.innerHeight * 0.9);
      toTop.style.setProperty("--p", (p * 100).toFixed(1));
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", moveIndicator, { passive: true });
  onScroll();

  // Le bandeau défilant s'arrête quand il n'est plus visible
  const marquee = $(".marquee");
  if (marquee && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => marquee.classList.toggle("is-paused", !e.isIntersecting)).observe(marquee);
  }

  // Copier l'e-mail
  $("#copyEmail")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      btn.textContent = staticTranslations[state.lang]["contact.copied"];
      btn.classList.add("is-done");
      setTimeout(() => { btn.textContent = staticTranslations[state.lang]["contact.copy"]; btn.classList.remove("is-done"); }, 2200);
    } catch { location.href = "mailto:" + portfolioData.personal.email; }
  });

  // Boutons « magnétiques » (ordinateur uniquement)
  if (!reduceMotion && finePointer) {
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }
});
