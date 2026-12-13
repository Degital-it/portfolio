# Portfolio — Hicham Mellal

Portfolio de **Hicham Mellal**, développeur Full-Stack (Laravel, React, TypeScript, PostgreSQL), basé en Algérie et ouvert aux opportunités internationales.

🌐 **En ligne :** https://hicham-mellal.netlify.app · version anglaise : https://hicham-mellal.netlify.app/?lang=en

> *Personal portfolio of Hicham Mellal, Full-Stack Developer (Laravel, React, TypeScript, PostgreSQL). Available in French and English.*

## Contenu

- Profil, compétences, expérience, formation, langues
- Projets avec page détaillée (contexte, problème, solution, rôle, stack), dont **Rentivo**, un SaaS multi-agences (Laravel 13, PostgreSQL avec Row Level Security, React + TypeScript)
- CV téléchargeable en français et en anglais
- Bascule FR / EN, thème clair / sombre

## Technique

HTML, CSS et JavaScript sans framework ni dépendance. Tout le contenu (FR et EN) est dans **`js/data.js`**.

Design éditorial (Space Grotesk, Instrument Serif, Inter, JetBrains Mono ; accent vert acide), projets présentés en grand avec des compositions variées, galeries de captures (flèches, progression, glisser/swipe, plein écran au clavier et au doigt), animations au défilement qui respectent `prefers-reduced-motion`.

Pour ajouter une capture : déposer le `.webp` dans `assets/images/`, l'ajouter au projet dans `js/data.js` (`images` ou `gallery.items`) et indiquer ses dimensions dans `SIZES` en haut de `js/templates.js` (évite les sauts de mise en page).

| Fichier | Rôle |
|---|---|
| `js/data.js` | toutes les données du site (textes FR/EN, projets, compétences) |
| `js/templates.js` | gabarits HTML partagés avec le pré-rendu, dimensions des images |
| `js/main.js` | thème, langue, rendu des sections, animations, galeries, plein écran, navigation |
| `js/projects.js`, `js/project-detail.js` | page des projets et page de détail |
| `scripts/prerender.mjs` | écrit le contenu français directement dans le HTML (SEO) |

## Modifier le site

1. Modifier `js/data.js`.
2. Lancer `node scripts/prerender.mjs` (Node.js 18 ou plus récent) pour mettre à jour le HTML lu par Google et LinkedIn.
3. Commit + push. Si Netlify est relié au dépôt, il relance lui-même le pré-rendu (`netlify.toml`).


## Aperçu local

```bash
python -m http.server 8000
# puis ouvrir http://localhost:8000
```
