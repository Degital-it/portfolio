/* ============================================================
   PROJECTS.JS — Page projects.html : filtres, index et projets
   ============================================================ */

let currentFilter = "all";

function renderProjectsPage() {
  const grid = document.getElementById("projectsGrid");
  const index = document.getElementById("projectsIndex");
  const filters = document.getElementById("filters");
  if (!grid || !filters) return;
  const L = state.lang;
  const all = portfolioData.projects;

  filters.innerHTML = projectFilters
    .map((f) => ({ f, n: f.key === "all" ? all.length : all.filter((p) => p.filters.includes(f.key)).length }))
    .filter(({ n }) => n > 0)
    .map(({ f, n }) => `
    <button type="button" class="filter ${f.key === currentFilter ? "active" : ""}" data-filter="${f.key}" aria-pressed="${f.key === currentFilter}">
      ${L === "fr" ? f.fr : f.en}<sup class="mono">${n}</sup>
    </button>`).join("");
  filters.querySelectorAll(".filter").forEach((btn) => btn.addEventListener("click", () => {
    if (btn.dataset.filter === currentFilter) return;
    currentFilter = btn.dataset.filter;
    grid.classList.add("is-filtering");
    setTimeout(() => { renderProjectsPage(); grid.classList.remove("is-filtering"); }, reduceMotion ? 0 : 180);
  }));

  const list = all
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => currentFilter === "all" || p.filters.includes(currentFilter));
  if (index) index.innerHTML = TPL.index(list, L, all.length);
  grid.innerHTML = TPL.chapters(list, L, all.length);
  document.getElementById("emptyState").hidden = list.length > 0;
  enhance(grid.parentNode);
}

document.addEventListener("portfolio:rendered", renderProjectsPage);
