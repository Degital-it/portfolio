/* ============================================================
   PRERENDER.MJS — écrit le contenu (en français) directement
   dans index.html et projects.html.

   Pourquoi : sans ça, Google, LinkedIn et les outils des recruteurs
   qui ne lancent pas JavaScript verraient des sections vides.
   Le HTML vient des MÊMES gabarits que le site (js/templates.js),
   le JavaScript le remplace ensuite au chargement (FR/EN, animations).

   À lancer après chaque modification de js/data.js :
       node scripts/prerender.mjs
   (Node.js 18+, aucune dépendance. Relançable sans doublons.)
   ============================================================ */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = vm.createContext({});
vm.runInContext(
  readFileSync(join(root, "js/data.js"), "utf8") + "\n;globalThis.portfolioData = portfolioData;" +
  readFileSync(join(root, "js/templates.js"), "utf8"),
  ctx
);
const { portfolioData: d, TPL } = ctx;
const L = "fr";

const featured = d.projects.find((p) => p.featured);
const others = d.projects.filter((p) => p !== featured);

const blocks = {
  heroText: TPL.esc(TPL.tr(d.personal.heroText, L)),
  marquee: TPL.marquee(d),
  about: TPL.esc(TPL.tr(d.about, L)),
  stats: TPL.stats(d, L),
  languages: TPL.languages(d, L),
  qualities: TPL.qualities(d, L),
  skills: TPL.skills(d, L),
  experience: TPL.experience(d, L),
  education: TPL.education(d, L),
  assocRole: TPL.esc(TPL.tr(d.associative.role, L)),
  assocPeriod: TPL.esc(TPL.tr(d.associative.period, L)),
  assocDesc: TPL.esc(TPL.tr(d.associative.description, L)),
  featured: featured ? TPL.featured(featured, L) : "",
  homeProjects: others.slice(0, 4).map((p, i) => TPL.card(p, L, i + 2)).join(""),
  allProjects: d.projects.map((p, i) => TPL.card(p, L, i + 1)).join("")
};

// Remplit chaque élément data-pr="clé" entre des marqueurs <!--pr-->…<!--/pr-->
function processFile(name) {
  const path = join(root, name);
  const raw = readFileSync(path, "utf8");
  const crlf = raw.includes("\r\n");
  let html = raw.replace(/\r\n/g, "\n");
  let count = 0;
  html = html.replace(
    /(<(\w+)[^>]*\sdata-pr="(\w+)"[^>]*>)(?:<!--pr-->[\s\S]*?<!--\/pr-->)?(<\/\2>)/g,
    (all, open, tag, key, close) => {
      if (!(key in blocks)) throw new Error(`Bloc inconnu : ${key}`);
      count++;
      return `${open}<!--pr-->${blocks[key]}<!--/pr-->${close}`;
    }
  );
  writeFileSync(path, crlf ? html.replace(/\n/g, "\r\n") : html);
  console.log(`✔ ${name} : ${count} blocs pré-rendus`);
}

processFile("index.html");
processFile("projects.html");
