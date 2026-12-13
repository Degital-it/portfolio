/* ============================================================
   PROJECT-DETAIL.JS — Page project.html?id=... (étude de cas)
   ============================================================ */

function renderProjectDetail() {
  const box = document.getElementById("projectContainer");
  if (!box) return;
  const L = state.lang, fr = L === "fr";
  const T = TPL.L[L];
  const id = new URLSearchParams(location.search).get("id");
  const list = portfolioData.projects;
  const index = list.findIndex((p) => p.id === id);
  const p = list[index];
  const esc = TPL.esc;

  if (!p) {
    box.innerHTML = `
      <div class="container">
        <a href="projects.html" class="back mono">${staticTranslations[L]["detail.back"]}</a>
        <div class="case-empty"><h1>${fr ? "Projet introuvable" : "Project not found"}</h1></div>
      </div>`;
    return;
  }

  document.title = `${t(p.title)} — Hicham Mellal`;
  const prev = list[(index - 1 + list.length) % list.length];
  const next = list[(index + 1) % list.length];
  const shots = TPL.shots(p, L);

  const sections = [
    { id: "contexte", label: fr ? "Contexte" : "Context", html: `<p>${esc(t(p.context))}</p>`, show: !!p.context },
    { id: "probleme", label: fr ? "Problème" : "Problem", html: `<p>${esc(t(p.problem))}</p>`, show: !!p.problem },
    { id: "solution", label: "Solution", html: `<p>${esc(t(p.solution))}</p>`, show: !!p.solution },
    { id: "fonctionnalites", label: fr ? "Fonctionnalités clés" : "Key features", show: !!p.features,
      html: `<ul class="checks">${(p.features?.[L] || p.features?.fr || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` },
    { id: "role", label: fr ? "Mon rôle" : "My role", html: `<p>${esc(t(p.role))}</p>`, show: !!p.role },
    { id: "stack", label: "Stack", html: TPL.tags(p.technologies), show: !!p.technologies?.length }
  ].filter((s) => s.show);
  const galleryId = "captures";
  const hasGallery = shots.length > 1;

  const navCard = (q, dir) => {
    const src = (q.images && q.images[0]) || "";
    return `
      <a class="case-nav-card case-nav-card--${dir}" href="project.html?id=${esc(q.id)}">
        <span class="case-nav-thumb">${src ? TPL.img(src, "") : ""}</span>
        <span class="case-nav-text">
          <span class="mono">${dir === "prev" ? (fr ? "← Projet précédent" : "← Previous project") : (fr ? "Projet suivant →" : "Next project →")}</span>
          <strong>${esc(t(q.title))}</strong>
        </span>
      </a>`;
  };

  box.innerHTML = `
    <div class="container">
      <a href="projects.html" class="back mono">${staticTranslations[L]["detail.back"]}</a>

      <header class="case-hero">
        <div class="chapter-top mono">
          <span class="chapter-n">${TPL.pad(index + 1)}<span>/${TPL.pad(list.length)}</span></span>
          ${p.featured ? `<span class="chip chip-accent">${T.featured}</span>` : ""}
          <span class="status ${TPL.statusClass(p)}">${esc(t(p.status))}</span>
        </div>
        <h1 data-split>${esc(t(p.title))}</h1>
        <div class="case-intro">
          <p class="case-lead reveal">${esc(t(p.short))}</p>
          <dl class="case-facts reveal">
            ${p.client ? `<div><dt class="mono">${T.client}</dt><dd>${esc(t(p.client))}</dd></div>` : ""}
            <div><dt class="mono">${T.category}</dt><dd>${esc(TPL.categoryLabel(p, L))} · ${esc(t(p.type))}</dd></div>
            <div><dt class="mono">${T.status}</dt><dd>${esc(t(p.status))}</dd></div>
            ${p.demo || p.github ? `<div><dt class="mono">${fr ? "Liens" : "Links"}</dt><dd class="case-links">
              ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${fr ? "Voir la démo" : "Live demo"} ↗</a>` : ""}
              ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}</dd></div>` : ""}
          </dl>
        </div>
      </header>
    </div>

    ${shots.length ? `
    <div class="case-cover" data-reveal-media>
      <div class="container">
        <button type="button" class="case-cover-btn" data-cover aria-label="${esc(T.open)} : ${esc(shots[0].caption)}">
          ${TPL.browser(shots[0].src, shots[0].caption, true)}
          <span class="slide-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
        </button>
      </div>
    </div>` : ""}

    ${p.metrics ? `
    <div class="container case-results reveal">
      <h2 class="card-label mono">${fr ? "Chiffres clés" : "Key figures"}</h2>
      ${TPL.metrics(p, L)}
    </div>` : ""}

    <div class="container case-layout">
      <nav class="case-toc" aria-label="${fr ? "Sommaire" : "Contents"}">
        <ol class="mono">
          ${sections.map((s, i) => `<li><a href="#${s.id}"><span>${TPL.pad(i + 1)}</span>${esc(s.label)}</a></li>`).join("")}
          ${hasGallery ? `<li><a href="#${galleryId}"><span>${TPL.pad(sections.length + 1)}</span>${T.gallery}</a></li>` : ""}
        </ol>
      </nav>
      <div class="case-main">
        ${sections.map((s, i) => `
        <section class="case-block reveal" id="${s.id}">
          <span class="mono case-n">${TPL.pad(i + 1)}</span>
          <div><h2>${esc(s.label)}</h2>${s.html}</div>
        </section>`).join("")}
      </div>
    </div>

    ${hasGallery ? `
    <section class="case-gallery" id="${galleryId}">
      <div class="container case-gallery-head">
        <span class="mono case-n">${TPL.pad(sections.length + 1)}</span>
        <h2 data-split>${T.gallery}</h2>
        ${p.gallery && p.gallery.note ? `<p class="gallery-note reveal">${esc(t(p.gallery.note))}</p>` : ""}
      </div>
      <div class="case-gallery-rail" data-reveal-media>${TPL.gallery(p, L, "rail")}</div>
    </section>` : ""}

    <div class="container">
      <nav class="case-nav" aria-label="${fr ? "Autres projets" : "Other projects"}">
        ${navCard(prev, "prev")}
        ${navCard(next, "next")}
      </nav>
    </div>`;

  box.querySelector("[data-cover]")?.addEventListener("click", (e) => Lightbox.open(shots, 0, e.currentTarget));
  enhance(box);

  // Sommaire : section en cours de lecture
  const links = [...box.querySelectorAll(".case-toc a")];
  if (links.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach((a) => { const s = box.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
  }
}

document.addEventListener("portfolio:rendered", renderProjectDetail);
