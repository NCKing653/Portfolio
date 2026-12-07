(() => {
  const state = {
    lang: localStorage.getItem("nc_lang") || "it",
    route: "home",
    projectId: null,
    filter: "all",
    lightboxItems: [],
    lightboxIndex: 0
  };

  const appEl = document.getElementById("app");
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");

  const t = (obj) => (typeof obj === "string" ? obj : obj?.[state.lang] || obj?.it || "");

  function escapeAttr(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- PLACEHOLDER ARCHITETTONICO SE L'IMMAGINE MANCA ---------- */
  window.handleImgFallback = function (img) {
    const parent = img.parentElement;
    if (!parent || parent.querySelector(".img-placeholder")) return;
    const hintText = img.dataset.hint || "Esporta tavola dal PDF";
    img.style.display = "none";
    const ph = document.createElement("div");
    ph.className = "img-placeholder";
    ph.innerHTML = `<strong>${img.getAttribute("src")}</strong><span>${hintText}</span>`;
    parent.appendChild(ph);
  };

  /* ---------- ROUTING HASH (#home, #portfolio, #cv, #project/id) ---------- */
  function parseHash() {
    const hash = window.location.hash.replace(/^#/, "") || "home";
    if (hash.startsWith("project/")) {
      state.route = "project";
      state.projectId = hash.replace("project/", "");
    } else if (["home", "portfolio", "cv"].includes(hash)) {
      state.route = hash;
      state.projectId = null;
    } else {
      state.route = "home";
      state.projectId = null;
    }
  }

  function navigate(route) {
    window.location.hash = route;
    document.getElementById("mobile-nav").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- AGGIORNAMENTO TESTI STATIC & LINGUA ---------- */
  function updateChromeText() {
    const strings = SITE_DATA.ui[state.lang];
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (strings[key]) el.textContent = strings[key];
    });

    document.querySelectorAll(".lang-opt").forEach((el) => {
      el.classList.toggle("active", el.dataset.lang === state.lang);
    });

    document.querySelectorAll(".nav-link").forEach((el) => {
      const r = el.dataset.route;
      const isMatch = r === state.route || (r === "portfolio" && state.route === "project");
      el.classList.toggle("active", isMatch);
    });
  }

  /* ---------- RENDER CARD PROGETTO ---------- */
  function renderProjectCard(p) {
    return `
      <article class="project-card" data-open-project="${p.id}">
        <div class="card-media">
          <img src="${p.cover}" alt="${escapeAttr(t(p.title))}" loading="lazy"
               data-hint="${escapeAttr(p.pdfHint)}"
               onerror="handleImgFallback(this)" />
          <div class="card-accent-bar" style="background:${p.color}"></div>
        </div>
        <div class="card-body">
          <div class="card-meta mono">
            <span class="card-num">${p.num}</span>
            <span>${p.year} · ${p.location}</span>
          </div>
          <h3 class="card-title">${t(p.title)}</h3>
          <p class="card-desc">${t(p.typology)}</p>
        </div>
      </article>
    `;
  }

  /* ---------- RENDER HOME ---------- */
  function renderHome() {
    const s = SITE_DATA.ui[state.lang];
    const featured = SITE_DATA.projects.filter((p) => p.featured);
    const cv = SITE_DATA.cv;

    appEl.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-top mono">
            <span>${s.heroYear}</span>
            <span>${s.heroLoc}</span>
          </div>
          <div class="hero-grid">
            <div>
              <h1 class="hero-title">NICCOLÒ<br>CAROTENUTO</h1>
              <p class="hero-subtitle">${s.heroSubtitle}</p>
            </div>
            <div class="hero-side">
              <p class="hero-quote">${s.heroQuote}</p>
              <div class="hero-actions">
                <a href="#portfolio" class="btn btn-primary" data-route="portfolio">${s.ctaProjects}</a>
                <a href="#cv" class="btn btn-outline" data-route="cv">${s.ctaCv}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-pad">
        <div class="container">
          <div class="sec-head">
            <div>
              <p class="sec-kicker mono">${s.featuredKicker}</p>
              <h2 class="sec-title">${s.featuredTitle}</h2>
            </div>
            <a href="#portfolio" class="link-arrow" data-route="portfolio">${s.viewAllProjects}</a>
          </div>
          <div class="projects-grid">
            ${featured.map(renderProjectCard).join("")}
          </div>
        </div>
      </section>

      <section class="section-pad border-top">
        <div class="container">
          <div class="sec-head">
            <div>
              <p class="sec-kicker mono">${s.cvPreviewKicker}</p>
              <h2 class="sec-title">${s.cvPreviewTitle}</h2>
            </div>
            <a href="#cv" class="link-arrow" data-route="cv">${s.readFullCv}</a>
          </div>

          <div class="cv-preview-box">
            <div class="profile-frame">
              <img src="${SITE_DATA.profile.photo}" alt="${escapeAttr(SITE_DATA.profile.name)}"
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
              <div class="profile-monogram" style="display:none;">
                <span class="initials">NC</span>
                <span class="mono">img/profile.jpg</span>
              </div>
            </div>

            <div class="cv-preview-bio">
              <h3>${SITE_DATA.profile.name}</h3>
              <p>${t(cv.bio)}</p>
              <a href="#cv" class="btn btn-outline" data-route="cv">${s.readFullCv}</a>
            </div>

            <div class="cv-preview-highlights">
              <div class="highlight-item">
                <span class="mono">${s.cvSections.education}</span>
                <p><strong>${t(cv.education[0].title)}</strong> — UNIPG (2020–)</p>
              </div>
              <div class="highlight-item">
                <span class="mono">${s.cvSections.workshops}</span>
                <p>Harvard Cross Roads (2025) · BIP European Heritage (2026)</p>
              </div>
              <div class="highlight-item">
                <span class="mono">${s.cvSections.softwareTitle}</span>
                <div class="pill-list">
                  ${cv.software.slice(0, 8).map((sw) => `<span class="pill">${sw.name}</span>`).join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- RENDER PORTFOLIO ---------- */
  function renderPortfolio() {
    const s = SITE_DATA.ui[state.lang];
    const filtered = state.filter === "all"
      ? SITE_DATA.projects
      : SITE_DATA.projects.filter((p) => p.category === state.filter);

    const filterKeys = ["all", "design", "restoration", "urban", "tech", "drawing"];

    appEl.innerHTML = `
      <section class="section-pad">
        <div class="container">
          <div class="sec-head">
            <div>
              <p class="sec-kicker mono">${s.portfolioKicker}</p>
              <h1 class="sec-title">${s.portfolioTitle}</h1>
            </div>
          </div>

          <div class="filter-bar" role="tablist">
            ${filterKeys.map((key) => `
              <button class="filter-btn ${state.filter === key ? "active" : ""}" data-filter="${key}" type="button">
                ${s.filters[key]}
              </button>
            `).join("")}
          </div>

          <div class="projects-grid">
            ${filtered.map(renderProjectCard).join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- RENDER DETTAGLIO PROGETTO ---------- */
  function renderProjectDetail() {
    const s = SITE_DATA.ui[state.lang];
    const idx = SITE_DATA.projects.findIndex((p) => p.id === state.projectId);
    const project = SITE_DATA.projects[idx >= 0 ? idx : 0];
    const prevP = SITE_DATA.projects[(idx - 1 + SITE_DATA.projects.length) % SITE_DATA.projects.length];
    const nextP = SITE_DATA.projects[(idx + 1) % SITE_DATA.projects.length];

    state.lightboxItems = project.gallery.map((g) => ({
      src: g.src,
      caption: t(g.caption)
    }));

    const compareHtml = project.compare ? `
      <div class="compare-block">
        <div class="block-heading">
          <h3>${s.compareTitle}</h3>
          <span class="mono" style="color:var(--muted)">${s.compareHint}</span>
        </div>
        <div class="ba-slider" id="ba-slider">
          <div class="ba-img-wrap">
            <img src="${project.compare.before}" alt="${escapeAttr(s.beforeLabel)}"
                 data-hint="${escapeAttr(project.compare.beforeHint)}"
                 onerror="handleImgFallback(this)" />
          </div>
          <div class="ba-img-wrap ba-after" id="ba-after">
            <img src="${project.compare.after}" alt="${escapeAttr(s.afterLabel)}"
                 data-hint="${escapeAttr(project.compare.afterHint)}"
                 onerror="handleImgFallback(this)" />
          </div>
          <span class="ba-label left">${s.beforeLabel}</span>
          <span class="ba-label right">${s.afterLabel}</span>
          <div class="ba-handle" id="ba-handle" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" tabindex="0">
            <div class="ba-knob">↔</div>
          </div>
        </div>
      </div>
    ` : "";

    appEl.innerHTML = `
      <section class="project-hero" style="background-color:${project.color};">
        <div class="container">
          <a href="#portfolio" class="back-link" data-route="portfolio">${s.backToPortfolio}</a>
          <div class="project-hero-grid">
            <div>
              <div class="project-num-big">${project.num}</div>
              <h1 class="project-title-big">${t(project.title)}</h1>
              <div class="project-specs">
                <div class="spec-item"><span>${s.specPlace}</span><strong>${project.location}</strong></div>
                <div class="spec-item"><span>${s.specYear}</span><strong>${project.year}</strong></div>
                <div class="spec-item"><span>${s.specType}</span><strong>${t(project.typology)}</strong></div>
                <div class="spec-item"><span>${s.specCourse}</span><strong>${t(project.course)}</strong></div>
                <div class="spec-item"><span>${s.specTeam}</span><strong>${project.team}</strong></div>
                <div class="spec-item"><span>${s.specSoftware}</span><strong>${project.software}</strong></div>
              </div>
            </div>
            <div>
              <p class="project-summary">${t(project.summary)}</p>
              <div class="keywords-row">
                ${t(project.keywords).map((kw) => `<span class="keyword-tag">${kw}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="project-content">
        <div class="container">
          ${compareHtml}

          <div class="block-heading">
            <h3>${s.platesTitle}</h3>
            <span class="mono" style="color:var(--muted)">${s.clickZoom}</span>
          </div>

          <div class="gallery-grid">
            ${project.gallery.map((item, i) => `
              <figure class="gallery-item ${item.wide ? "wide" : ""}">
                <div class="gallery-thumb" data-zoom-index="${i}">
                  <img src="${item.src}" alt="${escapeAttr(t(item.caption))}" loading="lazy"
                       data-hint="${escapeAttr(project.pdfHint.split("·")[0].trim() + " · " + item.hint)}"
                       onerror="handleImgFallback(this)" />
                  <span class="zoom-hint">${s.zoomBadge}</span>
                </div>
                <figcaption class="gallery-caption">${t(item.caption)}</figcaption>
              </figure>
            `).join("")}
          </div>

          <div class="project-nav-footer">
            <a href="#project/${prevP.id}" class="btn btn-outline">${s.prevProject} (${prevP.num})</a>
            <a href="#project/${nextP.id}" class="btn btn-outline">(${nextP.num}) ${s.nextProject}</a>
          </div>
        </div>
      </section>
    `;

    if (project.compare) initBeforeAfterSlider();
  }

  /* ---------- RENDER CV COMPLETO ---------- */
  function renderSkillTicks(level) {
    return Array.from({ length: 5 }, (_, i) =>
      `<span class="tick ${i < level ? "filled" : ""}"></span>`
    ).join("");
  }

  function renderCV() {
    const s = SITE_DATA.ui[state.lang];
    const p = SITE_DATA.profile;
    const cv = SITE_DATA.cv;

    appEl.innerHTML = `
      <section class="cv-page">
        <div class="container">
          <div class="cv-toolbar">
            <div>
              <p class="sec-kicker mono">${s.cvBadge}</p>
              <h1 class="sec-title">${p.name}</h1>
            </div>
            <button class="btn btn-primary" id="print-cv-btn" type="button">
              ↓ ${s.printCv}
            </button>
          </div>

          <div class="cv-sheet">
            <div class="cv-header">
              <div class="profile-frame">
                <img src="${p.photo}" alt="${escapeAttr(p.name)}"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                <div class="profile-monogram" style="display:none;">
                  <span class="initials">NC</span>
                </div>
              </div>
              <div>
                <h2 class="cv-name">${p.name}</h2>
                <p class="cv-role">${t(cv.education[0].title)}</p>
                <p class="cv-role" style="font-size:0.88rem">${t(p.university)}</p>
              </div>
              <div class="cv-contact-list mono">
                <a href="mailto:${p.email}">${p.email}</a>
                <a href="tel:+393911483926">${p.phone}</a>
                <span>${p.location}</span>
              </div>
            </div>

            <div class="cv-section">
              <h3 class="cv-sec-title">${s.cvSections.about}</h3>
              <p style="max-width:78ch; color:#2b2b2b;">${t(cv.bio)}</p>
            </div>

            <div class="cv-section">
              <h3 class="cv-sec-title">${s.cvSections.experience}</h3>
              ${cv.experience.map((e) => `
                <div class="cv-entry">
                  <div class="cv-date">${e.period}</div>
                  <div>
                    <div class="cv-entry-title">${t(e.role)}</div>
                    <div class="cv-entry-sub">${e.org}</div>
                    <p class="cv-entry-desc">${t(e.desc)}</p>
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="cv-section">
              <h3 class="cv-sec-title">${s.cvSections.workshops}</h3>
              ${cv.workshops.map((w) => `
                <div class="cv-entry">
                  <div class="cv-date">${w.period}</div>
                  <div>
                    <div class="cv-entry-title">${t(w.title)}</div>
                    <div class="cv-entry-sub">${t(w.sub)}</div>
                    <p class="cv-entry-desc">${t(w.desc)}</p>
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="cv-section">
              <h3 class="cv-sec-title">${s.cvSections.education}</h3>
              ${cv.education.map((ed) => `
                <div class="cv-entry">
                  <div class="cv-date">${t(ed.period)}</div>
                  <div>
                    <div class="cv-entry-title">${t(ed.title)}</div>
                    <div class="cv-entry-sub">${t(ed.org)}</div>
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="cv-section">
              <h3 class="cv-sec-title">${s.cvSections.skills}</h3>
              <div class="cv-two-col">
                <div>
                  <div class="skill-group">
                    <div class="skill-group-title">${s.cvSections.softwareTitle}</div>
                    ${cv.software.map((sw) => `
                      <div class="skill-row">
                        <span>${sw.name}</span>
                        <span class="skill-ticks" aria-label="${sw.level}/5">${renderSkillTicks(sw.level)}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>

                <div>
                  <div class="skill-group">
                    <div class="skill-group-title">${s.cvSections.techSkillsTitle}</div>
                    ${cv.technicalSkills.map((sk) => `
                      <div class="skill-row">
                        <span>${t(sk)}</span>
                        <span class="skill-ticks" aria-label="${sk.level}/5">${renderSkillTicks(sk.level)}</span>
                      </div>
                    `).join("")}
                  </div>

                  <div class="skill-group">
                    <div class="skill-group-title">${s.cvSections.softSkillsTitle}</div>
                    ${cv.softSkills.map((sk) => `
                      <div class="skill-row">
                        <span>${t(sk)}</span>
                        <span class="skill-ticks" aria-label="${sk.level}/5">${renderSkillTicks(sk.level)}</span>
                      </div>
                    `).join("")}
                  </div>

                  <div class="skill-group">
                    <div class="skill-group-title">${s.cvSections.languages}</div>
                    ${cv.languages.map((l) => `
                      <div class="lang-row">
                        <span>${t(l.name)}</span>
                        <span class="mono">${t(l.level)}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    document.getElementById("print-cv-btn").addEventListener("click", () => window.print());
  }

  /* ---------- SLIDER PRIMA / DOPO ---------- */
  function initBeforeAfterSlider() {
    const slider = document.getElementById("ba-slider");
    const after = document.getElementById("ba-after");
    const handle = document.getElementById("ba-handle");
    if (!slider || !after || !handle) return;

    let dragging = false;

    const setPos = (clientX) => {
      const rect = slider.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(2, Math.min(98, pct));
      after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      handle.style.left = `${pct}%`;
      handle.setAttribute("aria-valuenow", Math.round(pct));
    };

    handle.addEventListener("pointerdown", (e) => {
      dragging = true;
      handle.setPointerCapture(e.pointerId);
    });

    slider.addEventListener("pointerdown", (e) => {
      dragging = true;
      setPos(e.clientX);
    });

    window.addEventListener("pointermove", (e) => {
      if (dragging) setPos(e.clientX);
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
    });
  }

  /* ---------- LIGHTBOX ---------- */
  function openLightbox(index) {
    if (!state.lightboxItems.length) return;
    state.lightboxIndex = index;
    const item = state.lightboxItems[index];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCap.textContent = item.caption;
    lightboxEl.classList.add("open");
    lightboxEl.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightboxEl.classList.remove("open");
    lightboxEl.setAttribute("aria-hidden", "true");
  }

  function stepLightbox(dir) {
    const len = state.lightboxItems.length;
    if (!len) return;
    openLightbox((state.lightboxIndex + dir + len) % len);
  }

  /* ---------- RENDER PRINCIPALE & EVENTI ---------- */
  function render() {
    parseHash();
    updateChromeText();

    if (state.route === "home") renderHome();
    else if (state.route === "portfolio") renderPortfolio();
    else if (state.route === "project") renderProjectDetail();
    else if (state.route === "cv") renderCV();
  }

  document.addEventListener("click", (e) => {
    const routeLink = e.target.closest("[data-route]");
    if (routeLink) {
      e.preventDefault();
      navigate(routeLink.dataset.route);
      return;
    }

    const card = e.target.closest("[data-open-project]");
    if (card) {
      navigate(`project/${card.dataset.openProject}`);
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      state.filter = filterBtn.dataset.filter;
      renderPortfolio();
      return;
    }

    const zoomThumb = e.target.closest("[data-zoom-index]");
    if (zoomThumb) {
      const thumbImg = zoomThumb.querySelector("img");
      if (thumbImg && thumbImg.style.display !== "none") {
        openLightbox(Number(zoomThumb.dataset.zoomIndex));
      }
    }
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "it" ? "en" : "it";
    localStorage.setItem("nc_lang", state.lang);
    render();
  });

  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("mobile-nav").classList.toggle("open");
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightboxEl.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  window.addEventListener("hashchange", render);
  render();
})();