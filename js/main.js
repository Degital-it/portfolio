/* ============================================================
   MAIN.JS — Logique commune à toutes les pages :
   thème, langue FR/EN, rendu des sections, animations.
   Le contenu vient de js/data.js, le HTML de js/templates.js.
   ============================================================ */

/* ---------- UTILITAIRES ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    "term.role": "développeur full-stack", "term.status": "Rentivo en construction"
  },
  en: {
    "nav.about": "About", "nav.projects": "Work", "nav.skills": "Skills",
    "nav.journey": "Journey", "nav.contact": "Contact", "nav.cv": "Resume",
    "hero.title": "Full-Stack Developer", "hero.available": "Open to international opportunities",
    "hero.viewProjects": "See my work", "hero.cv": "Download my resume (in French)", "hero.location": "Tizi-Ouzou, Algeria",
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
    "term.role": "full-stack developer", "term.status": "building Rentivo"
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

  const featured = d.projects.find((p) => p.featured);
  fill("featured", featured ? TPL.featured(featured, L) : "");
  const others = d.projects.filter((p) => p !== featured);
  fill("homeProjects", others.slice(0, 4).map((p, i) => TPL.card(p, L, i + 2)).join(""));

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
  observeReveals();
  bindGlow();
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

/* ---------- APPARITION AU SCROLL ---------- */
let revealObserver;
function observeReveals() {
  if (reduceMotion || !("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("visible"));
    return;
  }
  revealObserver ??= new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
}

/* ---------- HALO QUI SUIT LA SOURIS SUR LES CARTES ---------- */
function bindGlow() {
  $$(".glow:not([data-glow])").forEach((card) => {
    card.dataset.glow = "1";
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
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
    i = (i + 1) % words.length;
    el.classList.add("out");
    setTimeout(() => { el.textContent = words[i]; el.classList.remove("out"); }, 250);
  }, 2200);
}

/* ---------- INITIALISATION ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  renderAll();
  startRotator();

  $("#themeToggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  $$(".lang-switch [data-lang]").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang !== state.lang) applyLang(b.dataset.lang); }));

  // Menu mobile
  const hamburger = $("#hamburger"), nav = $("#nav");
  hamburger?.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    hamburger.setAttribute("aria-expanded", open);
  });
  nav?.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { document.body.classList.remove("nav-open"); hamburger?.setAttribute("aria-expanded", "false"); }
  });

  // En-tête compact + barre de progression
  const header = $("#header"), bar = $("#scrollProgress");
  const onScroll = () => {
    const h = document.documentElement;
    header?.classList.toggle("scrolled", h.scrollTop > 20);
    if (bar) bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Copier l'e-mail
  $("#copyEmail")?.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      e.currentTarget.textContent = staticTranslations[state.lang]["contact.copied"];
    } catch { location.href = "mailto:" + portfolioData.personal.email; }
  });

  // Boutons « magnétiques » (ordinateur uniquement)
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }
});
