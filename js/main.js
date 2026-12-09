/* ============================================================
   MAIN.JS — Logique commune : thème, i18n, nav mobile,
   animations au scroll, formulaire contact, données statiques.
   ============================================================ */

/* ---------- UTILITAIRES ---------- */
function t(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] || obj.fr || "";
}
function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return [...root.querySelectorAll(sel)]; }

/* ---------- STATE ---------- */
const state = {
  lang: localStorage.getItem("portfolio-lang") || "fr",
  theme: localStorage.getItem("portfolio-theme") || "light"
};

/* ---------- THEME ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  state.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
}
function toggleTheme() {
  applyTheme(state.theme === "light" ? "dark" : "light");
}
applyTheme(state.theme);

/* ---------- LANGUE ---------- */
function applyLang(lang) {
  state.lang = lang;
  localStorage.setItem("portfolio-lang", lang);
  document.documentElement.lang = lang;
  const btn = $("#langToggle");
  if (btn) btn.textContent = lang === "fr" ? "EN" : "FR";
  renderAll();
}

/* ---------- HEADER / NAV ---------- */
const hamburger = $("#hamburger");
const nav = $("#nav");
if (hamburger && nav) {
  hamburger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- RENDER DYNAMIQUE ---------- */

// Hero text
function renderHero() {
  const textEl = $("[data-i18n='hero.text']");
  if (textEl) textEl.textContent = t(portfolioData.personal.heroText);
  const locEl = $("[data-i18n='hero.location']");
  if (locEl) locEl.textContent = t(portfolioData.personal.location);
  const mobEl = $("[data-i18n='hero.mobility']");
  if (mobEl) mobEl.textContent = t(portfolioData.personal.mobility);
  const availEl = $("[data-i18n='hero.available']");
  if (availEl) availEl.textContent = t(portfolioData.personal.available);
  const titleEl = $("[data-i18n='hero.title']");
  if (titleEl) titleEl.textContent = t(portfolioData.personal.title);
    // ===== PHOTO DANS LE HERO =====
  const heroPhoto = $("#heroPhoto");
  const heroPhotoImg = $("#heroPhotoImg");
  if (heroPhoto && heroPhotoImg) {
    const hasPhoto = portfolioData.personal.showPhoto &&
                     portfolioData.personal.photo &&
                     portfolioData.personal.photo.trim() !== "";
    if (hasPhoto) {
      heroPhotoImg.src = portfolioData.personal.photo;
      heroPhoto.hidden = false;
    } else {
      heroPhoto.hidden = true;
    }
  }
}

// About text + stats
function renderAbout() {
  const aboutText = $("[data-i18n='about.text']");
  if (aboutText) aboutText.textContent = t(portfolioData.about);

  const statsGrid = $("#statsGrid");
  if (statsGrid) {
    statsGrid.innerHTML = portfolioData.stats.map(s => `
      <div class="stat">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${t(s.label)}</div>
      </div>`).join("");
  }
  const emailEl = $("#aboutEmail");
  if (emailEl) {
    emailEl.textContent = portfolioData.personal.email;
  }
}

// Compétences
function renderSkills() {
  const grid = $("#skillsGrid");
  if (!grid) return;
  grid.innerHTML = portfolioData.skills.map(cat => `
    <div class="skill-card reveal">
      <h3>${t(cat.category)}</h3>
      <div class="chips">
        ${cat.items.map(i => `<span class="chip">${i}</span>`).join("")}
      </div>
    </div>`).join("");
  observeReveals();
}

// Expérience
function renderExperience() {
  const tl = $("#experienceTimeline");
  if (!tl) return;
  tl.innerHTML = portfolioData.experiences.map(exp => `
    <div class="timeline-item reveal">
      <div class="timeline-head">
        <span class="timeline-role">${t(exp.role)}</span>
        <span class="timeline-period">${t(exp.period)}</span>
      </div>
      <div class="timeline-company">${t(exp.company)}</div>
      <ul>${exp.bullets[state.lang].map(b => `<li>${b}</li>`).join("")}</ul>
    </div>`).join("");
  observeReveals();
}

// Formation
function renderEducation() {
  const tl = $("#educationTimeline");
  if (!tl) return;
  tl.innerHTML = portfolioData.education.map(e => `
    <div class="timeline-item reveal">
      <div class="timeline-head">
        <span class="timeline-role">${t(e.title)}</span>
        <span class="timeline-period">${t(e.period)}</span>
      </div>
    </div>`).join("");
  observeReveals();
}

// Associatif + langues + qualités + intérêts
function renderExtras() {
  const assocRole = $("#assocRole");
  if (assocRole) assocRole.textContent = t(portfolioData.associative.role);
  const assocPeriod = $("#assocPeriod");
  if (assocPeriod) assocPeriod.textContent = t(portfolioData.associative.period);
  const assocDesc = $("#assocDesc");
  if (assocDesc) assocDesc.textContent = t(portfolioData.associative.description);

  const langList = $("#langList");
  if (langList) {
    langList.innerHTML = portfolioData.languages.map(l => `
      <div class="lang-item">
        <strong>${t(l.name)}</strong>
        <span class="lang-level">${t(l.level)}</span>
      </div>`).join("");
  }

  const qualitiesGrid = $("#qualitiesGrid");
  if (qualitiesGrid) {
    const icons = { autonomy: "🧭", team: "🤝", adapt: "🔄", problem: "🧩", learn: "⚡", reliability: "🛡️" };
    qualitiesGrid.innerHTML = portfolioData.qualities.map(q => `
      <div class="quality-card">
        <span class="q-icon">${icons[q.key] || "•"}</span>
        <span>${t(q)}</span>
      </div>`).join("");
  }

  const interestsList = $("#interestsList");
  if (interestsList) {
    interestsList.innerHTML = portfolioData.interests.map(i => `<span class="chip">${t(i)}</span>`).join("");
  }

  const problemText = $("[data-i18n='problem.text']");
  if (problemText) problemText.textContent = t(portfolioData.problemSolving);
}

// Projets (aperçu accueil)
function renderHomeProjects() {
  const grid = $("#homeProjectsGrid");
  if (!grid) return;
  grid.innerHTML = portfolioData.projects.slice(0, 6).map(p => projectCard(p)).join("");
  observeReveals();
}

// Carte projet réutilisable (aussi utilisée dans projects.js)
function projectCard(p) {
  const statusClass = p.status.fr === "Réalisé" ? "status-delivered"
    : p.status.fr === "En cours" ? "status-progress" : "status-other";
  return `
    <a href="project.html?id=${p.id}" class="project-card reveal" aria-label="${t(p.title)}">
      <div class="project-thumb">
        ${p.images && p.images[0] ? `<img src="${p.images[0]}" alt="${t(p.title)}" loading="lazy">` : `<span>{ ${p.technologies[0] || "code"} }</span>`}
      </div>
      <div class="project-body">
        <div class="project-tags">
          <span class="tag-status ${statusClass}">${t(p.status)}</span>
          <span class="tag-type">${t(p.type)}</span>
        </div>
        <h3 class="project-title">${t(p.title)}</h3>
        <p class="project-desc">${t(p.short)}</p>
        <div class="project-tech">
          ${p.technologies.slice(0, 4).map(tech => `<span class="tech-badge">${tech}</span>`).join("")}
        </div>
        <span class="project-link">
          ${state.lang === "fr" ? "Voir le projet" : "View project"}
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </div>
    </a>`;
}

// Contact / footer
function renderContact() {
  const email = portfolioData.personal.email;
  const phone = portfolioData.personal.phone;
  const ce = $("#contactEmail"); if (ce) { ce.textContent = email; ce.href = "mailto:" + email; }
  const cp = $("#contactPhone"); if (cp) { cp.textContent = phone; cp.href = "tel:" + phone.replace(/\s/g, ""); }
  const fe = $("#footerEmail"); if (fe) { fe.textContent = email; fe.href = "mailto:" + email; }
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
}

// Formulaire contact (mailto par défaut, remplaçable)
function initContactForm() {
  const form = $("#contactForm");
  if (!form) return;
  const status = $("#formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = state.lang === "fr" ? "Merci de remplir tous les champs." : "Please fill all fields.";
      status.className = "form-status error";
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent(`[Portfolio] ${data.get("subject")}`);
    const body = encodeURIComponent(
      `Nom/Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
    status.textContent = state.lang === "fr"
      ? "Votre client e-mail va s'ouvrir. Merci !"
      : "Your email client will open. Thank you!";
    status.className = "form-status success";
    form.reset();
  });
}

/* ---------- I18N : libellés statiques ---------- */
const staticTranslations = {
  fr: {
    "nav.home": "Accueil", "nav.about": "À propos", "nav.skills": "Compétences",
    "nav.experience": "Expérience", "nav.projects": "Projets", "nav.education": "Formation",
    "nav.contact": "Contact", "nav.contactMe": "Me contacter",
    "about.title": "À propos de moi", "about.quick": "En bref", "about.role": "Rôle",
    "about.location": "Localisation", "about.mobilityLabel": "Mobilité", "about.email": "Email",
    "skills.title": "Compétences techniques",
    "exp.title": "Expérience professionnelle",
    "projects.title": "Projets sélectionnés",
    "projects.sub": "Un aperçu de mes réalisations. Retrouvez tous les projets sur la page dédiée.",
    "projects.all": "Voir tous les projets",
    "projects.pageTitle": "Tous mes projets",
    "projects.pageSub": "SaaS, applications web et desktop — filtres par catégorie, statut et type.",
    "projects.empty": "Aucun projet ne correspond à ces filtres.",
    "edu.title": "Formation",
    "assoc.title": "Expérience associative",
    "lang.title": "Langues", "qual.title": "Qualités",
    "problem.title": "Résolution de problèmes",
    "interests.title": "Centres d'intérêt",
    "contact.title": "Travaillons ensemble",
    "form.name": "Nom", "form.email": "Email", "form.subject": "Sujet",
    "form.message": "Message", "form.send": "Envoyer le message",
    "form.note": "Ce formulaire ouvre votre client e-mail (mailto). Pour une intégration pro, remplacez l'action par Formspree ou EmailJS.",
    "hero.viewProjects": "Voir mes projets", "hero.contact": "Me contacter",
    "hero.cv": "Télécharger mon CV"
  },
  en: {
    "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills",
    "nav.experience": "Experience", "nav.projects": "Projects", "nav.education": "Education",
    "nav.contact": "Contact", "nav.contactMe": "Contact me",
    "about.title": "About me", "about.quick": "Quick facts", "about.role": "Role",
    "about.location": "Location", "about.mobilityLabel": "Mobility", "about.email": "Email",
    "skills.title": "Technical skills",
    "exp.title": "Professional experience",
    "projects.title": "Selected projects",
    "projects.sub": "A preview of my work. Browse all projects on the dedicated page.",
    "projects.all": "View all projects",
    "projects.pageTitle": "All my projects",
    "projects.pageSub": "SaaS, web and desktop applications — filter by category, status and type.",
    "projects.empty": "No project matches these filters.",
    "edu.title": "Education",
    "assoc.title": "Associative experience",
    "lang.title": "Languages", "qual.title": "Qualities",
    "problem.title": "Problem solving",
    "interests.title": "Interests",
    "contact.title": "Let's work together",
    "form.name": "Name", "form.email": "Email", "form.subject": "Subject",
    "form.message": "Message", "form.send": "Send message",
    "form.note": "This form opens your email client (mailto). For production, replace the action with Formspree or EmailJS.",
    "hero.viewProjects": "View my projects", "hero.contact": "Contact me",
    "hero.cv": "Download my CV"
  }
};

function translateStaticUI() {
  $$("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const label = staticTranslations[state.lang][key];
    if (label) el.textContent = label;
  });
}

/* ---------- REVEAL AU SCROLL ---------- */
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  $$(".reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}

/* ---------- RENDER ALL ---------- */
function renderAll() {
  translateStaticUI();
  renderHero();
  renderAbout();
  renderSkills();
  renderExperience();
  renderEducation();
  renderExtras();
  renderHomeProjects();
  renderContact();
  // Les scripts spécifiques (projects.js, project-detail.js) écoutent cet event
  document.dispatchEvent(new CustomEvent("portfolio:rendered"));
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = $("#themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  const langBtn = $("#langToggle");
  if (langBtn) langBtn.addEventListener("click", () => applyLang(state.lang === "fr" ? "en" : "fr"));

  applyLang(state.lang);
  initContactForm();
  observeReveals();
});
/* ============================================================
   EFFETS PREMIUM — ajoutés à la fin de main.js
   Tout est additif : supprime ce bloc pour revenir en arrière
   ============================================================ */

/* ---------- 1. Barre de progression de lecture ---------- */
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = pct + "%";
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------- 2. Glow + tilt 3D sur les cartes projets ---------- */
function initProjectCardEffects() {
  const isDesktop = window.matchMedia("(min-width: 1025px) and (hover: hover)").matches;
  const cards = document.querySelectorAll(".project-card");

  cards.forEach(card => {
    // --- DESKTOP : Suivi de la souris (Tilt 3D) ---
    if (isDesktop) {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        const rx = ((y / rect.height) - .5) * -6;
        const ry = ((x / rect.width) - .5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    } 
    // --- MOBILE : Mise à jour du Glow au toucher (Tap) ---
    else {
      card.addEventListener("touchstart", (e) => {
        const rect = card.getBoundingClientRect();
        const touch = e.touches[0];
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
      }, { passive: true });
    }
  });
}

/* ---------- 3. Compteur animé sur les stats ---------- */
function animateCounter(el, target, duration = 1400) {
  const start = performance.now();
  const isYear = target >= 1900 && target <= 2100;
  const from = isYear ? target - 30 : 0;
  const to = target;
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
    const val = Math.round(from + (to - from) * eased);
    el.textContent = isYear ? String(val) : val + (el.dataset.suffix || "");
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = String(to) + (el.dataset.suffix || "");
  };
  requestAnimationFrame(step);
}

function initStatsCounters() {
  const stats = document.querySelectorAll(".stat-value");
  if (!stats.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const raw = el.textContent.trim();
      const match = raw.match(/^(\d+)(\+?)$/);
      if (!match) return;
      const num = parseInt(match[1], 10);
      const suffix = match[2] || "";
      el.dataset.suffix = suffix;
      animateCounter(el, num);
      el.parentElement.classList.add("counting");
      setTimeout(() => el.parentElement.classList.remove("counting"), 1500);
      io.unobserve(el);
    });
  }, { threshold: .4 });
  stats.forEach(s => io.observe(s));
}

/* ---------- 4. Re-init des effets après rendu dynamique ---------- */
function reinitEffects() {
  initProjectCardEffects();
  initStatsCounters();
}

/* ---------- 5. Initialisation globale des effets ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  // délai court pour laisser renderAll() finir de générer les cartes
  setTimeout(reinitEffects, 50);
  // ré-applique après changement de langue (les cartes sont régénérées)
  document.addEventListener("portfolio:rendered", () => {
    setTimeout(reinitEffects, 50);
  });
});