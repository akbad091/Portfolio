(function () {
  "use strict";

  /* ---------- i18n translations ---------- */
  const translations = {
    en: {
      "meta.title": "Hassan Akbad — Full-Stack Web Developer",
      "meta.description": "Hassan Akbad — Full-Stack Web Development student in Agadir, Morocco. Building responsive, interactive front ends with JavaScript and modern front-end tools.",
      "nav.toggleAriaLabel": "Toggle file explorer",
      "nav.explorer": "Explorer",
      "hero.eyebrow": "available for summer internship — 2026",
      "hero.desc": "First-year <strong>Full-Stack Web Development</strong> student at eWA Digital School, Agadir — I turn Figma designs into responsive, interactive front ends with HTML, CSS and JavaScript, and collaborate with my team on the full-stack picture.",
      "hero.contactBtn": "Get in touch",
      "hero.projectsBtn": "View projects",
      "hero.cvBtn": "Download CV ↓",
      "code.role": "Full-Stack Web Dev Student",
      "code.learning": "back-end basics",
      "code.lang1": "Arabic",
      "code.lang2": "English",
      "code.lang3": "French",
      "code.lookingFor": "Summer internship — Full-Stack / Web Dev",
      "about.card1.title": "Shipped, not just built",
      "about.card1.desc": "Five projects, three of them live right now — solo front-end builds on GitHub Pages, plus TaskFlow and CodeArena, full-stack team apps that pair my front end with a teammate's Node.js/Express backend.",
      "about.card2.title": "Team-first",
      "about.card2.desc": "I work inside a 4-person student team — I own the front-end structure while teammates cover backend and coordination — and I use Git to keep it all in sync.",
      "about.card3.title": "Design-aware",
      "about.card3.desc": "I turn Figma mockups into responsive interfaces myself, so what ships matches what was designed.",
      "projects.title": "Projects",
      "projects.sub": "Five projects this year — solo front-end builds, plus two full-stack team apps with Node.js/Express backends.",
      "omnifood.tagline": "Responsive food-subscription landing page",
      "omnifood.desc": "A multi-section marketing landing page — hero, meals, pricing, testimonials — built to practice responsive layout and cross-browser CSS from a real design brief.",
      "omnifood.feat1": "Fully responsive, mobile-first layout across breakpoints",
      "omnifood.feat2": "Custom icon set and vendor-prefixed styles matched pixel-for-pixel to the brief",
      "etutor.tagline": "E-learning platform UI",
      "etutor.desc": "A four-page responsive e-learning site — home, about, course categories, and contact — plus a dedicated gift-course flow.",
      "etutor.feat1": "Four connected pages with a consistent design system",
      "etutor.feat2": "Page-to-page interactions handled with vanilla JavaScript",
      "quizapp.tagline": "Single-page vanilla JS quiz",
      "quizapp.desc": "A single-page quiz app with question flow, scoring logic and an interactive UI — no backend, pure JavaScript.",
      "quizapp.feat1": "Dynamic question flow and score tracking",
      "quizapp.feat2": "Built entirely with vanilla JavaScript, no frameworks",
      "taskflow.tagline": "Task & team management for student projects",
      "taskflow.desc": "A Kanban-style tool to organize tasks, assign teammates and track project progress — built to manage my own team's workflow. Started on a JSON file store, now migrating to PostgreSQL for persistence.",
      "taskflow.feat1": "Kanban board with modals for task creation/editing",
      "taskflow.feat2": "Team members panel with task assignment by name",
      "taskflow.feat3": "Projects CRUD API built with a teammate on a Node.js/Express backend",
      "codearena.tagline": "Quiz platform to test coding knowledge",
      "codearena.desc": "A quiz app covering HTML, CSS, JavaScript and Python, with authentication and a live leaderboard that tracks personal best scores per category and difficulty.",
      "codearena.feat1": "Register / login / forgot-password flow with bcrypt + JWT",
      "codearena.feat2": "Leaderboard with upsert logic by user, category and difficulty",
      "codearena.feat3": "10 easy + 10 medium questions per category, JSON-backed database",
      "status.deployed": "deployed",
      "status.inProgress": "in progress",
      "status.noProblems": "● no problems",
      "link.code": "Code on GitHub →",
      "link.demo": "Live demo →",
      "link.comingSoon": "Live demo — coming soon",
      "skills.title": "Skills",
      "skills.sub": "skills.json — everything I currently work with.",
      "soft.teamwork": "Teamwork",
      "soft.communication": "Communication",
      "soft.problemSolving": "Problem-solving",
      "soft.fastLearner": "Fast learner",
      "soft.timeManagement": "Time management",
      "soft.adaptability": "Adaptability",
      "soft.leadership": "Leadership",
      "soft.attentionToDetail": "Attention to detail",
      "contact.title": "Contact",
      "contact.sub": "contact.md — let's talk about a summer internship.",
      "contact.email": "Email",
      "contact.phone": "Phone",
      "contact.location": "Location",
      "contact.locationValue": "Agadir, Morocco",
      "footer.text": "Built by Hassan Akbad with HTML, CSS & JavaScript.",
      "roles": [
        "Full-Stack Web Development Student",
        "Front-End Developer in Training",
        "HTML \u2192 CSS \u2192 JavaScript \u2192 Shipped",
      ],
    },
    fr: {
      "meta.title": "Hassan Akbad — Développeur Web Full-Stack",
      "meta.description": "Hassan Akbad — Étudiant en Développement Web Full-Stack à Agadir, Maroc. Création d'interfaces responsives et interactives avec JavaScript et des outils front-end modernes.",
      "nav.toggleAriaLabel": "Afficher/masquer l'explorateur de fichiers",
      "nav.explorer": "Explorateur",
      "hero.eyebrow": "disponible pour un stage d'été — 2026",
      "hero.desc": "Étudiant en première année de <strong>Développement Web Full-Stack</strong> à eWA Digital School, Agadir — je transforme des maquettes Figma en interfaces front-end responsives et interactives avec HTML, CSS et JavaScript, et je collabore avec mon équipe sur la vision full-stack.",
      "hero.contactBtn": "Me contacter",
      "hero.projectsBtn": "Voir les projets",
      "hero.cvBtn": "Télécharger le CV ↓",
      "code.role": "Étudiant en développement web Full-Stack",
      "code.learning": "les bases du back-end",
      "code.lang1": "Arabe",
      "code.lang2": "Anglais",
      "code.lang3": "Français",
      "code.lookingFor": "Stage d'été — Full-Stack / Web Dev",
      "about.card1.title": "Livré, pas juste codé",
      "about.card1.desc": "Cinq projets, dont trois déployés en ligne — des projets front-end en solo sur GitHub Pages, ainsi que TaskFlow et CodeArena, des applications full-stack en équipe qui associent mon front-end à un backend Node.js/Express réalisé par un coéquipier.",
      "about.card2.title": "Esprit d'équipe",
      "about.card2.desc": "Je travaille au sein d'une équipe étudiante de 4 personnes — je gère la structure front-end pendant que mes coéquipiers couvrent le backend et la coordination — et j'utilise Git pour tout synchroniser.",
      "about.card3.title": "Sensibilité design",
      "about.card3.desc": "Je transforme moi-même les maquettes Figma en interfaces responsives, pour que le résultat final corresponde fidèlement au design.",
      "projects.title": "Projets",
      "projects.sub": "Cinq projets cette année — des projets front-end en solo, ainsi que deux applications full-stack en équipe avec un backend Node.js/Express.",
      "omnifood.tagline": "Page d'atterrissage responsive pour abonnement alimentaire",
      "omnifood.desc": "Une page d'atterrissage marketing à plusieurs sections — accueil, plats, tarifs, témoignages — réalisée pour pratiquer la mise en page responsive et le CSS multi-navigateurs à partir d'un vrai cahier des charges.",
      "omnifood.feat1": "Mise en page entièrement responsive, mobile-first, sur tous les points de rupture",
      "omnifood.feat2": "Jeu d'icônes personnalisé et styles préfixés respectant le cahier des charges au pixel près",
      "etutor.tagline": "Interface de plateforme e-learning",
      "etutor.desc": "Un site e-learning responsive de quatre pages — accueil, à propos, catégories de cours et contact — avec un parcours dédié à l'offre de cours cadeau.",
      "etutor.feat1": "Quatre pages reliées avec un système de design cohérent",
      "etutor.feat2": "Interactions entre les pages gérées en JavaScript natif",
      "quizapp.tagline": "Quiz sur une page en JavaScript natif",
      "quizapp.desc": "Une application de quiz sur une seule page avec enchaînement des questions, logique de score et interface interactive — sans backend, en JavaScript pur.",
      "quizapp.feat1": "Enchaînement dynamique des questions et suivi du score",
      "quizapp.feat2": "Entièrement construit en JavaScript natif, sans framework",
      "taskflow.tagline": "Gestion de tâches et d'équipe pour projets étudiants",
      "taskflow.desc": "Un outil de type Kanban pour organiser les tâches, assigner les coéquipiers et suivre l'avancement des projets — conçu pour gérer le workflow de ma propre équipe. Démarré avec un stockage JSON, en cours de migration vers PostgreSQL.",
      "taskflow.feat1": "Tableau Kanban avec fenêtres modales pour créer/modifier les tâches",
      "taskflow.feat2": "Panneau des membres de l'équipe avec attribution des tâches par nom",
      "taskflow.feat3": "API CRUD des projets développée avec un coéquipier sur un backend Node.js/Express",
      "codearena.tagline": "Plateforme de quiz pour tester ses connaissances en code",
      "codearena.desc": "Une application de quiz couvrant HTML, CSS, JavaScript et Python, avec authentification et un classement en direct qui suit les meilleurs scores personnels par catégorie et difficulté.",
      "codearena.feat1": "Parcours inscription / connexion / mot de passe oublié avec bcrypt + JWT",
      "codearena.feat2": "Classement avec logique de mise à jour par utilisateur, catégorie et difficulté",
      "codearena.feat3": "10 questions faciles + 10 moyennes par catégorie, base de données JSON",
      "status.deployed": "déployé",
      "status.inProgress": "en cours",
      "status.noProblems": "● aucun problème",
      "link.code": "Code sur GitHub →",
      "link.demo": "Démo en ligne →",
      "link.comingSoon": "Démo en ligne — bientôt disponible",
      "skills.title": "Compétences",
      "skills.sub": "skills.json — tout ce que j'utilise actuellement.",
      "soft.teamwork": "Travail d'équipe",
      "soft.communication": "Communication",
      "soft.problemSolving": "Résolution de problèmes",
      "soft.fastLearner": "Apprentissage rapide",
      "soft.timeManagement": "Gestion du temps",
      "soft.adaptability": "Adaptabilité",
      "soft.leadership": "Leadership",
      "soft.attentionToDetail": "Souci du détail",
      "contact.title": "Contact",
      "contact.sub": "contact.md — parlons d'un stage d'été.",
      "contact.email": "E-mail",
      "contact.phone": "Téléphone",
      "contact.location": "Localisation",
      "contact.locationValue": "Agadir, Maroc",
      "footer.text": "Créé par Hassan Akbad avec HTML, CSS & JavaScript.",
      "roles": [
        "Étudiant en Développement Web Full-Stack",
        "Développeur Front-End en formation",
        "HTML \u2192 CSS \u2192 JavaScript \u2192 Livré",
      ],
    },
  };

  let currentLang = "en";

  /* ---------- Typing effect for hero role (restartable, language-aware) ---------- */
  const typedEl = document.getElementById("typedRole");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let typingGeneration = 0;

  function startTyping(lang) {
    if (!typedEl) return;
    const myGeneration = ++typingGeneration;
    const roles = translations[lang].roles;

    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      if (myGeneration !== typingGeneration) return; // a newer language change took over
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting ? 28 : 48);
    }
    tick();
  }

  /* ---------- Apply a language across the page ---------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;

    const pageTitle = document.getElementById("pageTitle");
    if (pageTitle) pageTitle.textContent = dict["meta.title"];
    const pageDescription = document.getElementById("pageDescription");
    if (pageDescription) pageDescription.setAttribute("content", dict["meta.description"]);

    const menuToggle = document.getElementById("menuToggle");
    if (menuToggle) menuToggle.setAttribute("aria-label", dict["nav.toggleAriaLabel"]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const cvLink = document.querySelector("[data-href-en][data-href-fr]");
    if (cvLink) {
      cvLink.setAttribute("href", lang === "fr" ? cvLink.dataset.hrefFr : cvLink.dataset.hrefEn);
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    startTyping(lang);
  }

  /* ---------- Status bar clock ---------- */
  const clockEl = document.getElementById("clock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${h}:${m}`;
  }
  updateClock();
  setInterval(updateClock, 1000 * 15);

  /* ---------- Sidebar toggle (mobile) ---------- */
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const menuToggle = document.getElementById("menuToggle");

  function openSidebar() {
    sidebar.classList.add("open");
    backdrop.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
  }
  function closeSidebar() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.contains("open") ? closeSidebar() : openSidebar();
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeSidebar);

  /* ---------- Tabs + sidebar tree active-state sync ---------- */
  const tabButtons = Array.from(document.querySelectorAll(".tab"));
  const treeItems = Array.from(document.querySelectorAll(".tree-item"));
  const breadcrumbPath = document.getElementById("breadcrumbPath");

  const fileLabels = {
    about: "hassan-akbad > about.js",
    omnifood: "hassan-akbad > projects > omnifood.js",
    etutor: "hassan-akbad > projects > etutor.js",
    quizapp: "hassan-akbad > projects > quizapp.js",
    taskflow: "hassan-akbad > projects > taskflow.js",
    codearena: "hassan-akbad > projects > codearena.js",
    skills: "hassan-akbad > skills.json",
    contact: "hassan-akbad > contact.md",
  };

  const targetSections = {
    about: "about",
    omnifood: "projects",
    etutor: "projects",
    quizapp: "projects",
    taskflow: "projects",
    codearena: "projects",
    skills: "skills",
    contact: "contact",
  };

  const targetCards = {
    omnifood: "omnifood-card",
    etutor: "etutor-card",
    quizapp: "quizapp-card",
    taskflow: "taskflow-card",
    codearena: "codearena-card",
  };

  function setActiveTab(key, { scroll = true } = {}) {
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.target === key;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    treeItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.tab === key);
    });
    if (breadcrumbPath && fileLabels[key]) {
      breadcrumbPath.textContent = fileLabels[key];
    }
    if (scroll) {
      const sectionId = targetSections[key];
      const section = document.getElementById(sectionId);
      if (section) section.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      const cardId = targetCards[key];
      if (cardId) {
        const card = document.getElementById(cardId);
        if (card) {
          setTimeout(() => {
            card.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
          }, 260);
        }
      }
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveTab(btn.dataset.target);
      closeSidebar();
    });
  });
  treeItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      setActiveTab(item.dataset.tab);
      closeSidebar();
    });
  });
  document.querySelectorAll("[data-tab-link]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setActiveTab(el.dataset.tabLink);
    });
  });

  /* ---------- Scrollspy: keep tabs/tree in sync when scrolling manually ---------- */
  const contentEl = document.getElementById("content");
  const sections = ["about", "projects", "skills", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scrollTimeout = null;
  contentEl.addEventListener("scroll", () => {
    if (scrollTimeout) return;
    scrollTimeout = setTimeout(() => {
      scrollTimeout = null;
      const scrollPos = contentEl.scrollTop + 120;
      let currentSection = sections[0];
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) currentSection = sec;
      }
      const sectionId = currentSection.id;
      let key = sectionId;
      if (sectionId === "projects") {
        // keep whichever project tab was last active if already a project tab
        const activeTab = document.querySelector(".tab.active");
        key = activeTab && targetSections[activeTab.dataset.target] === "projects" ? activeTab.dataset.target : "omnifood";
      }
      setActiveTab(key, { scroll: false });
    }, 80);
  });

  /* ---------- Language switch ---------- */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
    });
  });

  applyLanguage("en");
})();