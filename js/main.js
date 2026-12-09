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
    "about.title": "À propos", "about.now": "En ce moment",
    "about.nowText": "Je construis Rentivo, un SaaS multi-agences en Laravel, PostgreSQL et React, et je cherche une équipe à rejoindre en Europe ou au Canada.",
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
    "detail.back": "← Tous les projets"
  },
  en: {
    "nav.about": "About", "nav.projects": "Work", "nav.skills": "Skills",
    "nav.journey": "Journey", "nav.contact": "Contact", "nav.cv": "Résumé",
    "hero.title": "Full-Stack Developer", "hero.available": "Open to international opportunities",
    "hero.viewProjects": "See my work", "hero.cv": "Download my résumé (EN)", "hero.location": "Tizi-Ouzou, Algeria",
    "about.title": "About", "about.now": "Right now",
    "about.nowText": "I'm building Rentivo, a multi-tenant SaaS with Laravel, PostgreSQL and React, and I'm looking for a team to join in Europe or Canada.",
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
    "detail.back": "← All projects"
  }
};

/* ---------- RENDU ---------- */
function fill(key, html) {
  $$(`[data-pr="${key}"]`).forEach((el) => { el.innerHTML = html; });
}

function renderAll() {
  const d = portfolioData, L = state.lang;
  document.documentElement.lang = L;

  $$("[data-i18n]").forEach((el) => {
    const label = staticTranslations[L][el.dataset.i18n];
    if (label) el.textContent = label;
  });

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
  const btn = $("#langToggle"); if (btn) btn.textContent = L === "fr" ? "EN" : "FR";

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
  $("#langToggle")?.addEventListener("click", () => applyLang(state.lang === "fr" ? "en" : "fr"));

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
