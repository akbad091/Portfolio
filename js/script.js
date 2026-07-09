(function () {
  "use strict";

  /* ---------- Typing effect for hero role ---------- */
  const roles = [
    "Full-Stack Web Development Student",
    "Building with JavaScript & Node.js",
    "Front End \u2192 Back End \u2192 Shipped",
  ];
  const typedEl = document.getElementById("typedRole");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function typeLoop() {
    if (!typedEl) return;
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
      return;
    }
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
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
  typeLoop();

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
})();
