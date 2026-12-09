/* ============================================================
   PRERENDER.MJS — écrit le contenu de js/data.js (en français)
   directement dans index.html et projects.html.

   Pourquoi : sans ça, Google, LinkedIn et les outils des recruteurs
   qui ne lancent pas JavaScript voient des sections vides.
   Le JavaScript du site remplace ensuite ce contenu comme avant
   (bascule FR/EN, animations), rien ne change pour le visiteur.

   À lancer après chaque modification de js/data.js :
       node scripts/prerender.mjs
   (Node.js 18+, aucune dépendance.) Le script peut être relancé
   autant de fois que nécessaire : il remplace l'ancien contenu.
   ============================================================ */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  readFileSync(join(root, "js/data.js"), "utf8") + "\n;this.portfolioData = portfolioData;",
  ctx
);
const data = ctx.portfolioData;

const esc = (v) => String(v ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fr = (obj) => (typeof obj === "string" ? obj : obj?.fr ?? "");

/* ---------- Gabarits (mêmes classes CSS que js/main.js) ---------- */
const stats = () => data.stats.map((s) => `
      <div class="stat"><div class="stat-value">${esc(s.value)}</div><div class="stat-label">${esc(fr(s.label))}</div></div>`).join("");

const skills = () => data.skills.map((c) => `
      <div class="skill-card"><h3>${esc(fr(c.category))}</h3><div class="chips">${c.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`).join("");

const experience = () => data.experiences.map((e) => `
      <div class="timeline-item">
        <div class="timeline-head"><span class="timeline-role">${esc(fr(e.role))}</span><span class="timeline-period">${esc(fr(e.period))}</span></div>
        <div class="timeline-company">${esc(fr(e.company))}</div>
        <ul>${e.bullets.fr.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </div>`).join("");

const education = () => data.education.map((e) => `
      <div class="timeline-item"><div class="timeline-head"><span class="timeline-role">${esc(fr(e.title))}</span><span class="timeline-period">${esc(fr(e.period))}</span></div></div>`).join("");

const languages = () => data.languages.map((l) => `
      <div class="lang-item"><strong>${esc(fr(l.name))}</strong><span class="lang-level">${esc(fr(l.level))}</span></div>`).join("");

const qualities = () => data.qualities.map((q) => `
      <div class="quality-card"><span>${esc(q.fr)}</span></div>`).join("");

const interests = () => data.interests.map((i) => `<span class="chip">${esc(fr(i))}</span>`).join("");

const card = (p) => {
  const status = p.status.fr === "Réalisé" ? "status-delivered"
    : p.status.fr.startsWith("En cours") ? "status-progress" : "status-other";
  const img = p.images?.[0]
    ? `<img src="${esc(p.images[0])}" alt="${esc(fr(p.title))}" loading="lazy">`
    : `<span>{ ${esc(p.technologies[0] || "code")} }</span>`;
  return `
      <a href="project.html?id=${esc(p.id)}" class="project-card" aria-label="${esc(fr(p.title))}">
        <div class="project-thumb">${img}</div>
        <div class="project-body">
          <div class="project-tags"><span class="tag-status ${status}">${esc(fr(p.status))}</span><span class="tag-type">${esc(fr(p.type))}</span></div>
          <h3 class="project-title">${esc(fr(p.title))}</h3>
          <p class="project-desc">${esc(fr(p.short))}</p>
          <div class="project-tech">${p.technologies.slice(0, 4).map((t) => `<span class="tech-badge">${esc(t)}</span>`).join("")}</div>
          <span class="project-link">Voir le projet</span>
        </div>
      </a>`;
};

/* ---------- Injection ---------- */
// Remplit l'élément qui porte `attr` (ex. id="skillsGrid"), entre des marqueurs
// <!--pr--> ... <!--/pr--> pour pouvoir relancer le script sans doublons.
function fill(html, attr, content, tag = "div") {
  const re = new RegExp(`(<${tag}[^>]*${attr}[^>]*>)(?:<!--pr-->[\\s\\S]*?<!--/pr-->)?(</${tag}>)`);
  if (!re.test(html)) throw new Error(`Élément introuvable : <${tag} ${attr}>`);
  return html.replace(re, (_, open, close) => `${open}<!--pr-->${content}<!--/pr-->${close}`);
}

function processFile(name, steps) {
  const path = join(root, name);
  const raw = readFileSync(path, "utf8");
  const crlf = raw.includes("\r\n");
  let html = raw.replace(/\r\n/g, "\n");
  for (const [attr, content, tag] of steps) html = fill(html, attr, content, tag);
  writeFileSync(path, crlf ? html.replace(/\n/g, "\r\n") : html);
  console.log(`✔ ${name} : ${steps.length} blocs pré-rendus`);
}

processFile("index.html", [
  [`data-i18n="hero.text"`, esc(fr(data.personal.heroText)), "p"],
  [`data-i18n="about.text"`, esc(fr(data.about)), "p"],
  [`id="statsGrid"`, stats()],
  [`id="aboutEmail"`, esc(data.personal.email), "strong"],
  [`id="skillsGrid"`, skills()],
  [`id="experienceTimeline"`, experience()],
  [`id="homeProjectsGrid"`, data.projects.slice(0, 6).map(card).join("")],
  [`id="educationTimeline"`, education()],
  [`id="assocRole"`, esc(fr(data.associative.role)), "h3"],
  [`id="assocPeriod"`, esc(fr(data.associative.period)), "span"],
  [`id="assocDesc"`, esc(fr(data.associative.description)), "p"],
  [`id="langList"`, languages()],
  [`id="qualitiesGrid"`, qualities()],
  [`data-i18n="problem.text"`, esc(fr(data.problemSolving)), "p"],
  [`id="interestsList"`, interests()],
]);

processFile("projects.html", [
  [`id="projectsGrid"`, data.projects.map(card).join("")],
]);
