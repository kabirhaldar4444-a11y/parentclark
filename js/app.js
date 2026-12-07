/**
 * Clark Construction (US / EN) — Multi-Page Application & Scroll Motion Engine
 */
(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const state = {
    heroIndex: 0,
    heroPaused: false,
    heroTimer: null,
    activeSector: DATA.sectors[0].id,
    projectSectorFilter: "All",
    projectRegionFilter: "All",
    activeInnovation: DATA.innovations[0].id,
    insightCategory: "All",
    officeQuery: ""
  };

  /* -------------------- Helpers -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function makeSvgFallback(label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#003d1e"/>
          <stop offset="100%" stop-color="#006330"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#g)"/>
      <path d="M0 520 L280 390 L540 470 L860 280 L1200 410 L1200 675 L0 675 Z" fill="#002612" opacity="0.65"/>
      <rect x="80" y="540" width="90" height="6" fill="#ffc525"/>
      <text x="80" y="510" fill="#ffffff" font-family="sans-serif" font-size="30" font-weight="700">${escapeHtml(label)}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function attachImageFallbacks(root = document) {
    root.querySelectorAll("img").forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "true";
      img.addEventListener("error", function () {
        if (!this.dataset.remoteTried && this.dataset.remote) {
          this.dataset.remoteTried = "true";
          this.src = this.dataset.remote;
          return;
        }
        if (!this.dataset.localTried && this.dataset.fallback) {
          this.dataset.localTried = "true";
          this.src = this.dataset.fallback;
          return;
        }
        if (this.dataset.fallbackApplied) return;
        this.dataset.fallbackApplied = "true";
        this.src = makeSvgFallback(this.alt || "Clark Construction");
      });
    });
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const focusable = modal.querySelector("input, button, select, textarea");
    if (focusable) focusable.focus();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    const wasOpen = !modal.hidden;
    modal.hidden = true;
    const nextModalId = modal.dataset.nextModal;
    if (wasOpen && nextModalId) {
      openModal(nextModalId);
      return;
    }
    const anyOpen = document.querySelector(".modal-backdrop:not([hidden])");
    if (!anyOpen) document.body.style.overflow = "";
  }

  /* -------------------- Region Selector -------------------- */
  function initRegions() {
    const toggle = document.getElementById("regionToggle");
    const menu = document.getElementById("regionMenu");
    const label = document.getElementById("currentRegionLabel");
    if (!toggle || !menu || !label) return;

    menu.innerHTML = DATA.regions
      .map(
        (r) => `
      <li>
        <button type="button" class="region-option ${r.active ? "is-active" : ""}" data-region="${escapeHtml(r.label)}">
          <span>${escapeHtml(r.label)}</span>
          <span>${r.active ? "●" : ""}</span>
        </button>
      </li>`
      )
      .join("");

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.hidden = expanded;
    });

    menu.addEventListener("click", (e) => {
      const btn = e.target.closest(".region-option");
      if (!btn) return;
      label.textContent = btn.dataset.region;
      menu.querySelectorAll(".region-option").forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-active", active);
        el.lastElementChild.textContent = active ? "●" : "";
      });
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".region-selector")) {
        toggle.setAttribute("aria-expanded", "false");
        menu.hidden = true;
      }
    });
  }

  /* -------------------- Sticky Header & Mega Menu -------------------- */
  const MEGA_CONTENT = {
    who: {
      title: "Who We Are",
      desc: "A 100% employee-owned construction leader uniting North American scale with local community commitment since 1906.",
      cta: { label: "Explore Who We Are", href: "/who-we-are" },
      col1Title: "Culture & Purpose",
      col1: [
        { label: "100% Employee Ownership", href: "/who-we-are" },
        { label: "Safety: A Way of Life", href: "/who-we-are#safety" },
        { label: "Company History (1906–2026)", href: "/who-we-are#history" },
        { label: "Community & Sustainability", href: "/who-we-are#safety" }
      ],
      col2Title: "Operations",
      col2: [
        { label: "U.S. District Offices", href: "/contact#offices" },
        { label: "Insights & Newsroom", href: "/insights" },
        { label: "Careers & Trades", href: "/careers" }
      ]
    },
    what: {
      title: "What We Do",
      desc: "Integrated preconstruction, self-perform craft, modular fabrication, and virtual construction across every sector.",
      cta: { label: "Explore What We Do", href: "/what-we-do" },
      col1Title: "Market Sectors",
      col1: [
        { label: "Buildings (Aviation, Health, Civic)", href: "/what-we-do#buildings", sector: "buildings" },
        { label: "Civil Infrastructure", href: "/what-we-do#civil", sector: "civil" },
        { label: "Industrial & Clean Energy", href: "/what-we-do#industrial", sector: "industrial" },
        { label: "Special Projects Division", href: "/what-we-do#special", sector: "special" }
      ],
      col2Title: "Smart Delivery",
      col2: [
        { label: "Delivery Methods (CMAR, DB, P3, EPC)", href: "/what-we-do#delivery" },
        { label: "5D BIM & Smart Construction", href: "/what-we-do#innovation" },
        { label: "Featured U.S. Projects", href: "/our-work" }
      ]
    }
  };

  function initHeader() {
    const header = document.getElementById("siteHeader");
    const megaDrawer = document.getElementById("megaDrawer");
    const megaContent = document.getElementById("megaContent");
    const megaBtns = document.querySelectorAll("[data-mega]");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    if (!header) return;

    function closeMega() {
      if (!megaDrawer) return;
      megaDrawer.hidden = true;
      megaBtns.forEach((b) => b.setAttribute("aria-expanded", "false"));
    }

    megaBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.mega;
        const alreadyOpen = !megaDrawer.hidden && btn.getAttribute("aria-expanded") === "true";
        if (alreadyOpen) {
          closeMega();
          return;
        }
        const cfg = MEGA_CONTENT[key];
        megaContent.innerHTML = `
          <div class="mega-intro">
            <h3>${escapeHtml(cfg.title)}</h3>
            <p>${escapeHtml(cfg.desc)}</p>
            <a href="${cfg.cta.href}" class="btn btn-green btn-sm">${escapeHtml(cfg.cta.label)}</a>
          </div>
          <div class="mega-col">
            <h4>${escapeHtml(cfg.col1Title)}</h4>
            <ul class="mega-links">
              ${cfg.col1
                .map(
                  (item) =>
                    `<li><a href="${item.href}" ${item.sector ? `data-jump-sector="${item.sector}"` : ""}>${escapeHtml(item.label)}</a></li>`
                )
                .join("")}
            </ul>
          </div>
          <div class="mega-col">
            <h4>${escapeHtml(cfg.col2Title)}</h4>
            <ul class="mega-links">
              ${cfg.col2.map((item) => `<li><a href="${item.href}">${escapeHtml(item.label)}</a></li>`).join("")}
            </ul>
          </div>`;

        megaBtns.forEach((b) => b.setAttribute("aria-expanded", String(b === btn)));
        megaDrawer.hidden = false;
      });
    });

    if (megaDrawer) {
      megaDrawer.addEventListener("click", (e) => {
        const link = e.target.closest("a");
        if (!link) return;
        if (link.dataset.jumpSector && document.getElementById("sectorPanel")) {
          selectSector(link.dataset.jumpSector);
        }
        closeMega();
      });
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".site-header")) closeMega();
    });

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const open = mobileDrawer.hidden;
        mobileDrawer.hidden = !open;
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
      mobileDrawer.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("button")) {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /* -------------------- Hero Slider (Video + 3-Tab Story Bar) -------------------- */
  function initHero() {
    const slidesEl = document.getElementById("heroSlides");
    const dotsEl = document.getElementById("heroDots");
    if (!slidesEl || !dotsEl) return;

    slidesEl.innerHTML = DATA.heroSlides
      .map(
        (slide, idx) => `
      <div class="hero-slide ${idx === 0 ? "is-active" : ""}">
        <img src="${slide.image}" data-remote="${slide.remoteImage || ""}" data-fallback="${slide.fallback || ""}" alt="${escapeHtml(slide.title)}" />
        ${
          slide.video
            ? `<video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="${slide.image}" aria-hidden="true">
                <source src="${slide.video}" type="video/mp4" />
              </video>`
            : ""
        }
      </div>`
      )
      .join("");
    attachImageFallbacks(slidesEl);

    slidesEl.querySelectorAll("video").forEach((vid) => {
      vid.addEventListener("error", () => vid.remove(), true);
    });

    dotsEl.innerHTML = DATA.heroSlides
      .map(
        (slide, idx) => `
      <button type="button" class="hero-story-tab ${idx === 0 ? "is-active" : ""}" data-slide="${idx}" role="tab" aria-selected="${idx === 0}">
        <span class="hero-story-tab__meta">${escapeHtml(slide.tabNumber)} &bull; ${escapeHtml(slide.tabLabel)}</span>
        <span class="hero-story-tab__title">${escapeHtml(slide.tabTitle)}</span>
      </button>`
      )
      .join("");

    renderHeroCopy(0);
    startHeroAutoplay();

    dotsEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".hero-story-tab");
      if (!tab) return;
      goToHeroSlide(Number(tab.dataset.slide));
      if (!state.heroPaused) startHeroAutoplay();
    });

    document.getElementById("heroPrevBtn").addEventListener("click", () => {
      goToHeroSlide((state.heroIndex - 1 + DATA.heroSlides.length) % DATA.heroSlides.length);
      if (!state.heroPaused) startHeroAutoplay();
    });
    document.getElementById("heroNextBtn").addEventListener("click", () => {
      goToHeroSlide((state.heroIndex + 1) % DATA.heroSlides.length);
      if (!state.heroPaused) startHeroAutoplay();
    });

    const pauseBtn = document.getElementById("heroPauseBtn");
    const heroSection = document.getElementById("top");
    pauseBtn.addEventListener("click", () => {
      state.heroPaused = !state.heroPaused;
      heroSection.classList.toggle("is-paused", state.heroPaused);
      pauseBtn.innerHTML = state.heroPaused ? "&#9654;" : "&#10074;&#10074;";
      pauseBtn.setAttribute("aria-label", state.heroPaused ? "Resume video and rotation" : "Pause video and rotation");

      slidesEl.querySelectorAll("video").forEach((vid) => {
        if (state.heroPaused) vid.pause();
        else vid.play().catch(() => {});
      });

      if (state.heroPaused) clearInterval(state.heroTimer);
      else startHeroAutoplay();
    });
  }

  function renderHeroCopy(index) {
    const s = DATA.heroSlides[index];
    const copyEl = document.getElementById("heroCopy");
    const statEl = document.querySelector(".hero-stat-card");
    if (!copyEl || !statEl) return;

    copyEl.classList.remove("is-animating");
    statEl.classList.remove("is-animating");
    void copyEl.offsetWidth;
    copyEl.classList.add("is-animating");
    statEl.classList.add("is-animating");

    document.getElementById("heroEyebrow").textContent = s.eyebrow;
    document.getElementById("heroTitle").textContent = s.title;
    document.getElementById("heroSubtitle").textContent = s.subtitle;
    document.getElementById("heroStatValue").textContent = s.statBadge.value;
    document.getElementById("heroStatLabel").textContent = s.statBadge.label;

    const pCta = document.getElementById("heroPrimaryCta");
    const sCta = document.getElementById("heroSecondaryCta");
    pCta.textContent = s.primaryCta.label;
    pCta.href = s.primaryCta.href || "/who-we-are";
    sCta.textContent = s.secondaryCta.label;
    sCta.href = s.secondaryCta.href || "/our-work";
  }

  function goToHeroSlide(index) {
    state.heroIndex = index;
    document.querySelectorAll(".hero-slide").forEach((el, i) => {
      const active = i === index;
      el.classList.toggle("is-active", active);
      const vid = el.querySelector("video");
      if (vid) {
        if (active && !state.heroPaused) {
          vid.currentTime = 0;
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    });
    document.querySelectorAll(".hero-story-tab").forEach((el, i) => {
      const active = i === index;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderHeroCopy(index);
  }

  function startHeroAutoplay() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => {
      if (!state.heroPaused) {
        goToHeroSlide((state.heroIndex + 1) % DATA.heroSlides.length);
      }
    }, 8000);
  }

  /* -------------------- Animated Metrics -------------------- */
  function initMetrics() {
    const grid = document.getElementById("metricsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.metrics
      .map(
        (m, idx) => `
      <div class="metric-item reveal-on-scroll" style="--reveal-delay:${idx * 75}ms">
        <div class="metric-value" data-metric-index="${idx}">${escapeHtml(m.prefix)}0${escapeHtml(m.suffix)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
      </div>`
      )
      .join("");
    observeReveals(grid);

    let animated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (animated || !entries.some((e) => e.isIntersecting)) return;
        animated = true;
        grid.querySelectorAll("[data-metric-index]").forEach((el) => {
          const m = DATA.metrics[Number(el.dataset.metricIndex)];
          animateNumber(el, m);
        });
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(grid);
  }

  function animateNumber(el, m) {
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = (m.target * eased).toFixed(m.decimals);
      const formatted = m.decimals === 0 ? Number(val).toLocaleString("en-US") : val;
      el.textContent = `${m.prefix}${formatted}${m.suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- Sectors Explorer -------------------- */
  function initSectors() {
    const tabsEl = document.getElementById("sectorTabs");
    const panelEl = document.getElementById("sectorPanel");
    if (!tabsEl || !panelEl) return;

    const hashSector = window.location.hash.replace("#", "");
    if (DATA.sectors.some((s) => s.id === hashSector)) {
      state.activeSector = hashSector;
    }

    tabsEl.innerHTML = DATA.sectors
      .map(
        (sec) => `
      <button type="button" class="sector-tab ${sec.id === state.activeSector ? "is-active" : ""}" data-sector="${sec.id}" role="tab" aria-selected="${sec.id === state.activeSector}">
        ${escapeHtml(sec.name)}
      </button>`
      )
      .join("");

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".sector-tab");
      if (!btn) return;
      selectSector(btn.dataset.sector);
    });

    renderSectorPanel();
  }

  function selectSector(sectorId) {
    if (!DATA.sectors.some((s) => s.id === sectorId)) return;
    state.activeSector = sectorId;
    document.querySelectorAll(".sector-tab").forEach((btn) => {
      const active = btn.dataset.sector === sectorId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderSectorPanel();
  }

  function renderSectorPanel() {
    const sec = DATA.sectors.find((s) => s.id === state.activeSector);
    const panel = document.getElementById("sectorPanel");
    if (!sec || !panel) return;

    panel.style.animation = "none";
    void panel.offsetWidth;
    panel.style.animation = "";
    panel.innerHTML = `
      <div class="sector-panel__media">
        <img src="${sec.image}" data-remote="${sec.remoteImage || ""}" data-fallback="${sec.fallback || ""}" alt="${escapeHtml(sec.name)}" />
      </div>
      <div class="sector-panel__body">
        <div>
          <span class="section-kicker">${escapeHtml(sec.name)}</span>
          <h3>${escapeHtml(sec.headline)}</h3>
          <p>${escapeHtml(sec.description)}</p>
        </div>
        <div class="sector-meta">
          ${sec.stats.map((st) => `<div><strong>${escapeHtml(st.label)}:</strong> ${escapeHtml(st.value)}</div>`).join("")}
        </div>
        <ul class="sector-capabilities">
          ${sec.capabilities.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
        </ul>
        <div class="hero-cta-row">
          <button type="button" class="btn btn-green btn-sm" data-view-project="${sec.featuredProjectId}">View Featured Case Study</button>
          <button type="button" class="btn btn-gold btn-sm open-rfp-btn" data-mode="${escapeHtml(sec.name)}">Discuss a ${escapeHtml(sec.name)} Project</button>
        </div>
      </div>`;
    attachImageFallbacks(panel);
  }

  /* -------------------- Projects Portfolio -------------------- */
  function initProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const qSector = params.get("sector");
    if (qSector) state.projectSectorFilter = qSector;

    renderProjectFilterPills();
    renderProjectsGrid();

    document.getElementById("sectorFilterPills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-filter-sector]");
      if (!pill) return;
      state.projectSectorFilter = pill.dataset.filterSector;
      renderProjectFilterPills();
      renderProjectsGrid();
    });

    document.getElementById("regionFilterSelect").addEventListener("change", (e) => {
      state.projectRegionFilter = e.target.value;
      renderProjectsGrid();
    });
  }

  function renderProjectFilterPills() {
    const pills = document.getElementById("sectorFilterPills");
    if (!pills) return;
    const categories = ["All", "Buildings", "Civil", "Industrial", "Special Projects"];
    pills.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="filter-pill ${state.projectSectorFilter === cat ? "is-active" : ""}" data-filter-sector="${cat}">
        ${escapeHtml(cat)}
      </button>`
      )
      .join("");
  }

  function renderProjectsGrid() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    const items = DATA.projects.filter((p) => {
      const matchSector = state.projectSectorFilter === "All" || p.sector === state.projectSectorFilter;
      const matchRegion = state.projectRegionFilter === "All" || p.region === state.projectRegionFilter;
      return matchSector && matchRegion;
    });

    if (!items.length) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:#4c5652;">No featured projects match that exact sector and region filter. Try switching back to <strong>All</strong>.</p>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (p, idx) => `
      <article class="project-card reveal-on-scroll" style="--reveal-delay:${idx * 70}ms">
        <div class="project-card__thumb">
          <img src="${p.image}" data-remote="${p.remoteImage || ""}" data-fallback="${p.fallback || ""}" alt="${escapeHtml(p.title)}" loading="lazy" />
          <span class="project-card__tag">${escapeHtml(p.sector)}</span>
        </div>
        <div class="project-card__body">
          <span class="project-card__loc">${escapeHtml(p.location)} &bull; ${escapeHtml(p.completion)}</span>
          <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
          <p class="project-card__summary">${escapeHtml(p.summary)}</p>
          <div class="project-card__footer">
            <span class="project-value">${escapeHtml(p.value)}</span>
            <button type="button" class="text-link-btn" data-view-project="${p.id}">Case Study &rarr;</button>
          </div>
        </div>
      </article>`
      )
      .join("");
    attachImageFallbacks(grid);
    observeReveals(grid);
  }

  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;
    document.getElementById("projectModalBody").innerHTML = `
      <img class="detail-hero" src="${p.image}" data-remote="${p.remoteImage || ""}" data-fallback="${p.fallback || ""}" alt="${escapeHtml(p.title)}" />
      <span class="section-kicker">${escapeHtml(p.sector)} &bull; ${escapeHtml(p.location)}</span>
      <h2 id="projectModalTitle" style="margin:0 0 0.65rem;font-family:var(--font-display)">${escapeHtml(p.title)}</h2>
      <p style="color:var(--ink-600)">${escapeHtml(p.summary)}</p>
      <div class="detail-specs">
        <div class="detail-spec"><small>Contract Value</small><strong>${escapeHtml(p.value)}</strong></div>
        <div class="detail-spec"><small>Delivery Model</small><strong>${escapeHtml(p.delivery)}</strong></div>
        <div class="detail-spec"><small>Completion</small><strong>${escapeHtml(p.completion)}</strong></div>
        <div class="detail-spec"><small>Certification</small><strong>${escapeHtml(p.certification)}</strong></div>
      </div>
      <h4 style="margin:1.25rem 0 0.5rem;font-family:var(--font-display)">Engineering &amp; Delivery Highlights</h4>
      <ul style="margin:0 0 1.25rem;padding-left:1.2rem;color:var(--ink-800)">
        ${p.highlights.map((h) => `<li style="margin-bottom:0.35rem">${escapeHtml(h)}</li>`).join("")}
      </ul>
      <button type="button" class="btn btn-gold open-rfp-btn" data-mode="${escapeHtml(p.sector)}">Request Similar Project Credentials</button>
    `;
    attachImageFallbacks(document.getElementById("projectModalBody"));
    openModal("projectModal");
  }

  /* -------------------- Pillars, Subpages & Innovation -------------------- */
  const INNO_BLUEPRINTS = {
    bim: `<svg viewBox="0 0 600 150" fill="none" aria-hidden="true">
      <path class="bp-draw" d="M35 125 H565 M75 125 V40 L185 22 V125 M185 52 H355 V125 M355 36 L495 58 V125" stroke="#FFC525" stroke-width="2"/>
      <path class="bp-draw" d="M75 72 H185 M185 88 H355 M355 92 H495 M130 31 V125 M270 52 V125 M425 47 V125" stroke="rgba(255,255,255,0.42)" stroke-width="1.4" stroke-dasharray="5 4"/>
      <circle class="bp-pulse" cx="185" cy="52" r="5" fill="#FFC525"/>
      <circle class="bp-pulse" cx="355" cy="52" r="5" fill="#FFC525"/>
      <circle class="bp-pulse" cx="495" cy="58" r="5" fill="#34d399"/>
      <text x="38" y="24" fill="rgba(255,255,255,0.75)" font-family="monospace" font-size="11">5D BIM CLASH MATRIX // LIVE DIGITAL TWIN</text>
    </svg>`,
    iot: `<svg viewBox="0 0 600 150" fill="none" aria-hidden="true">
      <path class="bp-draw" d="M30 108 Q110 42 195 92 T365 55 T565 78" stroke="#FFC525" stroke-width="2.4"/>
      <path class="bp-draw" d="M30 124 H565" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
      <circle class="bp-pulse" cx="110" cy="68" r="6" fill="#34d399"/>
      <circle class="bp-pulse" cx="280" cy="78" r="6" fill="#FFC525"/>
      <circle class="bp-pulse" cx="445" cy="64" r="6" fill="#34d399"/>
      <text x="34" y="24" fill="rgba(255,255,255,0.75)" font-family="monospace" font-size="11">JOBSITE IOT TELEMETRY // 18,400+ ACTIVE NODES</text>
    </svg>`,
    modular: `<svg viewBox="0 0 600 150" fill="none" aria-hidden="true">
      <rect class="bp-draw" x="55" y="45" width="115" height="75" stroke="#FFC525" stroke-width="2"/>
      <rect class="bp-draw" x="195" y="45" width="115" height="75" stroke="#FFC525" stroke-width="2"/>
      <rect class="bp-draw" x="335" y="45" width="115" height="75" stroke="#34d399" stroke-width="2"/>
      <path class="bp-draw" d="M170 82 H195 M310 82 H335 M450 82 H540" stroke="rgba(255,255,255,0.6)" stroke-width="2" stroke-dasharray="4 4"/>
      <circle class="bp-pulse" cx="112" cy="82" r="5" fill="#FFC525"/>
      <circle class="bp-pulse" cx="252" cy="82" r="5" fill="#FFC525"/>
      <circle class="bp-pulse" cx="392" cy="82" r="5" fill="#34d399"/>
      <text x="55" y="26" fill="rgba(255,255,255,0.75)" font-family="monospace" font-size="11">OFFSITE MODULAR MEP // 99.4% SHOP QC PASS</text>
    </svg>`,
    robotics: `<svg viewBox="0 0 600 150" fill="none" aria-hidden="true">
      <polygon class="bp-draw" points="140,122 220,38 350,38 430,122" stroke="rgba(255,255,255,0.45)" stroke-width="1.6"/>
      <path class="bp-draw" d="M60 122 H540 M285 26 V122 M220 38 L350 122 M350 38 L220 122" stroke="#FFC525" stroke-width="1.8"/>
      <circle class="bp-pulse" cx="285" cy="80" r="7" fill="#FFC525"/>
      <circle class="bp-pulse" cx="220" cy="38" r="4.5" fill="#34d399"/>
      <circle class="bp-pulse" cx="350" cy="38" r="4.5" fill="#34d399"/>
      <text x="42" y="24" fill="rgba(255,255,255,0.75)" font-family="monospace" font-size="11">LIDAR REALITY CAPTURE // ±2MM AS-BUILT SYNC</text>
    </svg>`
  };

  function initPillarsAndInnovation() {
    const pillarsEl = document.getElementById("pillarsGrid") || document.getElementById("pillarsGridLight");
    if (pillarsEl) {
      pillarsEl.innerHTML = DATA.pillars
        .map(
          (pil, idx) => `
        <div class="pillar-card reveal-on-scroll" style="--reveal-delay:${idx * 80}ms">
          <span class="pillar-code">${escapeHtml(pil.code)} &bull; ${escapeHtml(pil.subtitle)}</span>
          <h3>${escapeHtml(pil.title)}</h3>
          <p>${escapeHtml(pil.description)}</p>
        </div>`
        )
        .join("");
      observeReveals(pillarsEl);
    }

    const nav = document.getElementById("innovationNav");
    if (nav) {
      nav.innerHTML = DATA.innovations
        .map(
          (inno) => `
        <button type="button" class="innovation-btn ${inno.id === state.activeInnovation ? "is-active" : ""}" data-inno="${inno.id}" role="tab">
          <small>${escapeHtml(inno.tag)}</small>
          <strong>${escapeHtml(inno.title)}</strong>
        </button>`
        )
        .join("");

      nav.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-inno]");
        if (!btn) return;
        state.activeInnovation = btn.dataset.inno;
        nav.querySelectorAll("[data-inno]").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderInnovationStage();
      });

      renderInnovationStage();
    }

    const historyEl = document.getElementById("historyTimeline");
    if (historyEl) {
      historyEl.innerHTML = DATA.historyMilestones
        .map(
          (m, idx) => `
        <div class="timeline-card reveal-on-scroll" style="--reveal-delay:${idx * 90}ms">
          <div class="timeline-year">${escapeHtml(m.year)}</div>
          <h3 style="margin:0.4rem 0 0.5rem;font-family:var(--font-display)">${escapeHtml(m.title)}</h3>
          <p style="margin:0;color:rgba(255,255,255,0.82);font-size:0.9rem;">${escapeHtml(m.desc)}</p>
        </div>`
        )
        .join("");
      observeReveals(historyEl);
    }

    const deliveryEl = document.getElementById("deliveryGrid");
    if (deliveryEl) {
      deliveryEl.innerHTML = DATA.deliveryMethods
        .map(
          (d, idx) => `
        <div class="delivery-card reveal-on-scroll" style="--reveal-delay:${idx * 80}ms">
          <span class="section-kicker">${escapeHtml(d.code)}</span>
          <h3 style="margin:0.2rem 0 0.5rem;font-family:var(--font-display);font-size:1.1rem">${escapeHtml(d.name)}</h3>
          <p style="margin:0;color:var(--ink-600);font-size:0.9rem">${escapeHtml(d.desc)}</p>
        </div>`
        )
        .join("");
      observeReveals(deliveryEl);
    }

    const pathwaysEl = document.getElementById("careerPathwaysGrid");
    if (pathwaysEl) {
      pathwaysEl.innerHTML = DATA.careerPathways
        .map(
          (c, idx) => `
        <div class="pathway-card reveal-on-scroll" style="--reveal-delay:${idx * 90}ms">
          <span class="section-kicker">${escapeHtml(c.tag)}</span>
          <h3 style="margin:0.2rem 0 0.6rem;font-family:var(--font-display)">${escapeHtml(c.title)}</h3>
          <p style="margin:0;color:var(--ink-600);font-size:0.92rem">${escapeHtml(c.desc)}</p>
          <ul class="pathway-list">${c.perks.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
          <button type="button" class="btn btn-green btn-sm open-rfp-btn" data-mode="careers">Apply / Connect &rarr;</button>
        </div>`
        )
        .join("");
      observeReveals(pathwaysEl);
    }
  }

  function renderInnovationStage() {
    const item = DATA.innovations.find((i) => i.id === state.activeInnovation);
    const stage = document.getElementById("innovationStage");
    if (!item || !stage) return;

    stage.style.animation = "none";
    void stage.offsetWidth;
    stage.style.animation = "";
    stage.innerHTML = `
      <div>
        <span class="section-kicker">${escapeHtml(item.tag)}</span>
        <h3>${escapeHtml(item.headline)}</h3>
        <p style="color:var(--ink-600)">${escapeHtml(item.description)}</p>
      </div>
      <div class="inno-blueprint-wrap">
        <div class="inno-scan-beam" aria-hidden="true"></div>
        ${INNO_BLUEPRINTS[item.id] || ""}
      </div>
      <div class="innovation-metrics">
        ${item.metrics
          .map(
            (m) => `
          <div class="inno-metric">
            <strong>${escapeHtml(m.value)}</strong>
            <span>${escapeHtml(m.label)}</span>
          </div>`
          )
          .join("")}
      </div>`;
  }

  /* -------------------- Insights & Newsroom -------------------- */
  function initInsights() {
    const pills = document.getElementById("insightCategoryPills");
    const grid = document.getElementById("insightsGrid");
    if (!pills || !grid) return;

    const cats = ["All", ...new Set(DATA.insights.map((i) => i.category))];

    function renderPills() {
      pills.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="filter-pill ${state.insightCategory === c ? "is-active" : ""}" data-insight-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        )
        .join("");
    }

    function renderGrid() {
      const items = DATA.insights.filter(
        (i) => state.insightCategory === "All" || i.category === state.insightCategory
      );
      grid.innerHTML = items
        .map(
          (item, idx) => `
        <article class="insight-card reveal-on-scroll" style="--reveal-delay:${idx * 80}ms">
          <div class="insight-card__img">
            <img src="${item.image}" data-remote="${item.remoteImage || ""}" data-fallback="${item.fallback || ""}" alt="${escapeHtml(item.title)}" loading="lazy" />
          </div>
          <div class="insight-card__body">
            <div class="insight-meta">
              <span class="insight-cat">${escapeHtml(item.category)}</span>
              <span>${escapeHtml(item.date)}</span>
              <span>${escapeHtml(item.readTime)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.excerpt)}</p>
            <button type="button" class="text-link-btn" data-read-insight="${item.id}">Read Article &rarr;</button>
          </div>
        </article>`
        )
        .join("");
      attachImageFallbacks(grid);
      observeReveals(grid);
    }

    renderPills();
    renderGrid();

    pills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-insight-cat]");
      if (!btn) return;
      state.insightCategory = btn.dataset.insightCat;
      renderPills();
      renderGrid();
    });
  }

  function openInsightModal(id) {
    const art = DATA.insights.find((i) => i.id === id);
    if (!art) return;
    document.getElementById("insightModalBody").innerHTML = `
      <img class="detail-hero" src="${art.image}" data-remote="${art.remoteImage || ""}" data-fallback="${art.fallback || ""}" alt="${escapeHtml(art.title)}" />
      <div class="insight-meta">
        <span class="insight-cat">${escapeHtml(art.category)}</span>
        <span>${escapeHtml(art.date)}</span>
        <span>${escapeHtml(art.readTime)}</span>
      </div>
      <h2 id="insightModalTitle" style="margin:0.35rem 0 1rem;font-family:var(--font-display)">${escapeHtml(art.title)}</h2>
      ${art.body.map((p) => `<p style="color:var(--ink-800);line-height:1.75">${escapeHtml(p)}</p>`).join("")}
    `;
    attachImageFallbacks(document.getElementById("insightModalBody"));
    openModal("insightModal");
  }

  /* -------------------- District Offices Finder -------------------- */
  function initOffices() {
    const grid = document.getElementById("officesGrid");
    const input = document.getElementById("officeSearchInput");
    if (!grid) return;

    renderOffices();
    if (input) {
      input.addEventListener("input", () => {
        state.officeQuery = input.value.trim().toLowerCase();
        renderOffices();
      });
    }
  }

  function renderOffices() {
    const grid = document.getElementById("officesGrid");
    if (!grid) return;
    const q = state.officeQuery;
    const excludedOnContact = new Set(["Orlando, FL", "Houston, TX", "Minneapolis, MN", "Phoenix, AZ"]);
    const baseOffices =
      document.body.dataset.page === "contact"
        ? DATA.offices.filter((o) => !excludedOnContact.has(o.city))
        : DATA.offices;
    const matches = baseOffices.filter(
      (o) =>
        !q ||
        o.city.toLowerCase().includes(q) ||
        o.role.toLowerCase().includes(q) ||
        o.region.toLowerCase().includes(q) ||
        o.address.toLowerCase().includes(q)
    );

    if (!matches.length) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-600)">No U.S. district office matched "<strong>${escapeHtml(q)}</strong>".</p>`;
      return;
    }

    grid.innerHTML = matches
      .map(
        (o, idx) => `
      <div class="office-card reveal-on-scroll" style="--reveal-delay:${idx * 50}ms">
        <div class="office-card__head">
          <h3>${escapeHtml(o.city)}</h3>
          <span class="office-roles">${o.openRoles} Open Roles</span>
        </div>
        <p class="office-role">${escapeHtml(o.role)}</p>
        <div class="office-meta">${escapeHtml(o.address)}<br />${escapeHtml(o.phone)} &bull; <a href="mailto:${escapeHtml(o.email || DATA.brand.email)}" class="office-email">${escapeHtml(o.email || DATA.brand.email)}</a></div>
      </div>`
      )
      .join("");
    observeReveals(grid);
  }

  /* -------------------- Forms & Modals -------------------- */
  function openRfpModal(mode) {
    const topic = document.getElementById("rfpTopic");
    const title = document.getElementById("rfpModalTitle");
    const sub = document.getElementById("rfpModalSubtitle");
    const fb = document.getElementById("rfpFeedback");
    if (!topic || !title || !sub) return;
    fb.textContent = "";

    const emailLink = `<a href="mailto:${escapeHtml(DATA.brand.email)}" class="inline-email-link">${escapeHtml(DATA.brand.email)}</a>`;

    if (mode === "careers") {
      topic.value = "Careers";
      title.textContent = "Join Our Employee-Owned Team";
      sub.innerHTML = `Connect directly with U.S. talent acquisition for project management, engineering, and skilled trades &mdash; or email ${emailLink}.`;
    } else if (mode === "subcontractor") {
      topic.value = "Subcontractor";
      title.textContent = "Trade Partner & Subcontractor Prequalification";
      sub.innerHTML = `Register your trade firm to bid upcoming U.S. Buildings, Civil, and Industrial scopes &mdash; or email ${emailLink}.`;
    } else {
      if (mode && Array.from(topic.options).some((o) => o.value === mode)) {
        topic.value = mode;
      }
      title.textContent = "Start a Conversation With Our Team";
      sub.innerHTML = `Tell us about your upcoming project, preconstruction budget, or partnership inquiry &mdash; or email ${emailLink}.`;
    }
    openModal("rfpModal");
  }

  function initFormsAndModals() {
    document.addEventListener("click", (e) => {
      const projBtn = e.target.closest("[data-view-project]");
      if (projBtn) {
        openProjectModal(projBtn.dataset.viewProject);
        return;
      }
      const insightBtn = e.target.closest("[data-read-insight]");
      if (insightBtn) {
        openInsightModal(insightBtn.dataset.readInsight);
        return;
      }
      const rfpBtn = e.target.closest(".open-rfp-btn");
      if (rfpBtn) {
        closeModal("projectModal");
        openRfpModal(rfpBtn.dataset.mode);
        return;
      }
      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
      }
    });

    const rfpForm = document.getElementById("rfpForm");
    if (rfpForm) {
      rfpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("rfpName").value.trim();
        const org = document.getElementById("rfpOrg").value.trim();
        const email = document.getElementById("rfpEmail").value.trim();
        const msg = document.getElementById("rfpMessage").value.trim();
        const fb = document.getElementById("rfpFeedback");

        if (!name || !org || !email.includes("@") || !msg) {
          fb.className = "form-feedback is-error";
          fb.textContent = "Please complete all required fields with a valid work email.";
          return;
        }
        fb.className = "form-feedback is-success";
        fb.textContent = `Thank you, ${name}. Your inquiry has been routed to our U.S. ${document.getElementById("rfpTopic").value} desk (${DATA.brand.email}).`;
        e.target.reset();
      });
    }

    const cpForm = document.getElementById("contactPageForm");
    if (cpForm) {
      const modeParam = new URLSearchParams(window.location.search).get("mode");
      if (modeParam === "subcontractor") document.getElementById("cpTopic").value = "Subcontractor";

      cpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("cpName").value.trim();
        const org = document.getElementById("cpOrg").value.trim();
        const email = document.getElementById("cpEmail").value.trim();
        const msg = document.getElementById("cpMessage").value.trim();
        const fb = document.getElementById("cpFeedback");

        if (!name || !org || !email.includes("@") || !msg) {
          fb.className = "form-feedback is-error";
          fb.textContent = "Please complete all required fields with a valid work email.";
          return;
        }
        fb.className = "form-feedback is-success";
        fb.textContent = `Thank you, ${name}. Our U.S. ${document.getElementById("cpTopic").value} leadership team (${DATA.brand.email}) will respond within 1 business day.`;
        e.target.reset();
      });
    }

    const newsForm = document.getElementById("newsletterForm");
    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        const fb = document.getElementById("newsletterFeedback");
        if (!emailInput.value.trim().includes("@")) {
          fb.className = "form-feedback is-error";
          fb.textContent = "Please enter a valid work email address.";
          return;
        }
        fb.className = "form-feedback is-success";
        fb.textContent = "Subscribed to quarterly Groundbreakers Construction Insights.";
        emailInput.value = "";
      });
    }
  }

  /* -------------------- Global Search (Ctrl+K) -------------------- */
  function openSearch() {
    openModal("searchModal");
    renderGlobalSearch("");
  }

  function initGlobalSearch() {
    const openBtn = document.getElementById("openSearchBtn");
    const input = document.getElementById("globalSearchInput");
    const results = document.getElementById("globalSearchResults");
    if (!openBtn || !input || !results) return;

    openBtn.addEventListener("click", openSearch);
    input.addEventListener("input", () => renderGlobalSearch(input.value.trim().toLowerCase()));

    results.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-search-action]");
      if (!btn) return;
      const action = btn.dataset.searchAction;
      const id = btn.dataset.searchId;
      closeModal("searchModal");
      if (action === "project") openProjectModal(id);
      else if (action === "insight") openInsightModal(id);
      else if (action === "sector") window.location.href = `/what-we-do#${id}`;
      else if (action === "office") window.location.href = `/contact#offices`;
    });
  }

  function renderGlobalSearch(query) {
    const entries = [
      ...DATA.projects.map((p) => ({ type: "Project", title: p.title, sub: `${p.sector} · ${p.location}`, action: "project", id: p.id })),
      ...DATA.sectors.map((s) => ({ type: "Sector", title: s.name, sub: s.headline, action: "sector", id: s.id })),
      ...DATA.insights.map((i) => ({ type: "Insight", title: i.title, sub: `${i.category} · ${i.date}`, action: "insight", id: i.id })),
      ...DATA.offices.map((o) => ({ type: "Office", title: o.city, sub: o.role, action: "office", id: o.city }))
    ];

    const filtered = query
      ? entries.filter((item) => item.title.toLowerCase().includes(query) || item.sub.toLowerCase().includes(query))
      : entries.slice(0, 7);

    const container = document.getElementById("globalSearchResults");
    if (!filtered.length) {
      container.innerHTML = `<p style="padding:1rem;color:var(--ink-400)">No results for "${escapeHtml(query)}".</p>`;
      return;
    }

    container.innerHTML = filtered
      .map(
        (item) => `
      <button type="button" class="search-result-item" data-search-action="${item.action}" data-search-id="${escapeHtml(item.id)}">
        <div>
          <strong style="display:block">${escapeHtml(item.title)}</strong>
          <small style="color:var(--ink-400)">${escapeHtml(item.sub)}</small>
        </div>
        <span class="search-result-type">${escapeHtml(item.type)}</span>
      </button>`
      )
      .join("");
  }

  /* -------------------- Scroll Reveal & Continuous Page-Scroll Engine -------------------- */
  let revealObserver = null;
  function observeReveals(root = document) {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );
    }
    root.querySelectorAll(".reveal-on-scroll, .reveal-left, .reveal-right").forEach((el) => revealObserver.observe(el));
  }

  function initScrollScrub() {
    const header = document.getElementById("siteHeader");
    const progressEl = document.getElementById("scrollProgress");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    function updateScrollEffects() {
      ticking = false;
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 12);
      if (progressEl) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        progressEl.style.width = `${pct}%`;
      }
      if (reduceMotion) return;

      const vh = window.innerHeight || 800;
      document.querySelectorAll("[data-scroll-scrub]").forEach((el) => {
        const kind = el.dataset.scrollScrub;
        const rect = el.getBoundingClientRect();
        if (kind === "hero") {
          const shift = Math.min(110, Math.max(0, y * 0.28));
          el.style.setProperty("--hero-shift", `${shift.toFixed(1)}px`);
        } else if (kind === "rule") {
          const progress = Math.max(0.15, Math.min(1, (vh - rect.top) / (vh * 0.65)));
          el.style.setProperty("--rule-p", progress.toFixed(3));
        } else if (kind === "media") {
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const mediaY = Math.max(-24, Math.min(24, centerOffset * -28));
          el.style.setProperty("--media-y", `${mediaY.toFixed(1)}px`);
        }
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScrollEffects);
        }
      },
      { passive: true }
    );
    updateScrollEffects();
  }

  function initTiltFX() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".hero-stat-card, .ownership-photo-wrap").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  function initHomePopup() {
    const modal = document.getElementById("homePromoModal");
    if (!modal) return;
    setTimeout(() => {
      openModal("homePromoModal");
    }, 350);
  }

  /* -------------------- Boot -------------------- */
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initRegions();
  initHeader();
  initHero();
  initMetrics();
  initSectors();
  initProjects();
  initPillarsAndInnovation();
  initInsights();
  initOffices();
  initFormsAndModals();
  initHomePopup();
  initGlobalSearch();
  attachImageFallbacks();
  observeReveals();
  initScrollScrub();
  initTiltFX();
})();
