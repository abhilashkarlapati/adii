/* ==========================================================================
   ATELIER AURELIA — Interactive Client Application
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const studioClock = document.getElementById("studioClock");

  /* 1. Classic / Modern Theme Switcher with Persistence */
  const savedTheme = localStorage.getItem("aurelia-theme") || "classic";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeLabel.textContent = theme === "classic" ? "Modern Dark" : "Classic Ivory";
    localStorage.setItem("aurelia-theme", theme);
  }

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "classic" ? "modern" : "classic";
    applyTheme(next);
  });

  /* 2. Live Studio Clock */
  function updateClock() {
    const now = new Date();
    const formatted = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    studioClock.textContent = formatted;
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* 3. Scroll Progress & Sticky Header Polish */
  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    header.classList.toggle("scrolled", scrollTop > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 4. Mobile Navigation */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  mobileMenuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* 5. Scroll Reveal & Count-Up Metrics */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const countEls = document.querySelectorAll("[data-count]");
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 1100;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  countEls.forEach((el) => countObserver.observe(el));

  /* 6. Portfolio Filtering */
  const filterBtns = document.querySelectorAll(".filter-pill");
  const workCards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      workCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* 7. Project Dossier Modal */
  const projectData = {
    "villa-solis": {
      meta: "ARCHITECTURE · LUGANO, SWITZERLAND · 2026",
      title: "Villa Solis Pavilion",
      img: "assets/hero-pavilion.jpg",
      desc: "Perched above Lake Lugano, Villa Solis reinterprets the classical Mediterranean loggia through ultra-slender structural glazing and monolithic Tivoli travertine piers. A tranquil black-slate reflecting basin pulls shifting alpine skies deep into the living gallery.",
      specs: [
        { label: "FLOOR AREA", val: "640 m²" },
        { label: "PRIMARY STONE", val: "Honed Roman Travertine" },
        { label: "DAYLIGHT RATIO", val: "82% Passive Solar" },
        { label: "STATUS", val: "Completed · Published AD100" },
      ],
    },
    "casa-brera": {
      meta: "INTERIORS · MILAN, ITALY · 2025",
      title: "Casa Brera Gallery",
      img: "assets/gallery-interior.jpg",
      desc: "Within a historic 1890s Milanese palazzo, we preserved the lofty classical proportions while introducing hand-troweled mineral lime walls, tall fluted European oak paneling, and bespoke monolithic stone furniture crafted in Verona.",
      specs: [
        { label: "FLOOR AREA", val: "310 m²" },
        { label: "WALL FINISH", val: "Mineral Venetian Plaster" },
        { label: "TIMBER", val: "Quarter-Sawn Fluted Oak" },
        { label: "STATUS", val: "Private Collection Residence" },
      ],
    },
    "monolith-edition": {
      meta: "OBJECTS · ZURICH ATELIER · EDITION OF 25",
      title: "Monolith Hardware & Stone",
      img: "assets/materials-study.jpg",
      desc: "Born from custom details designed for our private commissions, the Monolith Edition pairs sand-cast unlacquered bronze hardware with fluted Carrara marble pedestals and hand-rubbed smoked oak architectural accessories.",
      specs: [
        { label: "EDITION", val: "Numbered Run of 25" },
        { label: "METALWORK", val: "Sand-Cast Aged Brass" },
        { label: "FABRICATION", val: "Zurich & Carrara" },
        { label: "AVAILABILITY", val: "By Atelier Inquiry" },
      ],
    },
  };

  const projectModal = document.getElementById("projectModal");
  const modalImg = document.getElementById("modalImg");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalSpecs = document.getElementById("modalSpecs");

  function openProjectModal(key) {
    const data = projectData[key];
    if (!data) return;
    modalImg.src = data.img;
    modalImg.alt = data.title;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalSpecs.innerHTML = data.specs
      .map(
        (s) => `
      <div class="modal-spec-item">
        <span class="mono spec-label">${s.label}</span>
        <span class="spec-val">${s.val}</span>
      </div>`
      )
      .join("");
    projectModal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    projectModal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  workCards.forEach((card) => {
    const handler = () => openProjectModal(card.dataset.project);
    card.addEventListener("click", handler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handler();
      }
    });
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeProjectModal);
  document.getElementById("modalCloseSecondary").addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  /* 8. Interactive Materiality Studio */
  const palettes = {
    travertine: {
      code: "PALETTE 01 · ITALIAN QUARRY",
      title: "Roman Travertine & Aged Bronze",
      temp: "2700K WARM LIGHT",
      notes:
        "Honed open-pore travertine slabs absorb glare while patinated bronze reveals crisp architectural shadow lines. Ideal for sun-drenched galleries, colonnades, and quiet foyers.",
      finish: "Honed Matte & Hand-Waxed",
      acoustic: "Balanced Resonance (NRC 0.42)",
      patina: "50+ Years Living Finish",
      swatches: [
        { name: "Alabaster Lime", hex: "#F2ECE1" },
        { name: "Tivoli Travertine", hex: "#D8C9B2" },
        { name: "Warm Umber", hex: "#8B7761" },
        { name: "Aged Bronze", hex: "#4A3A2C" },
      ],
    },
    oak: {
      code: "PALETTE 02 · ALPINE JOINERY",
      title: "Smoked Oak & Raw Belgian Linen",
      temp: "3000K SOFT DIFFUSED",
      notes:
        "Quarter-sawn smoked oak paneling introduces rhythmic vertical warmth, softened by heavyweight unbleached linen drapery and acoustic wool textiles.",
      finish: "Wire-Brushed Natural Oil",
      acoustic: "Hushed Library Calm (NRC 0.68)",
      patina: "Deepens Gently in Daylight",
      swatches: [
        { name: "Raw Linen", hex: "#EAE3D5" },
        { name: "Oatmeal Bouclé", hex: "#CFC2AC" },
        { name: "Smoked Oak", hex: "#6B533E" },
        { name: "Charcoal Ash", hex: "#282420" },
      ],
    },
    carrara: {
      code: "PALETTE 03 · MODERN MONOLITH",
      title: "Carrara Marble & Obsidian Steel",
      temp: "3500K GALLERY CRISP",
      notes:
        "Sculptural white Carrara marble paired with blackened hot-rolled steel creates gallery-grade architectural contrast—crisp, contemporary, and unmistakably classical.",
      finish: "Satin Honed & Waxed Steel",
      acoustic: "Architectural Clarity (NRC 0.35)",
      patina: "Timeless Mineral Permanence",
      swatches: [
        { name: "Bianco Carrara", hex: "#EEF0F1" },
        { name: "Silver Vein", hex: "#B9BFC4" },
        { name: "Basalt Grey", hex: "#54585D" },
        { name: "Obsidian Steel", hex: "#161719" },
      ],
    },
    plaster: {
      code: "PALETTE 04 · VENETIAN ATELIER",
      title: "Venetian Plaster & Unlacquered Brass",
      temp: "2600K GOLDEN HOUR",
      notes:
        "Multiple hand-troweled coats of slaked lime and marble dust give walls a gentle cloud-like depth that glows softly against satin-brushed solid brass fixtures.",
      finish: "Hand-Burnished Lime Coat",
      acoustic: "Warm Intimate Tone (NRC 0.50)",
      patina: "Velvety Glow Over Decades",
      swatches: [
        { name: "Warm Chalk", hex: "#F4EDE3" },
        { name: "Sandstone Lime", hex: "#D9C7B2" },
        { name: "Burnished Brass", hex: "#B89056" },
        { name: "Espresso Walnut", hex: "#3B2F27" },
      ],
    },
  };

  const swatchStrip = document.getElementById("swatchStrip");
  const matOptions = document.querySelectorAll(".mat-option");

  function renderPalette(key) {
    const p = palettes[key];
    if (!p) return;
    document.getElementById("matCode").textContent = p.code;
    document.getElementById("matTitle").textContent = p.title;
    document.getElementById("matTemp").textContent = p.temp;
    document.getElementById("matNotes").textContent = p.notes;
    document.getElementById("matFinish").textContent = p.finish;
    document.getElementById("matAcoustic").textContent = p.acoustic;
    document.getElementById("matPatina").textContent = p.patina;

    swatchStrip.innerHTML = p.swatches
      .map(
        (s) => `
      <div class="swatch-chip">
        <div class="swatch-color" style="background-color: ${s.hex};"></div>
        <div class="swatch-meta">
          <span class="swatch-name">${s.name}</span>
          <span class="mono swatch-hex">${s.hex}</span>
        </div>
      </div>`
      )
      .join("");
  }

  matOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      matOptions.forEach((o) => o.classList.remove("active"));
      opt.classList.add("active");
      renderPalette(opt.dataset.palette);
    });
  });
  renderPalette("travertine");

  /* 9. Press Quote Switcher */
  const pressItems = [
    {
      quote:
        "“Atelier Aurelia achieves the rarest balancing act in contemporary architecture: rooms that feel freshly invented today, yet utterly eternal a century from now.”",
      author: "ARCHITECTURAL DIGEST · ANNUAL AD100 MONOGRAPH",
    },
    {
      quote:
        "“Few studios handle daylight and natural stone with such poetic discipline. Every threshold feels measured by hand and lit like a Vermeer painting.”",
      author: "WALLPAPER* · ARCHITECTS DIRECTORY FEATURE",
    },
    {
      quote:
        "“Quiet luxury before the phrase existed—Zurich precision tempered with Milanese warmth and an extraordinary respect for craft.”",
      author: "MONOCLE · DESIGN & ARCHITECTURE REVIEW",
    },
  ];

  const pressQuote = document.getElementById("pressQuote");
  const pressAuthor = document.getElementById("pressAuthor");
  const pressTabs = document.querySelectorAll(".press-tab");

  pressTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.press);
      pressTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      pressQuote.style.opacity = "0";
      setTimeout(() => {
        pressQuote.textContent = pressItems[idx].quote;
        pressAuthor.textContent = pressItems[idx].author;
        pressQuote.style.opacity = "1";
      }, 180);
    });
  });

  /* 10. Private Consultation Drawer */
  const consultDrawer = document.getElementById("consultDrawer");
  const consultForm = document.getElementById("consultForm");
  const consultSuccess = document.getElementById("consultSuccess");

  function openDrawer() {
    closeProjectModal();
    mobileNav.setAttribute("hidden", "");
    consultDrawer.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    consultDrawer.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  ["openDrawerBtn", "heroConsultBtn", "ctaConsultBtn", "mobileInquireBtn", "modalInquireBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openDrawer);
  });

  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  consultDrawer.addEventListener("click", (e) => {
    if (e.target === consultDrawer) closeDrawer();
  });

  consultForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(consultForm);
    const name = (formData.get("name") || "Guest").toString().trim();
    const discipline = (formData.get("discipline") || "Private Residence").toString();
    const refNum = "AA-" + Math.floor(1000 + Math.random() * 9000);

    document.getElementById("successRef").textContent = `DOSSIER REF · ${refNum}`;
    document.getElementById("successName").textContent = name;
    document.getElementById("successDiscipline").textContent = discipline.toLowerCase();

    consultForm.setAttribute("hidden", "");
    consultSuccess.removeAttribute("hidden");
  });

  document.getElementById("resetConsultBtn").addEventListener("click", () => {
    consultForm.reset();
    consultSuccess.setAttribute("hidden", "");
    consultForm.removeAttribute("hidden");
  });

  /* Back to Top & Escape Key */
  document.getElementById("backToTopBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeDrawer();
    }
  });
})();
