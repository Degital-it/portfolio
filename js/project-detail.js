/* ============================================================
   PROJECT-DETAIL.JS — version pro
   ============================================================ */

function getProjectId() {
  return new URLSearchParams(window.location.search).get("id");
}

/* --- Icônes SVG pro (inline, pas de dépendance) --- */
const ICONS = {
  back: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  desc: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
  context: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>`,
  problem: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/></svg>`,
  solution: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z"/></svg>`,
  features: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  tech: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  role: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>`,
  link: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  demo: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`
};

function renderProjectDetail() {
  const container = document.getElementById("projectContainer");
  if (!container) return;

  const id = getProjectId();
  const project = portfolioData.projects.find(p => p.id === id);
  const isFR = state.lang === "fr";

  if (!project) {
    container.innerHTML = `
      <a href="projects.html" class="back-link">${ICONS.back} ${isFR ? "Retour aux projets" : "Back to projects"}</a>
      <div class="detail-empty">
        <h1>${isFR ? "Projet introuvable" : "Project not found"}</h1>
        <p>${isFR ? "Ce projet n'existe pas ou a été déplacé." : "This project does not exist or has been moved."}</p>
      </div>`;
    return;
  }

  document.title = `${t(project.title)} — Hicham Mellal`;

  const statusClass = project.status.fr === "Réalisé" ? "status-delivered"
    : project.status.fr === "En cours" ? "status-progress" : "status-other";

  const hasGithub = project.github && project.github.trim() !== "";
  const hasDemo = project.demo && project.demo.trim() !== "";
  const images = project.images && project.images.length ? project.images : [];

  container.innerHTML = `
    <a href="projects.html" class="back-link">${ICONS.back} ${isFR ? "Retour aux projets" : "Back to projects"}</a>

    <header class="detail-hero">
      <div class="detail-hero-meta">
        <span class="tag-status ${statusClass}">${t(project.status)}</span>
        <span class="tag-type">${t(project.type)}</span>
        <span class="tag-type tag-cat">${project.category.toUpperCase()}</span>
      </div>
      <h1 class="detail-hero-title">${t(project.title)}</h1>
      <p class="detail-hero-client">${t(project.client)}</p>
    </header>

    ${images.length ? `
      <div class="detail-gallery">
        ${images.map((src, i) => `
          <figure class="detail-gallery-item ${i === 0 ? "is-main" : ""}">
            <img src="${src}" alt="${t(project.title)} — ${i + 1}" loading="lazy">
          </figure>`).join("")}
      </div>` : ""}

    <div class="detail-layout">
      <main class="detail-main">
        <section class="detail-block">
          <h2 class="detail-block-title">${ICONS.desc}<span>${isFR ? "Description" : "Description"}</span></h2>
          <p class="detail-block-text">${t(project.short)}</p>
        </section>

        <section class="detail-block">
          <h2 class="detail-block-title">${ICONS.context}<span>${isFR ? "Contexte" : "Context"}</span></h2>
          <p class="detail-block-text">${t(project.context)}</p>
        </section>

        <section class="detail-block">
          <h2 class="detail-block-title">${ICONS.problem}<span>${isFR ? "Problème" : "Problem"}</span></h2>
          <p class="detail-block-text">${t(project.problem)}</p>
        </section>

        <section class="detail-block">
          <h2 class="detail-block-title">${ICONS.solution}<span>${isFR ? "Solution" : "Solution"}</span></h2>
          <p class="detail-block-text">${t(project.solution)}</p>
        </section>

        <section class="detail-block">
          <h2 class="detail-block-title">${ICONS.features}<span>${isFR ? "Fonctionnalités clés" : "Key features"}</span></h2>
          <ul class="detail-features">
            ${project.features[state.lang].map(f => `<li>${f}</li>`).join("")}
          </ul>
        </section>
      </main>

      <aside class="detail-side">
        <div class="side-card">
          <h3 class="side-card-title">${ICONS.tech}<span>${isFR ? "Stack technique" : "Tech stack"}</span></h3>
          <div class="chips">
            ${project.technologies.map(tech => `<span class="chip">${tech}</span>`).join("")}
          </div>
        </div>

        <div class="side-card">
          <h3 class="side-card-title">${ICONS.role}<span>${isFR ? "Mon rôle" : "My role"}</span></h3>
          <p class="side-card-text">${t(project.role)}</p>
        </div>

        ${(hasGithub || hasDemo) ? `
          <div class="side-card">
            <h3 class="side-card-title">${ICONS.link}<span>${isFR ? "Liens" : "Links"}</span></h3>
            <div class="side-links">
              ${hasDemo ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-primary">${ICONS.demo} ${isFR ? "Voir la démo" : "View demo"}</a>` : ""}
              ${hasGithub ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn-outline">${ICONS.github} GitHub</a>` : ""}
            </div>
          </div>` : ""}
      </aside>
    </div>
  `;
}

document.addEventListener("portfolio:rendered", renderProjectDetail);
document.addEventListener("DOMContentLoaded", () => setTimeout(renderProjectDetail, 0));