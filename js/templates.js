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

  /* Dimensions réelles des captures : évitent les sauts de mise en page (CLS)
     et permettent d'afficher chaque capture entière, sans la déformer.
     Pour une nouvelle image, ajouter ici [largeur, hauteur]. */
  const SIZES = {
    "assets/images/Admin-archivage.webp": [1600, 717],
    "assets/images/admin.webp": [1600, 900],
    "assets/images/brosserie-tamgout.webp": [1600, 772],
    "assets/images/hicham1.webp": [870, 1080],
    "assets/images/immo.webp": [606, 287],
    "assets/images/java.webp": [902, 498],
    "assets/images/notifications/01-tableau-de-bord.webp": [1440, 900],
    "assets/images/notifications/02-envois-reussis.webp": [1440, 900],
    "assets/images/notifications/03-echecs-envoi.webp": [1440, 829],
    "assets/images/notifications/04-expediteurs.webp": [1440, 747],
    "assets/images/notifications/05-points-relais.webp": [1440, 870],
    "assets/images/notifications/06-mode-envoi.webp": [1440, 732],
    "assets/images/notifications/07-whatsapp-api.webp": [1440, 629],
    "assets/images/notifications/08-connexion.webp": [1440, 607],
    "assets/images/rentivo/01-planning.webp": [1440, 1073],
    "assets/images/rentivo/02-vehicules.webp": [1421, 1056],
    "assets/images/rentivo/03-fiche-client.webp": [1440, 1204],
    "assets/images/rentivo/04-reservations-arabe-sombre.webp": [1440, 1075],
    "assets/images/rentivo/05-contrat-signature.webp": [1440, 1247],
    "assets/images/rentivo/06-console-agence.webp": [1440, 1275],
    "assets/images/rentivo/07-mobile.webp": [1440, 1060],
    "assets/images/sira-services.webp": [1600, 711],
    "assets/images/spikegate.webp": [1600, 705]
  };
  const size = (src) => SIZES[src] || [1600, 1000];

  const L = {
    fr: {
      view: "Voir l'étude de cas", visit: "Voir le site", featured: "Projet phare",
      client: "Client", category: "Catégorie", status: "Statut", stack: "Stack", role: "Rôle",
      prev: "Capture précédente", next: "Capture suivante", open: "Agrandir", shot: "Capture",
      of: "sur", gallery: "Captures d'écran", project: "Projet", year: "Année"
    },
    en: {
      view: "Read the case study", visit: "Visit the site", featured: "Featured project",
      client: "Client", category: "Category", status: "Status", stack: "Stack", role: "Role",
      prev: "Previous screenshot", next: "Next screenshot", open: "Enlarge", shot: "Screenshot",
      of: "of", gallery: "Screenshots", project: "Project", year: "Year"
    }
  };

  const statusClass = (p) => p.status.fr === "Réalisé" || p.status.fr.startsWith("Réalisé") ? "is-done"
    : p.status.fr.startsWith("En cours") ? "is-progress"
    : p.status.fr.startsWith("Livré") || p.status.fr === "En production" ? "is-live" : "is-other";

  const categoryLabel = (p, lang) => {
    const f = typeof projectFilters !== "undefined" && projectFilters.find((x) => x.key === p.category);
    return f ? f[lang] : p.category;
  };

  /* Captures d'un projet : la galerie si elle existe, sinon l'image principale */
  const shots = (p, lang) => (p.gallery && p.gallery.items.length
    ? p.gallery.items.map((g) => ({ src: g.src, caption: tr(g.caption, lang) }))
    : (p.images || []).map((src) => ({ src, caption: tr(p.title, lang) })));

  const img = (src, alt, eager = false) => {
    const [w, h] = size(src);
    return `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };

  /* Cadre « navigateur » : la capture est affichée entière, à ses proportions */
  const browser = (src, alt, eager = false) => {
    const [w, h] = size(src);
    return `
    <div class="browser" style="--r:${(w / h).toFixed(4)};--w:${w}px">
      <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span></span></div>
      <div class="browser-view">${src ? img(src, alt, eager) : `<div class="browser-empty">{ }</div>`}</div>
    </div>`;
  };

  const expandIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`;
  const arrow = (dir) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${dir === "prev" ? '<path d="M19 12H5M11 6l-6 6 6 6"/>' : '<path d="M5 12h14M13 6l6 6-6 6"/>'}</svg>`;

  /* Galerie : défilement horizontal natif (swipe), flèches, progression,
     pagination et ouverture en plein écran. mode = "rail" | "stage". */
  const gallery = (p, lang, mode = "rail", eager = false) => {
    const items = shots(p, lang);
    const T = L[lang];
    if (!items.length) return `<div class="media-stage">${browser("", tr(p.title, lang))}</div>`;
    const single = items.length === 1;
    return `
    <div class="gallery gallery--${mode}${single ? " is-single" : ""}" data-gallery="${esc(p.id)}" role="region" aria-roledescription="carousel" aria-label="${esc(T.gallery)} — ${esc(tr(p.title, lang))}">
      <div class="gallery-track" tabindex="0">
        ${items.map((s, i) => {
          const [w, h] = size(s.src);
          return `
        <figure class="slide" style="--r:${(w / h).toFixed(4)}" aria-roledescription="slide" aria-label="${i + 1} ${T.of} ${items.length}">
          <button type="button" class="slide-open" data-open="${i}" aria-label="${esc(T.open)} : ${esc(s.caption)}">
            ${browser(s.src, s.caption, eager && i === 0)}
            <span class="slide-zoom" aria-hidden="true">${expandIcon}</span>
          </button>
          <figcaption><span class="mono">${pad(i + 1)}</span>${esc(s.caption)}</figcaption>
        </figure>`;
        }).join("")}
      </div>
      ${single ? "" : `
      <div class="gallery-ui">
        <span class="gallery-count mono" aria-live="polite"><b data-current>01</b> / ${pad(items.length)}</span>
        <div class="gallery-progress" aria-hidden="true"><span></span></div>
        <div class="gallery-dots" role="group" aria-label="${esc(T.gallery)}">${items.map((s, i) =>
          `<button type="button" data-goto="${i}" aria-label="${esc(T.shot)} ${i + 1}"${i === 0 ? ' aria-current="true"' : ""}></button>`).join("")}</div>
        <div class="gallery-arrows">
          <button type="button" class="arrow-btn" data-dir="-1" aria-label="${esc(T.prev)}">${arrow("prev")}</button>
          <button type="button" class="arrow-btn" data-dir="1" aria-label="${esc(T.next)}">${arrow("next")}</button>
        </div>
      </div>`}
    </div>`;
  };

  const tags = (list, cls = "") => `<ul class="tags ${cls}">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const metrics = (p, lang) => (p.metrics ? `<ul class="metrics">${p.metrics.map((m) => `
    <li><strong>${esc(m.value)}</strong><span>${esc(tr(m.label, lang))}</span></li>`).join("")}</ul>` : "");

  /* Bouton avec flèche animée */
  const btn = (href, label, cls = "btn-primary", extra = "") => `
    <a class="btn ${cls}" href="${esc(href)}"${extra}><span class="btn-label">${label}</span><span class="btn-arrow" aria-hidden="true">${arrow("next")}</span></a>`;

  /* Compositions variées : le projet phare en pleine largeur,
     puis image à gauche, image à droite, image immersive… */
  const LAYOUTS = ["left", "right", "immersive"];
  /* k = position dans la liste affichée ; le premier projet phare prend toute la largeur */
  const layoutsFor = (list) => {
    const lead = list.length && list[0].featured ? 1 : 0;
    return list.map((p, k) => (k < lead ? "feature" : LAYOUTS[(k - lead) % LAYOUTS.length]));
  };

  const chapter = (p, lang, index, total, layout = "left") => {
    const T = L[lang];
    const href = `project.html?id=${p.id}`;
    const many = shots(p, lang).length > 1;
    const mode = layout === "feature" || (layout === "immersive" && many) ? "rail" : "stage";
    return `
    <article class="chapter chapter--${layout}" id="p-${esc(p.id)}">
      <div class="chapter-info">
        <div class="chapter-top mono">
          <span class="chapter-n">${pad(index)}<span>/${pad(total)}</span></span>
          ${p.featured ? `<span class="chip chip-accent">${T.featured}</span>` : ""}
          <span class="status ${statusClass(p)}">${esc(tr(p.status, lang))}</span>
        </div>
        <h3 class="chapter-title" data-split><a href="${esc(href)}">${esc(tr(p.title, lang))}</a></h3>
        <div class="chapter-body">
          <p class="chapter-desc">${esc(tr(p.short, lang))}</p>
          <dl class="chapter-meta">
            <div><dt class="mono">${T.category}</dt><dd>${esc(categoryLabel(p, lang))} · ${esc(tr(p.type, lang))}</dd></div>
            ${p.client ? `<div><dt class="mono">${T.client}</dt><dd>${esc(tr(p.client, lang))}</dd></div>` : ""}
          </dl>
          ${metrics(p, lang)}
          ${tags(p.technologies, "tags-sm")}
          <div class="chapter-actions">
            ${btn(href, T.view)}
            ${p.demo ? btn(p.demo, T.visit + " ↗", "btn-ghost", ' target="_blank" rel="noopener"') : ""}
          </div>
        </div>
      </div>
      <div class="chapter-media" data-reveal-media${mode === "stage" ? ' data-parallax="22"' : ""}>${gallery(p, lang, mode)}</div>
    </article>`;
  };

  return {
    esc, tr, pad, size, shots, statusClass, categoryLabel, L,

    stats: (d, lang) => d.stats.map((s) => `
      <div class="stat">
        <span class="stat-value" data-count="${esc(s.value)}">${esc(s.value)}</span>
        <span class="stat-label">${esc(tr(s.label, lang))}</span>
      </div>`).join(""),

    skills: (d, lang) => d.skills.map((c, i) => `
      <article class="skill-row reveal">
        <span class="skill-n mono">${pad(i + 1)}</span>
        <h3>${esc(tr(c.category, lang))}</h3>
        <ul class="skill-items">${c.items.map((it) => `<li>${esc(tr(it, lang))}</li>`).join("")}</ul>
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

    /* Projets de l'accueil : le projet phare puis les suivants */
    homeProjects: (d, lang, count = 5) => {
      const featured = d.projects.filter((p) => p.featured);
      const list = [...featured, ...d.projects.filter((p) => !p.featured)].slice(0, count);
      const layouts = layoutsFor(list);
      return list.map((p, k) => chapter(p, lang, d.projects.indexOf(p) + 1, d.projects.length, layouts[k])).join("");
    },

    /* Index compact de tous les projets (page projets) */
    index: (list, lang, total) => list.map(({ p, i }) => `
      <li>
        <a href="#p-${esc(p.id)}">
          <span class="mono idx-n">${pad(i + 1)}</span>
          <span class="idx-title">${esc(tr(p.title, lang))}</span>
          <span class="idx-type">${esc(tr(p.type, lang))}</span>
          <span class="status ${statusClass(p)} mono">${esc(tr(p.status, lang))}</span>
        </a>
      </li>`).join(""),

    chapters: (list, lang, total) => {
      const layouts = layoutsFor(list.map(({ p }) => p));
      return list.map(({ p, i }, k) => chapter(p, lang, i + 1, total, layouts[k])).join("");
    },

    chapter, gallery, browser, tags, metrics, btn, arrow, img
  };
})();

if (typeof globalThis !== "undefined") globalThis.TPL = TPL;
