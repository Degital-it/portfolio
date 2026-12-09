/* ============================================================
   PROJECTS.JS — Page projects.html : filtres + grille complète
   ============================================================ */

let currentFilter = "all";

function renderProjectsPage() {
  const grid = document.getElementById("projectsGrid");
  const filters = document.getElementById("filters");
  if (!grid || !filters) return;

  filters.innerHTML = projectFilters.map((f) => `
    <button class="filter ${f.key === currentFilter ? "active" : ""}" data-filter="${f.key}" aria-pressed="${f.key === currentFilter}">
      ${state.lang === "fr" ? f.fr : f.en}
    </button>`).join("");
  filters.querySelectorAll(".filter").forEach((btn) => btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    renderProjectsPage();
  }));

  const list = portfolioData.projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => currentFilter === "all" || p.filters.includes(currentFilter));
  grid.innerHTML = list.map(({ p, i }) => TPL.card(p, state.lang, i + 1)).join("");
  document.getElementById("emptyState").hidden = list.length > 0;
  observeReveals();
  bindGlow();
}

document.addEventListener("portfolio:rendered", renderProjectsPage);
