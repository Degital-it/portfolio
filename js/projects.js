/* ============================================================
   PROJECTS.JS — Page projects.html : filtres + grille complète
   ============================================================ */

let currentFilter = "all";

function renderFilters() {
  const container = document.getElementById("filters");
  if (!container) return;
  container.innerHTML = projectFilters.map(f => `
    <button class="filter-btn ${f.key === currentFilter ? "active" : ""}"
      data-filter="${f.key}" role="tab" aria-selected="${f.key === currentFilter}">
      ${state.lang === "fr" ? f.fr : f.en}
    </button>`).join("");

  container.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderProjectGrid();
    });
  });
}

function renderProjectGrid() {
  const grid = document.getElementById("projectsGrid");
  const empty = document.getElementById("emptyState");
  if (!grid) return;

  const filtered = currentFilter === "all"
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.filters.includes(currentFilter));

  if (filtered.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;
  grid.innerHTML = filtered.map(p => projectCard(p)).join("");
  observeReveals();
}

function initProjectsPage() {
  if (!document.getElementById("projectsGrid")) return;
  renderFilters();
  renderProjectGrid();
}

document.addEventListener("portfolio:rendered", initProjectsPage);
document.addEventListener("DOMContentLoaded", () => {
  // fallback si l'event a été émis avant l'enregistrement
  setTimeout(initProjectsPage, 0);
});