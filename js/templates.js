/* ============================================================
   TEMPLATES.JS — Gabarits HTML partagés.
   Utilisés par le navigateur (main.js, projects.js, project-detail.js)
   ET par scripts/prerender.mjs, pour que le HTML pré-rendu (SEO)
   soit identique à celui affiché.
   Chaque fonction reçoit la langue ("fr" ou "en") et renvoie du HTML.
   ============================================================ */

const TPL = (() => {
  const esc = (v) => String(v ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const tr = (obj, lang) => (obj == null ? "" : typeof obj === "string" ? obj : (obj[lang] ?? obj.fr ?? ""));
  const pad = (n) => String(n).padStart(2, "0");

  const L = {
    fr: { view: "Voir l'étude de cas", featured: "Projet phare", stack: "Stack", role: "Rôle" },
    en: { view: "Read the case study", featured: "Featured project", stack: "Stack", role: "Role" }
  };

  const statusClass = (p) => p.status.fr === "Réalisé" ? "is-done"
    : p.status.fr.startsWith("En cours") ? "is-progress" : "is-other";

  const browser = (src, alt, eager = false) => `
    <div class="browser">
      <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span></span></div>
      <div class="browser-view">${src
        ? `<img src="${esc(src)}" alt="${esc(alt)}" ${eager ? "" : 'loading="lazy"'} decoding="async">`
        : `<div class="browser-empty">{ }</div>`}</div>
    </div>`;

  return {
    esc, tr,

    stats: (d, lang) => d.stats.map((s) => `
      <div class="stat glow">
        <span class="stat-value">${esc(s.value)}</span>
        <span class="stat-label">${esc(tr(s.label, lang))}</span>
      </div>`).join(""),

    skills: (d, lang) => d.skills.map((c, i) => `
      <article class="skill-card glow reveal">
        <header><span class="mono">${pad(i + 1)}</span><h3>${esc(tr(c.category, lang))}</h3></header>
        <ul class="tags">${c.items.map((it) => `<li>${esc(tr(it, lang))}</li>`).join("")}</ul>
      </article>`).join(""),

    marquee: (d) => {
      const items = [...new Set(d.skills.slice(0, 3).flatMap((c) => c.items).filter((it) => typeof it === "string"))];
      const row = items.map((it) => `<span>${esc(it)}</span>`).join('<span class="dot" aria-hidden="true">✦</span>');
      return `<div class="marquee-track">${row}<span class="dot" aria-hidden="true">✦</span>${row}<span class="dot" aria-hidden="true">✦</span></div>`;
    },

    experience: (d, lang) => d.experiences.map((e) => `
      <li class="tl-item reveal">
        <span class="tl-date mono">${esc(tr(e.period, lang))}</span>
        <div class="tl-body">
          <h3>${esc(tr(e.role, lang))}</h3>
          <p class="tl-org">${esc(tr(e.company, lang))}</p>
          <ul>${(e.bullets[lang] || e.bullets.fr).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
      </li>`).join(""),

    education: (d, lang) => d.education.map((e) => `
      <li class="tl-item reveal">
        <span class="tl-date mono">${esc(tr(e.period, lang))}</span>
        <div class="tl-body"><h3>${esc(tr(e.title, lang))}</h3></div>
      </li>`).join(""),

    languages: (d, lang) => d.languages.map((l) => `
      <li><span>${esc(tr(l.name, lang))}</span><span class="mono">${esc(tr(l.level, lang))}</span></li>`).join(""),

    qualities: (d, lang) => d.qualities.map((q) => `<li>${esc(tr(q, lang))}</li>`).join(""),

    interests: (d, lang) => d.interests.map((i) => `<li>${esc(tr(i, lang))}</li>`).join(""),

    /* Projet phare (grand format) */
    featured: (p, lang) => `
      <article class="featured glow reveal">
        <div class="featured-text">
          <p class="eyebrow mono"><span class="pulse" aria-hidden="true"></span>${L[lang].featured} · ${esc(tr(p.status, lang))}</p>
          <h3>${esc(tr(p.title, lang))}</h3>
          <p class="featured-desc">${esc(tr(p.short, lang))}</p>
          ${p.metrics ? `<ul class="metrics">${p.metrics.map((m) => `
            <li><strong>${esc(m.value)}</strong><span>${esc(tr(m.label, lang))}</span></li>`).join("")}</ul>` : ""}
          <ul class="tags">${p.technologies.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <a class="btn btn-primary" href="project.html?id=${esc(p.id)}">${L[lang].view}<span aria-hidden="true">→</span></a>
        </div>
        <a class="featured-visual" href="project.html?id=${esc(p.id)}" tabindex="-1" aria-hidden="true">
          ${browser(p.images && p.images[0], tr(p.title, lang))}
        </a>
      </article>`,

    /* Carte projet */
    card: (p, lang, index) => `
      <a href="project.html?id=${esc(p.id)}" class="work-card glow reveal" aria-label="${esc(tr(p.title, lang))}">
        <div class="work-visual">${browser(p.images && p.images[0], tr(p.title, lang))}</div>
        <div class="work-body">
          <div class="work-meta mono">
            <span>${pad(index)}</span>
            <span class="status ${statusClass(p)}">${esc(tr(p.status, lang))}</span>
            <span>${esc(tr(p.type, lang))}</span>
          </div>
          <h3>${esc(tr(p.title, lang))}</h3>
          <p>${esc(tr(p.short, lang))}</p>
          <ul class="tags tags-sm">${p.technologies.slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <span class="work-link mono">${L[lang].view} <span aria-hidden="true">↗</span></span>
        </div>
      </a>`,

    browser
  };
})();

if (typeof globalThis !== "undefined") globalThis.TPL = TPL;
