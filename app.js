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
  const esc = (str) => String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  window.handleImgFallback = function (img) {
    const parent = img.parentElement;
    if (!parent || parent.querySelector(".img-placeholder")) return;
    img.style.display = "none";
    const ph = document.createElement("div");
    ph.className = "img-placeholder";
    ph.innerHTML = `<strong>${img.getAttribute("src")}</strong><span>${img.dataset.hint || "Esporta tavola dal PDF"}</span>`;
    parent.appendChild(ph);
  };

  function setDynamicPrintOrientation(isLandscape) {
    let styleTag = document.getElementById("dynamic-page-size");
    if (isLandscape) {
      if (!styleTag) {
        styleTag = document.createElement("style");
        styleTag.id = "dynamic-page-size";
        document.head.appendChild(styleTag);
      }
      styleTag.textContent = "@media print { @page { size: A4 landscape; margin: 0; } }";
    } else if (styleTag) {
      styleTag.remove();
    }
  }

  function parseHash() {
    const hash = window.location.hash.replace(/^#/, "") || "home";
    if (hash.startsWith("project/")) {
      state.route = "project";
      state.projectId = hash.replace("project/", "");
    } else if (["home", "portfolio", "cv", "print-portfolio"].includes(hash)) {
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
      el.classList.toggle("active", r === state.route || (r === "portfolio" && state.route === "project"));
    });
  }

  function renderProjectCard(p) {
    return `
      <article class="project-card" data-open-project="${p.id}">
        <div class="card-media">
          <img src="${p.cover}" alt="${esc(t(p.title))}" loading="lazy"
               data-hint="${esc(p.pdfHint)}" onerror="handleImgFallback(this)" />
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
      </article>`;
  }

  function renderHome() {
    const s = SITE_DATA.ui[state.lang];
    const featured = SITE_DATA.projects.filter((p) => p.featured);
    const cv = SITE_DATA.cv;
    const press = SITE_DATA.press;

    state.lightboxItems = press.images.map((im) => ({
      src: im.src,
      caption: t(im.caption)
    }));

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
          <div class="projects-grid">${featured.map(renderProjectCard).join("")}</div>
        </div>
      </section>

      <section class="section-pad border-top">
        <div class="container">
          <div class="sec-head">
            <div>
              <p class="sec-kicker mono">${t(press.kicker)}</p>
              <h2 class="sec-title">${t(press.sectionTitle)}</h2>
            </div>
            <a href="${press.articleUrl}" target="_blank" rel="noopener" class="link-arrow">${t(press.articleCta)}</a>
          </div>

          <div class="press-box">
            <div class="press-mosaic">
              ${press.images.map((im, i) => `
                <div class="press-photo ${im.tall ? "tall" : ""} ${im.contain ? "contain" : ""}" data-zoom-index="${i}">
                  <img src="${im.src}" alt="${esc(t(im.caption))}" loading="lazy"
                       data-hint="${esc(im.hint)}" onerror="handleImgFallback(this)" />
                  <span class="zoom-hint">${s.zoomBadge}</span>
                </div>`).join("")}
            </div>

            <div class="press-content">
              <span class="press-badge">${t(press.badge)}</span>
              <h3 class="press-title">${t(press.title)}</h3>
              <p class="press-sub">${t(press.subtitle)}</p>
              <p class="press-desc">${t(press.desc)}</p>
              <div class="press-actions">
                <a href="${press.articleUrl}" target="_blank" rel="noopener" class="btn btn-pdf" style="--proj-color:#4E7D78;">${t(press.articleCta)}</a>
              </div>
            </div>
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
              <img src="${SITE_DATA.profile.photo}" alt="${esc(SITE_DATA.profile.name)}"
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
                <p>Harvard GSD × Toshiko Mori (2025) · BIP European Heritage (2026)</p>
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
      </section>`;
  }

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
            <a href="${t(SITE_DATA.profile.portfolioPdf)}" target="_blank" rel="noopener" class="btn btn-primary">${s.downloadPortfolio}</a>
          </div>
          <div class="filter-bar" role="tablist">
            ${filterKeys.map((key) => `
              <button class="filter-btn ${state.filter === key ? "active" : ""}" data-filter="${key}" type="button">
                ${s.filters[key]}
              </button>`).join("")}
          </div>
          <div class="projects-grid">${filtered.map(renderProjectCard).join("")}</div>
        </div>
      </section>`;
  }

  function renderProjectDetail() {
    const s = SITE_DATA.ui[state.lang];
    const idx = SITE_DATA.projects.findIndex((p) => p.id === state.projectId);
    const safeIdx = idx >= 0 ? idx : 0;
    const project = SITE_DATA.projects[safeIdx];
    const prevP = SITE_DATA.projects[(safeIdx - 1 + SITE_DATA.projects.length) % SITE_DATA.projects.length];
    const nextP = SITE_DATA.projects[(safeIdx + 1) % SITE_DATA.projects.length];

    state.lightboxItems = project.gallery.map((g) => ({ src: g.src, caption: t(g.caption) }));

    const compareHtml = project.compare ? `
      <div class="compare-block">
        <div class="block-heading">
          <h3>${s.compareTitle}</h3>
          <span class="mono" style="color:var(--muted)">${s.compareHint}</span>
        </div>
        <div class="ba-slider" id="ba-slider">
          <div class="ba-img-wrap">
            <img src="${project.compare.before}" alt="${esc(s.beforeLabel)}"
                 data-hint="${esc(project.compare.beforeHint)}" onerror="handleImgFallback(this)" />
          </div>
          <div class="ba-img-wrap ba-after" id="ba-after">
            <img src="${project.compare.after}" alt="${esc(s.afterLabel)}"
                 data-hint="${esc(project.compare.afterHint)}" onerror="handleImgFallback(this)" />
          </div>
          <span class="ba-label left">${s.beforeLabel}</span>
          <span class="ba-label right">${s.afterLabel}</span>
          <div class="ba-handle" id="ba-handle" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" tabindex="0">
            <div class="ba-knob">↔</div>
          </div>
        </div>
      </div>` : "";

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
                  <img src="${item.src}" alt="${esc(t(item.caption))}" loading="lazy"
                       data-hint="${esc(project.pdfHint.split("·")[0].trim() + " · " + item.hint)}"
                       onerror="handleImgFallback(this)" />
                  <span class="zoom-hint">${s.zoomBadge}</span>
                </div>
                <figcaption class="gallery-caption">${t(item.caption)}</figcaption>
              </figure>`).join("")}
          </div>
          <div class="project-nav-footer">
            <a href="#project/${prevP.id}" class="btn btn-outline">${s.prevProject} (${prevP.num})</a>
            ${project.pdf ? `<a href="${project.pdf}" target="_blank" rel="noopener" class="btn btn-pdf" style="--proj-color:${project.color};">${s.fullPdf}</a>` : ""}
            <a href="#project/${nextP.id}" class="btn btn-outline">(${nextP.num}) ${s.nextProject}</a>
          </div>
        </div>
      </section>`;

    if (project.compare) initBeforeAfterSlider();
  }

  function renderSkillTicks(level) {
    return Array.from({ length: 5 }, (_, i) => `<span class="tick ${i < level ? "filled" : ""}"></span>`).join("");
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
            <a href="${t(cv.pdf)}" target="_blank" rel="noopener" class="btn btn-primary">${s.printCv}</a>
          </div>
          <div class="cv-sheet">
            <div class="cv-header">
              <div class="profile-frame">
                <img src="${p.photo}" alt="${esc(p.name)}"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                <div class="profile-monogram" style="display:none;"><span class="initials">NC</span></div>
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
                </div>`).join("")}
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
                    ${w.link ? `<a href="${w.link.url}" target="_blank" rel="noopener" class="cv-ext-link">${t(w.link.label)}</a>` : ""}
                  </div>
                </div>`).join("")}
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
                </div>`).join("")}
            </div>

            <div class="cv-section">
              <h3 class="cv-sec-title">${s.cvSections.skills}</h3>
              <div class="cv-two-col">
                <div class="skill-group">
                  <div class="skill-group-title">${s.cvSections.softwareTitle}</div>
                  ${cv.software.map((sw) => `
                    <div class="skill-row">
                      <span>${sw.name}</span>
                      <span class="skill-ticks" aria-label="${sw.level}/5">${renderSkillTicks(sw.level)}</span>
                    </div>`).join("")}
                </div>
                <div>
                  <div class="skill-group">
                    <div class="skill-group-title">${s.cvSections.techSkillsTitle}</div>
                    ${cv.technicalSkills.map((sk) => `
                      <div class="skill-row">
                        <span>${t(sk)}</span>
                        <span class="skill-ticks" aria-label="${sk.level}/5">${renderSkillTicks(sk.level)}</span>
                      </div>`).join("")}
                  </div>
                  <div class="skill-group">
                    <div class="skill-group-title">${s.cvSections.softSkillsTitle}</div>
                    ${cv.softSkills.map((sk) => `
                      <div class="skill-row">
                        <span>${t(sk)}</span>
                        <span class="skill-ticks" aria-label="${sk.level}/5">${renderSkillTicks(sk.level)}</span>
                      </div>`).join("")}
                  </div>
                  <div class="skill-group">
                    <div class="skill-group-title">${s.cvSections.languages}</div>
                    ${cv.languages.map((l) => `
                      <div class="lang-row">
                        <span>${t(l.name)}</span>
                        <span class="mono">${t(l.level)}</span>
                      </div>`).join("")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  }

  function renderTocRow(proj) {
    return `
      <div class="pf-toc-row">
        <span class="pf-toc-num">${proj.num}</span>
        <span class="pf-toc-swatch" style="background:${proj.color};"></span>
        <div>
          <div class="pf-toc-title">${t(proj.title)}</div>
          <div class="pf-toc-sub">${t(proj.typology)} · ${proj.location}</div>
        </div>
        <span class="pf-toc-year">${proj.year}</span>
      </div>`;
  }

  function renderPrintPortfolio() {
    const s = SITE_DATA.ui[state.lang];
    const p = SITE_DATA.profile;
    const cv = SITE_DATA.cv;
    const isIt = state.lang === "it";

    let pageCounter = 3;

    const projectSheetsHtml = SITE_DATA.projects.map((proj) => {
      pageCounter += 1;
      const introPageNum = String(pageCounter).padStart(2, "0");

      const introSheet = `
        <section class="pf-sheet">
          <div class="pf-proj-intro">
            <div class="pf-proj-side" style="background-color:${proj.color};">
              <div>
                <div class="pf-proj-num">${proj.num}</div>
                <h2 class="pf-proj-title">${t(proj.title)}</h2>
                <div class="pf-proj-specs">
                  <div><strong>${s.specPlace}:</strong> ${proj.location}</div>
                  <div><strong>${s.specYear}:</strong> ${proj.year}</div>
                  <div><strong>${s.specType}:</strong> ${t(proj.typology)}</div>
                  <div><strong>${s.specCourse}:</strong> ${t(proj.course)}</div>
                  <div><strong>${s.specSoftware}:</strong> ${proj.software}</div>
                </div>
                <p class="pf-proj-summary">${t(proj.summary)}</p>
              </div>
              <div class="pf-proj-tags">
                ${t(proj.keywords).map((kw) => `<span>${kw}</span>`).join("")}
              </div>
            </div>
            <div class="pf-proj-hero-pane">
              <div class="pf-hero-img-box">
                <img src="${proj.cover}" alt="${esc(t(proj.title))}" />
              </div>
              <div class="pf-sheet-footer">
                <span>${proj.num} · ${t(proj.title)}</span>
                <span>${introPageNum}</span>
              </div>
            </div>
          </div>
        </section>`;

      const plates = [];
      if (proj.compare) {
        plates.push({ src: proj.compare.before, caption: `${s.beforeLabel} — ${t(proj.title)}` });
        plates.push({ src: proj.compare.after, caption: `${s.afterLabel} — ${t(proj.title)}` });
      }
      proj.gallery.forEach((g) => {
        if (g.src !== proj.cover && (!proj.compare || (g.src !== proj.compare.before && g.src !== proj.compare.after))) {
          plates.push({ src: g.src, caption: t(g.caption) });
        }
      });

      const plateSheets = [];
      for (let i = 0; i < plates.length; i += 4) {
        pageCounter += 1;
        const pNum = String(pageCounter).padStart(2, "0");
        const chunk = plates.slice(i, i + 4);
        const gridClass = chunk.length === 1 ? "count-1" : chunk.length === 2 ? "count-2" : "";

        plateSheets.push(`
          <section class="pf-sheet pf-plates-sheet">
            <div class="pf-sheet-header">
              <strong>${proj.num} — ${t(proj.title)}</strong>
              <span>${s.platesTitle}</span>
            </div>
            <div class="pf-plates-grid ${gridClass}">
              ${chunk.map((item) => `
                <figure class="pf-plate-cell">
                  <div class="pf-plate-frame">
                    <img src="${item.src}" alt="${esc(item.caption)}" />
                  </div>
                  <figcaption class="pf-plate-cap">${item.caption}</figcaption>
                </figure>`).join("")}
            </div>
            <div class="pf-sheet-footer">
              <span>${p.name} · Portfolio 2026</span>
              <span>${pNum}</span>
            </div>
          </section>`);
      }

      return introSheet + plateSheets.join("");
    }).join("");

    const leftToc = SITE_DATA.projects.slice(0, 5);
    const rightToc = SITE_DATA.projects.slice(5);

    appEl.innerHTML = `
      <div class="pf-book-toolbar">
        <div class="container pf-book-toolbar-inner">
          <div>
            <p class="mono" style="color:var(--muted)">${isIt ? "ANTEPRIMA ESPORTAZIONE PDF · A4 ORIZZONTALE" : "PDF EXPORT PREVIEW · A4 LANDSCAPE"}</p>
            <strong style="font-size:0.95rem;">${isIt ? "Attiva 'Grafica di sfondo' e disattiva 'Intestazioni e piè di pagina' nella finestra di stampa." : "Enable 'Background graphics' and disable 'Headers and footers' in the print dialog."}</strong>
          </div>
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            <a href="#portfolio" class="btn btn-outline" data-route="portfolio">${s.backToPortfolio}</a>
            <button class="btn btn-primary" id="save-portfolio-pdf" type="button">↓ ${isIt ? "Salva Portfolio PDF (A4 Orizzontale)" : "Save Portfolio PDF (A4 Landscape)"}</button>
          </div>
        </div>
      </div>

      <div class="pf-book-stage">
        <section class="pf-sheet pf-cover">
          <div class="pf-corners">
            <span>2026</span>
            <span>UNIPG</span>
          </div>
          <div class="pf-cover-center">
            <h1 class="pf-cover-title">PORTFOLIO</h1>
            <div class="pf-cover-line"></div>
            <p class="pf-cover-sub">${isIt ? "Ingegneria Edile-Architettura · Opere Selezionate" : "Building Engineering & Architecture · Selected Works"}</p>
          </div>
          <div class="pf-corners">
            <span>NICCOLÒ CAROTENUTO</span>
            <span class="pf-dot"></span>
          </div>
        </section>

        <section class="pf-sheet pf-about-sheet">
          <div class="pf-about-top">
            <span class="pf-about-kicker">${isIt ? "PROFILO" : "ABOUT ME"}</span>
            <div class="pf-about-contacts">
              <div class="pf-about-contacts-title">${isIt ? "CONTATTI" : "CONTACT INFO"}</div>
              <div>${p.email}</div>
              <div>${p.phone}</div>
              <div>${p.location}</div>
            </div>
          </div>

          <div class="pf-about-bottom">
            <div class="pf-about-photo">
              <img src="${p.photo}" alt="${esc(p.name)}"
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
              <div class="profile-monogram" style="display:none;"><span class="initials">NC</span></div>
            </div>
            <div class="pf-about-text-wrap">
              <div class="pf-about-name">${p.name}</div>
              <div class="pf-about-role">${t(p.university)}</div>
              <p class="pf-about-bio">${t(cv.bio)}</p>
            </div>
          </div>
        </section>

        <section class="pf-sheet pf-toc-sheet">
          <div class="pf-toc-header">
            <span class="pf-toc-heading">${isIt ? "INDICE" : "CONTENTS"}</span>
            <span class="mono" style="color:#666666;">01 — 10</span>
          </div>

          <div class="pf-toc-grid">
            <div class="pf-toc-col">${leftToc.map(renderTocRow).join("")}</div>
            <div class="pf-toc-col">${rightToc.map(renderTocRow).join("")}</div>
          </div>

          <div class="pf-sheet-footer">
            <span>${p.name} · Portfolio 2026</span>
            <span>03</span>
          </div>
        </section>

        ${projectSheetsHtml}

        <section class="pf-sheet pf-cover">
          <div class="pf-corners">
            <span>2026</span>
            <span>UNIPG</span>
          </div>
          <div class="pf-cover-center">
            <p class="pf-cover-sub" style="color:#161616; font-size:10pt; text-transform:none; letter-spacing:0.06em;">${p.email} · ${p.phone}</p>
            <div class="pf-cover-line"></div>
            <p class="pf-cover-sub">${t(p.university)}</p>
          </div>
          <div class="pf-corners">
            <span>NICCOLÒ CAROTENUTO</span>
            <span class="pf-dot"></span>
          </div>
        </section>
      </div>`;

    document.getElementById("save-portfolio-pdf").addEventListener("click", () => window.print());
  }

  function initBeforeAfterSlider() {
    const slider = document.getElementById("ba-slider");
    const after = document.getElementById("ba-after");
    const handle = document.getElementById("ba-handle");
    if (!slider || !after || !handle) return;
    let dragging = false;

    const setPos = (clientX) => {
      const rect = slider.getBoundingClientRect();
      const pct = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
      after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      handle.style.left = `${pct}%`;
      handle.setAttribute("aria-valuenow", Math.round(pct));
    };

    handle.addEventListener("pointerdown", (e) => { dragging = true; handle.setPointerCapture(e.pointerId); });
    slider.addEventListener("pointerdown", (e) => { dragging = true; setPos(e.clientX); });
    window.addEventListener("pointermove", (e) => { if (dragging) setPos(e.clientX); });
    window.addEventListener("pointerup", () => { dragging = false; });
  }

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
    if (len) openLightbox((state.lightboxIndex + dir + len) % len);
  }

  function render() {
    parseHash();
    updateChromeText();
    setDynamicPrintOrientation(state.route === "print-portfolio");

    if (state.route === "home") renderHome();
    else if (state.route === "portfolio") renderPortfolio();
    else if (state.route === "project") renderProjectDetail();
    else if (state.route === "cv") renderCV();
    else if (state.route === "print-portfolio") renderPrintPortfolio();
  }

  document.addEventListener("click", (e) => {
    const routeLink = e.target.closest("[data-route]");
    if (routeLink) { e.preventDefault(); navigate(routeLink.dataset.route); return; }

    const card = e.target.closest("[data-open-project]");
    if (card) { navigate(`project/${card.dataset.openProject}`); return; }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) { state.filter = filterBtn.dataset.filter; renderPortfolio(); return; }

    const zoomThumb = e.target.closest("[data-zoom-index]");
    if (zoomThumb) {
      const thumbImg = zoomThumb.querySelector("img");
      if (thumbImg && thumbImg.style.display !== "none") openLightbox(Number(zoomThumb.dataset.zoomIndex));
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
  lightboxEl.addEventListener("click", (e) => { if (e.target === lightboxEl) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (!lightboxEl.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  window.addEventListener("hashchange", render);
  render();
})();
