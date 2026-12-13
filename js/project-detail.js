/* ============================================================
   PROJECT-DETAIL.JS — Page project.html?id=... (étude de cas)
   ============================================================ */

function renderProjectDetail() {
  const box = document.getElementById("projectContainer");
  if (!box) return;
  const L = state.lang, fr = L === "fr";
  const id = new URLSearchParams(location.search).get("id");
  const list = portfolioData.projects;
  const index = list.findIndex((p) => p.id === id);
  const p = list[index];
  const esc = TPL.esc;

  if (!p) {
    box.innerHTML = `
      <a href="projects.html" class="back mono">${staticTranslations[L]["detail.back"]}</a>
      <div class="case-empty"><h1>${fr ? "Projet introuvable" : "Project not found"}</h1></div>`;
    return;
  }

  document.title = `${t(p.title)} — Hicham Mellal`;
  const next = list[(index + 1) % list.length];
  const block = (n, title, text) => `
    <section class="case-block reveal">
      <span class="mono case-n">${n}</span>
      <div><h2>${title}</h2><p>${esc(text)}</p></div>
    </section>`;

  box.innerHTML = `
    <a href="projects.html" class="back mono">${staticTranslations[L]["detail.back"]}</a>

    <header class="case-hero">
      <p class="eyebrow mono">${esc(t(p.type))} · ${esc(t(p.status))}</p>
      <h1>${esc(t(p.title))}</h1>
      <p class="case-lead">${esc(t(p.short))}</p>
      ${p.metrics ? `<ul class="metrics">${p.metrics.map((m) => `<li><strong>${esc(m.value)}</strong><span>${esc(t(m.label))}</span></li>`).join("")}</ul>` : ""}
    </header>

    ${p.images && p.images.length ? `<div class="case-visual reveal">${TPL.browser(p.images[0], t(p.title), true)}</div>` : ""}

    <div class="case-layout">
      <div class="case-main">
        ${block("01", fr ? "Contexte" : "Context", t(p.context))}
        ${block("02", fr ? "Problème" : "Problem", t(p.problem))}
        ${block("03", "Solution", t(p.solution))}
        <section class="case-block reveal">
          <span class="mono case-n">04</span>
          <div>
            <h2>${fr ? "Fonctionnalités clés" : "Key features"}</h2>
            <ul class="checks">${(p.features[L] || p.features.fr).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          </div>
        </section>
      </div>

      <aside class="case-side">
        <div class="side-card glow">
          <h3 class="card-label mono">Stack</h3>
          <ul class="tags">${p.technologies.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="side-card glow">
          <h3 class="card-label mono">${fr ? "Mon rôle" : "My role"}</h3>
          <p>${esc(t(p.role))}</p>
        </div>
        ${p.demo || p.github ? `
        <div class="side-card glow">
          <h3 class="card-label mono">${fr ? "Liens" : "Links"}</h3>
          <div class="side-links">
            ${p.demo ? `<a class="btn btn-primary btn-small" href="${esc(p.demo)}" target="_blank" rel="noopener">${fr ? "Voir la démo" : "Live demo"} ↗</a>` : ""}
            ${p.github ? `<a class="btn btn-ghost btn-small" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
          </div>
        </div>` : ""}
      </aside>
    </div>

    ${p.gallery && p.gallery.items.length ? `
    <section class="case-gallery reveal">
      <h2>${fr ? "Captures" : "Screenshots"}</h2>
      ${p.gallery.note ? `<p class="gallery-note">${esc(t(p.gallery.note))}</p>` : ""}
      <div class="gallery-grid">
        ${p.gallery.items.map((g) => `
        <figure class="gallery-item">
          <a href="${esc(g.src)}" target="_blank" rel="noopener">${TPL.browser(g.src, t(g.caption))}</a>
          <figcaption>${esc(t(g.caption))}</figcaption>
        </figure>`).join("")}
      </div>
    </section>` : ""}

    <a class="case-next glow" href="project.html?id=${esc(next.id)}">
      <span class="mono">${fr ? "Projet suivant" : "Next project"}</span>
      <strong>${esc(t(next.title))} →</strong>
    </a>`;
  observeReveals();
  bindGlow();
}

document.addEventListener("portfolio:rendered", renderProjectDetail);
