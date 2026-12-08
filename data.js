const SITE_DATA = {
  profile: {
    name: "Niccolò Carotenuto",
    email: "ncarotenuto6@gmail.com",
    phone: "+39 391 148 3926",
    location: "Deruta (PG), Italia",
    photo: "img/profile.jpg",
    portfolioPdf: {
      it: "pdf/portfolio-it.pdf",
      en: "pdf/portfolio-en.pdf"
    },
    university: {
      it: "Università degli Studi di Perugia · Dipartimento di Ingegneria Civile e Ambientale",
      en: "University of Perugia · Department of Civil and Environmental Engineering"
    }
  },

  press: {
    kicker: {
      it: "WORKSHOP INTERNAZIONALE & STAMPA · 10/2025",
      en: "INTERNATIONAL WORKSHOP & PRESS · 10/2025"
    },
    sectionTitle: {
      it: "In evidenza — Harvard GSD × UNIPG",
      en: "Featured — Harvard GSD × UNIPG"
    },
    badge: {
      it: "Pubblicato su PerugiaToday",
      en: "Featured on PerugiaToday"
    },
    title: {
      it: "Perugia in Cross Roads · Natural Music Park",
      en: "Perugia in Cross Roads · Natural Music Park"
    },
    subtitle: {
      it: "Con Toshiko Mori (Harvard GSD) · Esposto all'Università per Stranieri di Perugia",
      en: "With Toshiko Mori (Harvard GSD) · Exhibited at University for Foreigners of Perugia"
    },
    desc: {
      it: "Durante il workshop internazionale guidato da Toshiko Mori con gli studenti di Harvard GSD, il progetto ripensa l'area di Str. S. Galigano – Rimbocchi come un parco sonoro immerso nel verde: un padiglione semi-aperto curvo affacciato su un palco naturale, laboratori musicali, una bottega di liuteria (Luthier Workshop) e installazioni di tubi metallici mossi dal vento («Nature Making Music»). Uno degli acquerelli originali è stato selezionato e pubblicato su PerugiaToday.",
      en: "Developed during the international workshop led by Toshiko Mori alongside Harvard GSD students, the proposal reimagines Str. S. Galigano – Rimbocchi as an open-air sonic park: a curved semi-open pavilion overlooking a natural stage, music labs, a luthier workshop, and wind-activated metal tube installations ('Nature Making Music'). One of the hand-painted watercolors was featured on PerugiaToday."
    },
    articleUrl: "https://www.perugiatoday.it/attualita/progetti-studenti-harvard-toshiko-mori.html",
    articleCta: {
      it: "Leggi l'articolo su PerugiaToday ↗",
      en: "Read article on PerugiaToday ↗"
    },
    images: [
      {
        src: "img/harvard/published.jpg",
        tall: true,
        contain: true,
        caption: {
          it: "Natural Music Park — acquerello originale esposto alla Stranieri e pubblicato su PerugiaToday",
          en: "Natural Music Park — original watercolor exhibited in Perugia and featured on PerugiaToday"
        },
        hint: "Carica img/harvard/published.jpg"
      },
      {
        src: "img/harvard/concept.jpg",
        tall: false,
        contain: true,
        caption: {
          it: "Project Development Concept — padiglione curvo, Luthier Workshop e tubi sonori 'Nature Making Music'",
          en: "Project Development Concept — curved pavilion, Luthier Workshop & wind-sound tubes"
        },
        hint: "Carica img/harvard/concept.jpg"
      },
      {
        src: "img/harvard/group.jpg",
        tall: false,
        contain: false,
        caption: {
          it: "Perugia al tramonto — foto di gruppo con Toshiko Mori e gli studenti di Harvard GSD e UNIPG",
          en: "Perugia at sunset — group photo with Toshiko Mori, Harvard GSD and UNIPG students"
        },
        hint: "Carica img/harvard/group.jpg"
      }
    ]
  },

  ui: {
    it: {
      brandTag: "INGEGNERIA EDILE-ARCHITETTURA · UNIPG",
      navHome: "Home",
      navPortfolio: "Portfolio",
      navCv: "CV",
      navCvFull: "Curriculum Vitae",
      heroYear: "PORTFOLIO ARCHITETTURA & INGEGNERIA · 2026",
      heroLoc: "PERUGIA / DERUTA, ITALIA",
      heroSubtitle: "Studente del Corso di Laurea Magistrale a Ciclo Unico in Ingegneria Edile-Architettura presso l'Università degli Studi di Perugia.",
      heroQuote: "Un percorso tra immaginazione spaziale e rigore costruttivo, dove il disegno a mano diventa il primo strumento di pensiero progettuale.",
      ctaProjects: "Esplora i progetti",
      ctaCv: "Vedi CV",
      featuredKicker: "OPERE SELEZIONATE · 01—04",
      featuredTitle: "Progetti in evidenza",
      viewAllProjects: "Tutti i 10 progetti →",
      cvPreviewKicker: "PROFILO & COMPETENZE",
      cvPreviewTitle: "In breve",
      readFullCv: "Apri CV completo →",
      portfolioKicker: "ARCHIVIO COMPLETO · 2021—2026",
      portfolioTitle: "Portfolio",
      downloadPortfolio: "Scarica Portfolio (PDF) ↗",
      backToPortfolio: "← Torna al Portfolio",
      prevProject: "← Progetto precedente",
      nextProject: "Progetto successivo →",
      fullPdf: "Presentazione completa (PDF) ↗",
      compareTitle: "Confronto Interattivo — Prima / Dopo",
      compareHint: "Trascina il cursore per confrontare lo stato attuale con il progetto",
      beforeLabel: "Stato attuale",
      afterLabel: "Progetto",
      platesTitle: "Tavole, Schizzi & Render",
      clickZoom: "Clicca sulle tavole per ingrandire",
      zoomBadge: "ZOOM +",
      printCv: "Scarica CV (PDF) ↗",
      cvBadge: "CURRICULUM VITAE",
      footerRole: "Ingegneria Edile-Architettura — UNIPG",
      specPlace: "Luogo",
      specYear: "Anno",
      specType: "Tipologia",
      specCourse: "Corso & Docenti",
      specTeam: "Gruppo di lavoro",
      specSoftware: "Strumenti",
      filters: {
        all: "Tutti (10)",
        design: "Progettazione",
        restoration: "Restauro & Rilievo",
        urban: "Urbanistica",
        tech: "Tecnologia & Parametrico",
        drawing: "Disegno a Mano"
      },
      cvSections: {
        about: "Profilo",
        experience: "Esperienze & Tirocini",
        workshops: "Workshop, Convegni & Programmi Internazionali",
        education: "Istruzione",
        skills: "Competenze",
        languages: "Lingue",
        softSkillsTitle: "Competenze Trasversali",
        techSkillsTitle: "Competenze Tecniche e Progettuali",
        softwareTitle: "Software e Strumenti Digitali"
      }
    },
    en: {
      brandTag: "BUILDING ENGINEERING & ARCHITECTURE · UNIPG",
      navHome: "Home",
      navPortfolio: "Portfolio",
      navCv: "CV",
      navCvFull: "Curriculum Vitae",
      heroYear: "ARCHITECTURE & ENGINEERING PORTFOLIO · 2026",
      heroLoc: "PERUGIA / DERUTA, ITALY",
      heroSubtitle: "Single-Cycle Master's student in Building Engineering and Architecture at the University of Perugia.",
      heroQuote: "Bridging spatial imagination and structural rigor, where hand drawing remains the primary tool for architectural thinking.",
      ctaProjects: "Explore Projects",
      ctaCv: "View CV",
      featuredKicker: "SELECTED WORKS · 01—04",
      featuredTitle: "Featured Projects",
      viewAllProjects: "All 10 projects →",
      cvPreviewKicker: "PROFILE & CAPABILITIES",
      cvPreviewTitle: "Overview",
      readFullCv: "Full Curriculum Vitae →",
      portfolioKicker: "SELECTED ARCHIVE · 2021—2026",
      portfolioTitle: "Portfolio",
      downloadPortfolio: "Download Portfolio (PDF) ↗",
      backToPortfolio: "← Back to Portfolio",
      prevProject: "← Previous project",
      nextProject: "Next project →",
      fullPdf: "Full Presentation (PDF) ↗",
      compareTitle: "Interactive Comparison — Before / After",
      compareHint: "Drag the handle to compare existing conditions and design proposal",
      beforeLabel: "Existing",
      afterLabel: "Proposal",
      platesTitle: "Drawings, Sketches & Renders",
      clickZoom: "Click any plate to enlarge",
      zoomBadge: "ZOOM +",
      printCv: "Download CV (PDF) ↗",
      cvBadge: "CURRICULUM VITAE",
      footerRole: "Building Engineering & Architecture — UNIPG",
      specPlace: "Location",
      specYear: "Year",
      specType: "Typology",
      specCourse: "Studio & Faculty",
      specTeam: "Team",
      specSoftware: "Tools",
      filters: {
        all: "All (10)",
        design: "Architectural Design",
        restoration: "Restoration & Survey",
        urban: "Urban Planning",
        tech: "Technology & Parametric",
        drawing: "Hand Drawing"
      },
      cvSections: {
        about: "About Me",
        experience: "Work & Training Experience",
        workshops: "Workshops, Conferences & International Programs",
        education: "Education",
        skills: "Skills",
        languages: "Languages",
        softSkillsTitle: "Soft Skills",
        techSkillsTitle: "Technical & Design Skills",
        softwareTitle: "Software & Digital Tools"
      }
    }
  },

  cv: {
    pdf: {
      it: "pdf/cv-it.pdf",
      en: "pdf/cv-en.pdf"
    },
    bio: {
      it: "Sono curioso per natura, verso tutto ciò che ruota intorno al mio percorso di studi e anche ben oltre: questa attitudine alimenta idee originali e mi aiuta a comprendere meglio le persone e i luoghi. Il corso di laurea in Ingegneria Edile-Architettura mi sta permettendo di fondere il lato più immaginativo e poetico con quello razionale e costruttivo. Nutro una profonda passione per il disegno a mano, anche tecnico: sapere che dietro ogni tratto esiste un ragionamento conferisce al disegno un valore inestimabile.",
      en: "I am naturally curious about everything both within and beyond my field of study—an attitude that sparks original ideas and helps me connect deeply with people and places. Studying Building Engineering and Architecture allows me to merge my imaginative side with structural rationality. I am deeply passionate about hand drawing, including technical drafting: knowing that every line carries an underlying reasoning gives drawing an invaluable meaning."
    },
    experience: [
      {
        period: "2020",
        role: {
          it: "Alternanza Scuola-Lavoro — Rilievo e Studio Architettonico",
          en: "School-Work Internship — Architectural Survey & Study"
        },
        org: "Ufficio Tecnico del Santuario di Pompei (NA)",
        desc: {
          it: "Collaborazione con l'Ufficio Tecnico per il rilievo e lo studio storico-costruttivo della Cappella della Madonna delle Grazie in Sant'Abbondio.",
          en: "Collaborated with the Sanctuary Technical Office on the survey and historical-constructive study of the Chapel of Madonna delle Grazie in Sant'Abbondio."
        }
      },
      {
        period: "2019",
        role: {
          it: "Alternanza Scuola-Lavoro — Studio del Patrimonio Storico",
          en: "School-Work Internship — Heritage Study"
        },
        org: "Ufficio Tecnico del Santuario di Pompei (NA)",
        desc: {
          it: "Affiancamento tecnico presso l'Ufficio Tecnico del Santuario per l'analisi documentale e lo studio tipologico delle Case Operaie.",
          en: "Assisted the Technical Office with archival analysis and typological study of the historic Workers' Houses (Case Operaie)."
        }
      }
    ],
    workshops: [
      {
        period: "04/2026 – 06/2026",
        title: "Blended Intensive Program (BIP) — Neglected Heritage in Umbria",
        sub: "University of Perugia · University of Ioannina · OTH Regensburg · UPM Madrid · URJC Madrid",
        desc: {
          it: "\"Analysis and reuse of architectural neglected heritage in Umbria. Restoration, sustainable re-use and local identities\": programma intensivo internazionale dedicato al recupero sostenibile del patrimonio dismesso.",
          en: "\"Analysis and reuse of architectural neglected heritage in Umbria. Restoration, sustainable re-use and local identities\": international intensive program focused on sustainable adaptive reuse."
        }
      },
      {
        period: "01/2026",
        title: {
          it: "Convegno \"Il restauro architettonico fra progetto e contemporaneità\"",
          en: "Conference \"Architectural Restoration between Design and Contemporaneity\""
        },
        sub: "Perugia e Norcia",
        desc: {
          it: "Partecipazione alle giornate di studio sul dialogo tra conservazione delle preesistenze storiche e innesti architettonici contemporanei.",
          en: "Attended academic symposiums exploring the dialogue between heritage conservation and contemporary architectural interventions."
        }
      },
      {
        period: "10/2025",
        title: "Workshop \"PERUGIA IN CROSS ROADS\" — Natural Music Park",
        sub: {
          it: "Harvard Graduate School of Design (con Toshiko Mori) × UNIPG · Esposto all'Università per Stranieri",
          en: "Harvard Graduate School of Design (with Toshiko Mori) × UNIPG · Exhibited at University for Foreigners"
        },
        desc: {
          it: "Laboratorio progettuale internazionale sulle connessioni urbane di Perugia (Str. S. Galigano – Rimbocchi). Progetto di parco musicale con padiglione semi-aperto e bottega di liuteria, con acquerello pubblicato su PerugiaToday.",
          en: "International design workshop on Perugia's urban crossroads (Str. S. Galigano – Rimbocchi). Concept for a Natural Music Park with semi-open pavilion and luthier workshop; original watercolor featured on PerugiaToday."
        },
        link: {
          url: "https://www.perugiatoday.it/attualita/progetti-studenti-harvard-toshiko-mori.html",
          label: {
            it: "Leggi articolo su PerugiaToday ↗",
            en: "Read article on PerugiaToday ↗"
          }
        }
      }
    ],
    education: [
      {
        period: { it: "2020 – in corso", en: "2020 – Present" },
        title: {
          it: "Laurea Magistrale a Ciclo Unico in Ingegneria Edile-Architettura",
          en: "Single-Cycle Master's Degree in Building Engineering & Architecture"
        },
        org: {
          it: "Università degli Studi di Perugia · Dipartimento di Ingegneria Civile e Ambientale",
          en: "University of Perugia · Department of Civil and Environmental Engineering"
        }
      },
      {
        period: "2016 – 2020",
        title: {
          it: "Diploma di Maturità Artistica — Indirizzo Architettura e Ambiente",
          en: "High School Diploma in Art, Architecture & Environment"
        },
        org: "Liceo Artistico \"E. Pascal\" — Pompei (NA)"
      }
    ],
    software: [
      { name: "AutoCAD 2D/3D", level: 5 },
      { name: "Agisoft Metashape", level: 5 },
      { name: "Adobe Photoshop", level: 5 },
      { name: "Adobe Illustrator", level: 5 },
      { name: "D5 Rendering", level: 5 },
      { name: "Revit", level: 4 },
      { name: "Rhinoceros", level: 4 },
      { name: "Grasshopper", level: 4 },
      { name: "Twinmotion", level: 4 },
      { name: "Affinity / Canva", level: 4 },
      { name: "Lumion", level: 3 },
      { name: "QGIS", level: 3 }
    ],
    technicalSkills: [
      { it: "Progettazione architettonica", en: "Architectural Design", level: 5 },
      { it: "Restauro architettonico", en: "Architectural Restoration", level: 5 },
      { it: "Disegno tecnico e a mano", en: "Technical & Hand Drawing", level: 5 },
      { it: "Dettaglio costruttivo", en: "Construction Detailing", level: 5 },
      { it: "Urbanistica", en: "Urban Planning", level: 4 },
      { it: "Analisi energetica", en: "Energy Analysis", level: 4 },
      { it: "Modellazione BIM", en: "BIM Modeling", level: 3 }
    ],
    softSkills: [
      { it: "Lavoro in team", en: "Teamwork", level: 5 },
      { it: "Problem-solving", en: "Problem-solving", level: 5 },
      { it: "Gestione delle scadenze", en: "Deadline Management", level: 5 }
    ],
    languages: [
      { name: { it: "Italiano", en: "Italian" }, level: { it: "Madrelingua", en: "Native" } },
      { name: { it: "Inglese", en: "English" }, level: { it: "Intermedio (B1/B2)", en: "Intermediate (B1/B2)" } }
    ]
  },

  projects: [
    {
      id: "tra-terra-e-cielo",
      num: "01",
      featured: true,
      category: "design",
      color: "#6E7B71",
      title: { it: "Tra Terra e Cielo", en: "Between Earth and Sky" },
      location: "Sansepolcro (AR)",
      year: "2023–2024",
      typology: {
        it: "Polo culturale ipogeo, museo e biblioteca",
        en: "Subterranean cultural hub, museum & library"
      },
      course: {
        it: "Architettura e Composizione 2 · Prof. P. Verducci",
        en: "Architectural Design & Composition 2 · Prof. P. Verducci"
      },
      team: "N. Carotenuto, A. Massarelli, A. Rosini",
      software: "AutoCAD, Rhinoceros, Twinmotion / D5, Photoshop, Illustrator",
      cover: "img/p01/cover.jpg",
      pdf: "pdf/p01.pdf",
      pdfHint: "PDF 'Tra Terra e Cielo' · pag. 39",
      summary: {
        it: "Ai margini della Fortezza Medicea di Sansepolcro, l'intervento scava un nuovo polo culturale dedicandolo a Piero della Francesca senza competere con le mura storiche. Tre livelli ipogei ruotano attorno a un grande cono vetrato in acciaio reticolare che porta la luce zenitale fino alla quota -13,20 m, trasformando il tetto-giardino in un nuovo belvedere urbano.",
        en: "Adjacent to Sansepolcro's Medicean Fortress, the project carves a three-level subterranean cultural hub dedicated to Piero della Francesca while preserving the dominance of the historic ramparts. A central steel-truss glazed cone channels zenithal daylight down to -13.20 m, turning the landscaped green roof into a civic overlook."
      },
      keywords: {
        it: ["Preesistenze", "Immersione", "Copertura", "Emersione", "Taglio"],
        en: ["Heritage", "Immersion", "Green Roof", "Emergence", "Light Cut"]
      },
      gallery: [
        { src: "img/p01/cover.jpg", wide: true, caption: { it: "Vista del modello fisico in legno — dialogo con la Fortezza Medicea", en: "Wooden architectural model — dialogue with the Medicean Fortress" }, hint: "pag. 39" },
        { src: "img/p01/model-section.jpg", wide: false, caption: { it: "Modello sezionato sul cono reticolare centrale", en: "Sectional model through the central trussed cone" }, hint: "pag. 40" },
        { src: "img/p01/concept.jpg", wide: false, caption: { it: "Diagramma generativo: da preesistenze a taglio di luce", en: "Generative concept sequence: from context to light cut" }, hint: "pag. 15" },
        { src: "img/p01/sketch.jpg", wide: false, caption: { it: "Schizzo progettuale a mano su planimetria storica", en: "Hand-drawn design sketch over historic site plan" }, hint: "pag. 18" },
        { src: "img/p01/section.jpg", wide: false, caption: { it: "Sezioni longitudinali B-B' e C-C' sul sistema ipogeo", en: "Longitudinal sections B-B' and C-C' through subterranean levels" }, hint: "pag. 33" },
        { src: "img/p01/detail.jpg", wide: true, caption: { it: "Dettaglio costruttivo del nodo copertura-reticolare", en: "Construction detail of roof slab and trussed cone node" }, hint: "pag. 34" },
        { src: "img/p01/render-int.jpg", wide: false, caption: { it: "Vista interna della sala lettura attorno al cono strutturale", en: "Interior render of the reading room around the trussed cone" }, hint: "pag. 36" },
        { src: "img/p01/render-ext.jpg", wide: false, caption: { it: "Ingresso ipogeo dal parco delle mura", en: "Subterranean entrance from the historic walls park" }, hint: "pag. 37" }
      ]
    },

    {
      id: "chiesa-di-san-donato",
      num: "02",
      featured: true,
      category: "restoration",
      color: "#8E5A46",
      title: { it: "Chiesa di San Donato", en: "Church of San Donato" },
      location: "Ossaia, Cortona (AR)",
      year: "2025–2026",
      typology: {
        it: "Restauro architettonico, consolidamento e copertura reversibile",
        en: "Architectural restoration, structural consolidation & reversible roof"
      },
      course: {
        it: "Laboratorio di Restauro Architettonico · Prof. M. Petrini Elce, R. Liberotti",
        en: "Architectural Restoration Studio · Prof. M. Petrini Elce, R. Liberotti"
      },
      team: "N. Carotenuto, F. Garcia-Coca Piera, A. Massarelli, A. Rosini",
      software: "AutoCAD, Agisoft Metashape, Revit, Photoshop, Illustrator",
      cover: "img/p02/after.jpg",
      pdf: "pdf/p02.pdf",
      pdfHint: "PDF 'Chiesa di San Donato' · pag. 53 o 55",
      summary: {
        it: "Intervento di conservazione e rifunzionalizzazione sui ruderi della chiesa romanica di San Donato (XI sec., probabilmente impostata su una tanella etrusca) lungo il Cammino di Annibale. Dopo il rilievo diretto e fotogrammetrico e la mappatura dei degradi, il progetto consolida il campanile a vela con un'anima in acciaio HEB 140, integra un nuovo sperone in laterizio e reinterpreta il volume perduto con una copertura leggera in legno lamellare e acciaio Corten A.",
        en: "Conservation and adaptive reuse of the 11th-century Romanesque ruins of San Donato (likely built over an Etruscan tomb) along Hannibal's Trail. Following direct and photogrammetric survey and decay mapping, the project stabilizes the bell-gable with an internal HEB 140 steel core, adds a brick buttress, and restores spatial legibility through a reversible glulam and weathered Corten-A roof."
      },
      keywords: {
        it: ["Compatibilità", "Reversibilità", "Consolidamento", "Corten A", "Cammino di Annibale"],
        en: ["Compatibility", "Reversibility", "Consolidation", "Corten A", "Heritage Trail"]
      },
      compare: {
        before: "img/p02/before.jpg",
        after: "img/p02/after.jpg",
        beforeHint: "PDF 'Chiesa di San Donato' · pag. 52 (Stato di fatto)",
        afterHint: "PDF 'Chiesa di San Donato' · pag. 53 (Stato di progetto)"
      },
      gallery: [
        { src: "img/p02/eidotipo.jpg", wide: false, caption: { it: "Eidotipo di rilievo diretto con trilaterazioni in pianta", en: "Hand-drawn direct survey eidotype with triangulation" }, hint: "pag. 16" },
        { src: "img/p02/degrado.jpg", wide: false, caption: { it: "Analisi del degrado materico — Prospetto Nord-Ovest", en: "Material decay analysis — North-West elevation" }, hint: "pag. 33" },
        { src: "img/p02/campanile.jpg", wide: false, caption: { it: "Schema di consolidamento strutturale del campanile a vela", en: "Structural consolidation scheme of the bell-gable" }, hint: "pag. 49" },
        { src: "img/p02/prospetti.jpg", wide: false, caption: { it: "Prospetti di progetto con nuova copertura in Corten e legno", en: "Proposed elevations with new glulam and Corten roof" }, hint: "pag. 55" },
        { src: "img/p02/dettaglio.jpg", wide: true, caption: { it: "Dettaglio costruttivo 1:20 — piastra di nodo semicircolare e portali lignei", en: "1:20 construction detail — semicircular steel node and timber portals" }, hint: "pag. 58" }
      ]
    },

    {
      id: "cartiera-sordini",
      num: "03",
      featured: true,
      category: "tech",
      color: "#4A6B82",
      title: { it: "Cartiera Sordini · Lotto 2", en: "Sordini Paper Mill · Lot 2" },
      location: "Pale di Foligno (PG)",
      year: "2023–2024",
      typology: {
        it: "Riqualificazione industriale — Centro benessere e ostello in X-Lam",
        en: "Industrial heritage reuse — Wellness spa & CLT hostel"
      },
      course: {
        it: "Laboratorio di Architettura Tecnica 2 · Prof. G. Mochi, M. De Simone",
        en: "Building Technology Studio 2 · Prof. G. Mochi, M. De Simone"
      },
      team: "N. Carotenuto, F. Garcia-Coca Piera, L. Giancotti, A. Massarelli, L. M. Petrini, A. Rosini",
      software: "AutoCAD, Revit, Photoshop, Illustrator",
      cover: "img/p03/cover.jpg",
      pdf: "pdf/p03.pdf",
      pdfHint: "PDF 'Cartiera Sordini' · pag. 1",
      summary: {
        it: "Recupero del Lotto 2 della storica Cartiera Abramo Sordini affacciata sulla gola del fiume Menotre. L'ex magazzino con soletta Hennebique e le tre vasche del depuratore vengono convertiti in centro benessere (percorso Kneipp, vasche termali e bagno turco ipogeo), mentre un nuovo solaio sopraelevato su profili HEB 320 ospita sei unità ricettive in X-Lam immerse nel verde.",
        en: "Adaptive reuse of Lot 2 at the historic Sordini Paper Mill overlooking the Menotre gorge. The former warehouse (featuring an early Hennebique reinforced-concrete slab) and three purification tanks become a wellness spa, while an elevated HEB 320 steel deck supports six cross-laminated timber (CLT) hostel units above."
      },
      keywords: {
        it: ["Archeologia Industriale", "X-Lam", "Soletta Hennebique", "Dettaglio 1:10"],
        en: ["Industrial Heritage", "CLT / X-Lam", "Hennebique Slab", "1:10 Detailing"]
      },
      gallery: [
        { src: "img/p03/cover.jpg", wide: true, caption: { it: "Prospetto Sud integrato — sovrapposizione delle nuove unità in X-Lam", en: "South elevation — new CLT hostel volumes over historic masonry" }, hint: "pag. 1" },
        { src: "img/p03/sketch.jpg", wide: false, caption: { it: "Sezione schematica a mano sul rapporto tra edificio e fiume Menotre", en: "Hand-drawn cross-section showing Menotre river gorge" }, hint: "pag. 5" },
        { src: "img/p03/plan.jpg", wide: false, caption: { it: "Pianta primo interrato — recupero delle vasche a percorso termale", en: "Basement plan — conversion of industrial tanks into thermal spa" }, hint: "pag. 19" },
        { src: "img/p03/section-dd.jpg", wide: true, caption: { it: "Sezione longitudinale D-D' — distribuzione su tre livelli", en: "Longitudinal section D-D' across all three functional levels" }, hint: "pag. 26" },
        { src: "img/p03/detail-8.jpg", wide: false, caption: { it: "Dettaglio costruttivo 1:10 — passerella e attacco HEA 140 su pietra", en: "1:10 construction detail — walkway and HEA 140 stone anchor" }, hint: "pag. 34" },
        { src: "img/p03/detail-10.jpg", wide: false, caption: { it: "Dettaglio costruttivo 1:10 — scala esterna in acciaio sulla roccia", en: "1:10 construction detail — exterior steel staircase anchored to rock" }, hint: "pag. 36" }
      ]
    },

    {
      id: "il-sogno-di-francesco",
      num: "04",
      featured: true,
      category: "design",
      color: "#3F3E3A",
      title: { it: "Il Sogno di Francesco · Nuvole", en: "Francis' Dream · Clouds" },
      location: "Umbria — Tema Francescano",
      year: "2025–2026",
      typology: {
        it: "Architettura visionaria e spazio contemplativo",
        en: "Visionary architecture & contemplative space"
      },
      course: {
        it: "Architettura e Composizione 4 · Prof. P. Belardi, G. Ramaccini",
        en: "Architectural Design & Composition 4 · Prof. P. Belardi, G. Ramaccini"
      },
      team: "N. Carotenuto, A. Massarelli",
      software: "Disegno a mano (China su carta), Rhinoceros, Photoshop",
      cover: "img/p04/cover.jpg",
      pdf: "pdf/p04.pdf",
      pdfHint: "PDF 'Il Sogno di Francesco - Nuvole' · pag. 14 o 18",
      summary: {
        it: "Un'architettura costruita come una nuvola abitabile, ispirata alle poesie di Wisława Szymborska e ai cieli di Constable. Il progetto si articola in quattro momenti percettivi — Sguardo, Soglia, Spaesamento e Sintesi — attraverso un sistema di piani orizzontali ondulati e un filtro di lamelle che dissolve il confine tra terra e cielo, rappresentato interamente a china su carta materica.",
        en: "An architecture conceived as an inhabitable cloud, inspired by Wisława Szymborska's poetry and Constable's cloud studies. Structured around four perceptual thresholds—Gaze, Threshold, Disorientation, and Synthesis—undulating floor plates and slatted screens dissolve the boundary between earth and sky, expressed through ink drawings on textured paper."
      },
      keywords: {
        it: ["Sguardo", "Soglia", "Spaesamento", "Sintesi", "Disegno a china"],
        en: ["Gaze", "Threshold", "Disorientation", "Synthesis", "Ink Drawing"]
      },
      gallery: [
        { src: "img/p04/concept.jpg", wide: false, caption: { it: "Schizzi di concept: Sguardo, Soglia, Spaesamento, Sintesi", en: "Concept sketches: Gaze, Threshold, Disorientation, Synthesis" }, hint: "pag. 2" },
        { src: "img/p04/cover.jpg", wide: false, caption: { it: "Vista prospettica del filtro di accesso e della nuvola stratificata", en: "Perspective of the slatted threshold and layered cloud volume" }, hint: "pag. 14" },
        { src: "img/p04/interior.jpg", wide: false, caption: { it: "Spazio interno — piani fluidi sospesi su esili pilastri", en: "Interior space — fluid plates suspended on slender columns" }, hint: "pag. 15" },
        { src: "img/p04/top.jpg", wide: false, caption: { it: "Sommità panoramica tra le nuvole", en: "Summit terrace emerging into the clouds" }, hint: "pag. 18" },
        { src: "img/p04/details.jpg", wide: true, caption: { it: "Studi a mano dei nodi in vetro strutturale e dettagli costruttivi", en: "Hand-drawn studies of structural glass joints and details" }, hint: "pag. 11" }
      ]
    },

    {
      id: "bivacco-2169",
      num: "05",
      featured: false,
      category: "tech",
      color: "#8E4B42",
      title: { it: "Bivacco 2169", en: "Bivouac 2169" },
      location: "Monte Bove Sud, Frontignano (MC)",
      year: "2022–2023",
      typology: {
        it: "Riuso strutturale d'alta quota — Rifugio alpino",
        en: "High-altitude structural reuse — Alpine shelter"
      },
      course: {
        it: "Laboratorio di Architettura Tecnica 1 · Prof. M. De Simone, G. Mochi",
        en: "Building Technology Studio 1 · Prof. M. De Simone, G. Mochi"
      },
      team: "N. Carotenuto, A. Massarelli, S. Minutoli, A. Rosini, B. Sfrappa",
      software: "AutoCAD, Revit, Photoshop, Illustrator",
      cover: "img/p05/cover.jpg",
      pdf: "pdf/p05.pdf",
      pdfHint: "PDF 'Bivacco 2169' · pag. 1 o 17",
      summary: {
        it: "A 2.150 metri sul Monte Bove Sud, il progetto dà nuova vita ai due grandi setti in cemento armato della stazione di monte dell'ex funivia Leitner (1974–1994). Due moduli tubolari a sezione trapezoidale in acciaio (IPE 360 e tubolari 120x120) si incastrano a croce nei setti esistenti rimanendo sospesi nel vuoto, rivestiti esternamente in pannelli fibrocemento OKO e internamente in compensato marino okoumé.",
        en: "At 2,150 m on Monte Bove Sud, the project repurposes the reinforced-concrete shear walls of the abandoned 1974 Leitner cable-car upper station. Two trapezoidal steel-frame modules (IPE 360 and 120x120 hollow sections) interlock in a cruciform plan anchored to the existing walls, clad in glass-fiber reinforced concrete panels and marine okoumé plywood."
      },
      keywords: {
        it: ["Alta Quota", "Acciaio", "Riuso Archeologia", "Nodi 1:8"],
        en: ["High Altitude", "Steel Structure", "Adaptive Reuse", "1:8 Joints"]
      },
      gallery: [
        { src: "img/p05/cover.jpg", wide: true, caption: { it: "Rendering volumetrico del bivacco sospeso tra i setti esistenti", en: "Volumetric render of the shelter suspended between existing walls" }, hint: "pag. 17" },
        { src: "img/p05/sketch.jpg", wide: false, caption: { it: "Schizzo a mano del concept strutturale a incastro", en: "Hand-drawn concept sketch of the interlocking volume" }, hint: "pag. 4" },
        { src: "img/p05/plan.jpg", wide: false, caption: { it: "Pianta esecutiva scala 1:50 e stratigrafia di involucro", en: "1:50 executive floor plan and envelope stratigraphy" }, hint: "pag. 9" },
        { src: "img/p05/assembly.jpg", wide: false, caption: { it: "Schema assonometrico di montaggio della struttura metallica", en: "Axonometric assembly sequence of the steel frame" }, hint: "pag. 16" },
        { src: "img/p05/joint.jpg", wide: false, caption: { it: "Particolari esecutivi scala 1:8 — ancoraggio IPE 360 ai setti", en: "1:8 structural details — IPE 360 anchoring to concrete walls" }, hint: "pag. 15" }
      ]
    },

    {
      id: "ricucire-per-riappropriarsi",
      num: "06",
      featured: false,
      category: "urban",
      color: "#5F7A6A",
      title: { it: "Ricucire per Riappropriarsi", en: "Stitching Back the City" },
      location: "Spoleto (PG)",
      year: "2024–2025",
      typology: {
        it: "Masterplan urbano, infrastrutture verdi e mobilità dolce",
        en: "Urban masterplan, green infrastructure & soft mobility"
      },
      course: {
        it: "Laboratorio di Progettazione Urbanistica · Prof. A. Bruni, P. Toseroni",
        en: "Urban Planning Studio · Prof. A. Bruni, P. Toseroni"
      },
      team: "N. Carotenuto, F. Garcia Coca Piera, A. Rosini, L. M. Petrini, A. Massarelli",
      software: "QGIS, AutoCAD, Illustrator, Photoshop",
      cover: "img/p06/cover.jpg",
      pdf: "pdf/p06.pdf",
      pdfHint: "PDF 'Ricucire per riappropriarsi' · pag. 45",
      summary: {
        it: "Strategia di rigenerazione urbana per Spoleto nata da un'indagine partecipata con i residenti e dall'analisi GIS/SWOT dei sistemi insediativo, infrastrutturale e ambientale. Il Torrente Tessino diventa la nuova spina dorsale ecologica e ciclopedonale che ricuce la città storica ai quartieri recenti e alle ciclovie regionali attraverso cinque schemi d'assetto.",
        en: "Urban regeneration strategy for Spoleto developed from participatory resident surveys and multi-layer GIS/SWOT analysis. The Tessino stream is reimagined as an ecological and cycle-pedestrian backbone stitching the historic hill town to recent expansions and regional bikeways across five local masterplan schemes."
      },
      keywords: {
        it: ["Città 15 Minuti", "Torrente Tessino", "QGIS", "Depavimentazione"],
        en: ["15-Minute City", "Tessino Stream", "QGIS", "Depaving"]
      },
      compare: {
        before: "img/p06/before.jpg",
        after: "img/p06/after.jpg",
        beforeHint: "PDF 'Ricucire per riappropriarsi' · pag. 65 (Sezione Tessino attuale)",
        afterHint: "PDF 'Ricucire per riappropriarsi' · pag. 66 (Sezione Tessino progetto)"
      },
      gallery: [
        { src: "img/p06/cover.jpg", wide: true, caption: { it: "Masterplan generale lungo l'asse del Torrente Tessino", en: "Overall urban masterplan along the Tessino stream axis" }, hint: "pag. 45" },
        { src: "img/p06/marconi-after.jpg", wide: false, caption: { it: "Sezione tipo Via Marconi — Zona 30 alberata e suoli drenanti", en: "Via Marconi typical section — tree-lined Zone 30 & permeable paving" }, hint: "pag. 63" },
        { src: "img/p06/sa2.jpg", wide: false, caption: { it: "Schema d'Assetto S.A.2 — Ostello cicloturistico sul Tessino", en: "Urban Scheme S.A.2 — Bike-hostel & riparian park" }, hint: "pag. 64" },
        { src: "img/p06/sa4.jpg", wide: false, caption: { it: "Schema d'Assetto S.A.4 — Nuovo polo polifunzionale e sottopasso", en: "Urban Scheme S.A.4 — Multifunctional hub & railway underpass" }, hint: "pag. 68" }
      ]
    },

    {
      id: "hands-mark",
      num: "07",
      featured: false,
      category: "design",
      color: "#6B5B3E",
      title: { it: "Hands-Mark", en: "Hands-Mark" },
      location: "Perugia — Centro Storico",
      year: "2022–2023",
      typology: {
        it: "Spazio sacro di raccoglimento e landmark urbano",
        en: "Sacred contemplative pavilion & urban landmark"
      },
      course: {
        it: "Architettura e Composizione 1 · Prof. P. Belardi, M. Valdinoci",
        en: "Architectural Design & Composition 1 · Prof. P. Belardi, M. Valdinoci"
      },
      team: "N. Carotenuto, A. Rosini, A. Massarelli",
      software: "AutoCAD, Rhinoceros, D5 / Twinmotion, Photoshop",
      cover: "img/p07/cover.jpg",
      pdf: "pdf/p07.pdf",
      pdfHint: "PDF 'Hands-Mark' · pag. 74 o 76",
      summary: {
        it: "Un piccolo padiglione contemplativo inserito lungo il pendio verde adiacente al complesso universitario di Perugia. Ispirato al gesto delle mani raccolte in preghiera, due volumi triangolari in calcestruzzo faccia vista si protendono dal declivio mentre un'alta vela forata in acciaio Corten filtra la luce naturale, definendo uno spazio raccolto tra terra e cielo.",
        en: "A small contemplative pavilion set along the sloped green area beside Perugia's historic university complex. Inspired by hands cupped in prayer, two triangular exposed-concrete volumes cantilever from the hillside while a tall perforated Corten-steel screen filters daylight into an intimate space of reflection."
      },
      keywords: {
        it: ["Raccoglimento", "Segno", "Ascensione", "Corten Forato"],
        en: ["Contemplation", "Landmark", "Ascension", "Perforated Corten"]
      },
      gallery: [
        { src: "img/p07/cover.jpg", wide: false, caption: { it: "Vista esterna della vela forata in acciaio Corten", en: "Exterior view of the perforated Corten-steel screen" }, hint: "pag. 74" },
        { src: "img/p07/interior.jpg", wide: false, caption: { it: "Luce filtrata all'interno dello spazio di raccoglimento", en: "Filtered daylight inside the contemplative chamber" }, hint: "pag. 76" },
        { src: "img/p07/sketches.jpg", wide: false, caption: { it: "Schizzi di studio a pennarello e acquerello", en: "Marker and watercolor architectural concept sketches" }, hint: "pag. 42" },
        { src: "img/p07/section.jpg", wide: false, caption: { it: "Sezione ambientale A-A' nel pendio storico", en: "Site section A-A' through the historic slope" }, hint: "pag. 58" }
      ]
    },

    {
      id: "rilievo-cimitero-perugia",
      num: "08",
      featured: false,
      category: "restoration",
      color: "#A65D47",
      title: { it: "Edicola Fiorini-Pacioselli & Cappella Pagnotta", en: "Fiorini-Pacioselli & Pagnotta Chapels" },
      location: "Cimitero Monumentale di Perugia",
      year: "2024–2025",
      typology: {
        it: "Rilievo fotogrammetrico, ricerca archivistica e analisi proporzionale",
        en: "Photogrammetric survey, archival research & proportional analysis"
      },
      course: {
        it: "Rilievo dell'Architettura · Prof.ssa V. Menchetelli",
        en: "Architectural Survey · Prof. V. Menchetelli"
      },
      team: "N. Carotenuto, A. Massarelli, A. Rosini",
      software: "Agisoft Metashape, AutoCAD, Photoshop, Illustrator",
      cover: "img/p08/cover.jpg",
      pdf: "pdf/p08.pdf",
      pdfHint: "PDF 'Rilievo dell'Architettura' · pag. 14 o 15",
      summary: {
        it: "Campagna integrata di rilievo e ricerca storica su due monumenti funerari dei primi del '900 progettati dagli scultori perugini Romano e Venusto Mignini (1908) e Giuseppe Frenguelli con Bruto Mosci (1915). L'elaborazione fotogrammetrica su Agisoft Metashape ha prodotto nuvole di punti e ortomosaici ad alta precisione per la restituzione CAD geometrica, materica, cromatica e lo studio delle proporzioni auree.",
        en: "Integrated survey and archival investigation of two early-20th-century funerary monuments by Perugian sculptors Romano & Venusto Mignini (1908) and Giuseppe Frenguelli & Bruto Mosci (1915). Photogrammetric processing in Agisoft Metashape generated point clouds and high-res orthomosaics supporting geometric, material, chromatic CAD plates and golden-ratio studies."
      },
      keywords: {
        it: ["Fotogrammetria", "Metashape", "Ortomosaico", "Archivio Storico", "Proporzioni"],
        en: ["Photogrammetry", "Metashape", "Orthomosaic", "Archival Research", "Proportions"]
      },
      gallery: [
        { src: "img/p08/cover.jpg", wide: false, caption: { it: "Rilievo cromatico del prospetto — Edicola Fiorini-Pacioselli", en: "Chromatic elevation survey — Fiorini-Pacioselli Edicola" }, hint: "pag. 14" },
        { src: "img/p08/ortho.jpg", wide: false, caption: { it: "Ortomosaico ad alta risoluzione da rilievo fotogrammetrico", en: "High-resolution photogrammetric orthomosaic" }, hint: "pag. 15" },
        { src: "img/p08/prop.jpg", wide: false, caption: { it: "Analisi proporzionale tra bozzetto storico e opera realizzata", en: "Proportional comparison: original sketch vs. built facade" }, hint: "pag. 43" },
        { src: "img/p08/details.jpg", wide: false, caption: { it: "Dettagli del portale in ferro battuto, rosone e decorazioni", en: "Wrought-iron portal, rose window and ornament details" }, hint: "pag. 44" }
      ]
    },

    {
      id: "haesley-nine-bridges",
      num: "09",
      featured: false,
      category: "tech",
      color: "#5E493A",
      title: { it: "Haesley Nine Bridges · Studio Parametrico", en: "Haesley Nine Bridges · Parametric Study" },
      location: "Yeoju, Corea del Sud (Caso Studio)",
      year: "2022–2023",
      typology: {
        it: "Modellazione algoritmica e analisi della struttura lignea di Shigeru Ban",
        en: "Algorithmic modeling & analysis of Shigeru Ban's timber gridshell"
      },
      course: {
        it: "Tecniche della Rappresentazione · Prof. F. Bianconi, M. Filippucci",
        en: "Representation Techniques · Prof. F. Bianconi, M. Filippucci"
      },
      team: "N. Carotenuto, A. Massarelli, A. Rosini",
      software: "Rhinoceros, Grasshopper, Twinmotion / D5, Photoshop",
      cover: "img/p09/cover.jpg",
      pdf: "pdf/p09.pdf",
      pdfHint: "PDF 'Shigeru Ban' · pag. 10",
      summary: {
        it: "Decodifica geometrica e ricostruzione parametrica della celebre copertura intrecciata della Haesley Nine Bridges Club House di Shigeru Ban. Partendo dallo studio dell'intreccio tradizionale coreano in bambù, l'intera maglia esagonale a colonne arborescenti è stata generata tramite definizione algoritmica in Grasshopper e testata nel contesto reale tramite fotomontaggi e render.",
        en: "Geometric decoding and parametric reconstruction of Shigeru Ban's timber gridshell at Haesley Nine Bridges Club House. Starting from traditional Korean woven bamboo patterns, the entire hexagonal tree-column canopy was coded as an algorithmic Grasshopper definition and verified through architectural renders."
      },
      keywords: {
        it: ["Design Parametrico", "Grasshopper", "Gridshell Lignea", "Shigeru Ban"],
        en: ["Parametric Design", "Grasshopper", "Timber Gridshell", "Shigeru Ban"]
      },
      gallery: [
        { src: "img/p09/cover.jpg", wide: true, caption: { it: "Render interno della maglia lignea intrecciata", en: "Interior render of the woven timber gridshell" }, hint: "pag. 10" },
        { src: "img/p09/gh-1.jpg", wide: false, caption: { it: "Definizione Grasshopper e generazione delle colonne arborescenti", en: "Grasshopper definition and tree-column generation" }, hint: "pag. 4" },
        { src: "img/p09/gh-2.jpg", wide: false, caption: { it: "Superficie continua a doppia curvatura su griglia parametrica", en: "Double-curved roof surface over parametric grid" }, hint: "pag. 5" },
        { src: "img/p09/shadows.jpg", wide: false, caption: { it: "Studio delle ombre proiettate dalla struttura reticolare", en: "Daylight and shadow projection study" }, hint: "pag. 9" }
      ]
    },

    {
      id: "arte-del-disegno-a-mano",
      num: "10",
      featured: false,
      category: "drawing",
      color: "#4F5356",
      title: { it: "L'Arte del Disegno a Mano", en: "The Craft of Hand Drawing" },
      location: "Università degli Studi di Perugia",
      year: "2021–2022",
      typology: {
        it: "Raccolta di tavole di geometria descrittiva e disegno architettonico",
        en: "Collection of descriptive geometry & architectural drawing plates"
      },
      course: {
        it: "Disegno dell'Architettura · Prof. F. Bianconi, M. Filippucci",
        en: "Architectural Drawing · Prof. F. Bianconi, M. Filippucci"
      },
      team: "N. Carotenuto",
      software: "Grafite e china su carta da disegno",
      cover: "img/p10/cover.jpg",
      pdf: "pdf/p10.pdf",
      pdfHint: "PDF 'L'arte del disegno a mano' · pag. 2 o 3",
      summary: {
        it: "Una selezione curata di tavole eseguite interamente a mano libera e con strumenti tradizionali. Un'indagine sul rapporto tra geometria rigorosa e percezione spaziale: prospettive accidentali e a quadro inclinato, assonometrie, costruzione di archi e volte storiche (a botte, a padiglione, a vela e a crociera), ordini classici e modanature.",
        en: "A curated selection of plates executed entirely by hand using graphite and ink. An exploration of the bond between rigorous geometry and spatial perception: multi-point and tilted-plane perspectives, axonometrics, historical vaults (barrel, cloister, sail, and groin), classical orders, and moldings."
      },
      keywords: {
        it: ["Disegno a Mano", "Prospettiva", "Volte Storiche", "Geometria Descrittiva"],
        en: ["Hand Drawing", "Perspective", "Historical Vaults", "Descriptive Geometry"]
      },
      gallery: [
        { src: "img/p10/cover.jpg", wide: false, caption: { it: "Prospettiva a quadro inclinato (Reliance Building)", en: "Tilted-plane three-point perspective" }, hint: "pag. 2" },
        { src: "img/p10/persp-2.jpg", wide: false, caption: { it: "Prospettiva accidentale a quadro verticale", en: "Two-point vertical-plane perspective" }, hint: "pag. 3" },
        { src: "img/p10/vault-1.jpg", wide: false, caption: { it: "Costruzione geometrica della volta a vela", en: "Geometric construction of a sail vault" }, hint: "pag. 28" },
        { src: "img/p10/vault-2.jpg", wide: false, caption: { it: "Costruzione geometrica della volta a crociera", en: "Geometric construction of a groin vault" }, hint: "pag. 29" },
        { src: "img/p10/moldings.jpg", wide: false, caption: { it: "Ordine architettonico e costruzione delle modanature classiche", en: "Classical architectural order and molding profiles" }, hint: "pag. 13" },
        { src: "img/p10/arches.jpg", wide: false, caption: { it: "Tracciamento geometrico di archi storici e rampanti", en: "Geometric construction of historical & rampant arches" }, hint: "pag. 11" }
      ]
    }
  ]
};
