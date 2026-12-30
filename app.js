/* ==========================================================================
   AURELIA ATELIER — Interactive Application Logic
   ========================================================================== */

const WORKS = [
  {
    id: "villa-solis",
    title: "Villa Solis Courtyard",
    category: "architecture",
    categoryLabel: "Architecture",
    year: "2026",
    location: "Lake Como, Italy",
    edition: "Private Commission",
    image: "assets/hero-architecture.jpg",
    subtitle: "Classical travertine colonnade paired with an ultra-slim bronze and glass reflecting pavilion.",
    dimensions: "480 m² · 4.2m Ceiling Height",
    materials: "Roman Travertine, Dark Architectural Bronze, Low-Iron Glass",
    story: "Conceived as a serene dialogue between classical Lombardy stone arcades and contemporary transparency, Villa Solis frames the lake horizon across a silent mirror basin."
  },
  {
    id: "lumen-04",
    title: "Lumen No. 04 Lamp",
    category: "lighting",
    categoryLabel: "Lighting",
    year: "2025",
    location: "Milan Atelier",
    edition: "Edition of 25",
    image: "assets/collection-lamp.jpg",
    subtitle: "Hand-turned brushed antique brass armature crowning a fluted Spanish alabaster diffuser.",
    dimensions: "H 46 cm × Ø 28 cm · 2700K Dim-to-Warm",
    materials: "Unlacquered Brass, Fluted Alabaster, Silk Braided Cord",
    story: "Each alabaster shade is carved from a single translucent block, casting a soft candlelight gradient that reveals the mineral veining when illuminated."
  },
  {
    id: "valen-lounge",
    title: "Valen Lounge Chair",
    category: "furniture",
    categoryLabel: "Furniture",
    year: "2026",
    location: "Zürich Workshop",
    edition: "Made to Order",
    svgType: "chair",
    subtitle: "Sculpted smoked European walnut cradle upholstered in natural raw cream bouclé.",
    dimensions: "W 78 cm × D 82 cm × H 74 cm",
    materials: "Smoked Walnut, Natural Wool Bouclé, Concealed Brass Dowels",
    story: "Inspired by mid-century Italian club chairs yet pared to pure geometric tension, the Valen Lounge supports relaxed conversation with architectural poise."
  },
  {
    id: "bibliotheque-noir",
    title: "Bibliothèque Noir Study",
    category: "architecture",
    categoryLabel: "Architecture",
    year: "2025",
    location: "Zürich, Switzerland",
    edition: "Private Residence",
    image: "assets/collection-pavilion.jpg",
    subtitle: "Fluted stone pilasters framing floor-to-ceiling smoked oak millwork and a monolithic desk.",
    dimensions: "92 m² · Acoustic Plaster Vault",
    materials: "Smoked Oak, Fluted Limestone, Honed Nero Marquina Marble",
    story: "Designed as an analog sanctuary for a private art collector, recessed warm linear lighting traces the classical stone ribs without a single visible fixture."
  },
  {
    id: "monolith-09",
    title: "Monolith No. 09 Console",
    category: "furniture",
    categoryLabel: "Furniture",
    year: "2024",
    location: "Milan Atelier",
    edition: "Edition of 12",
    svgType: "blueprint",
    subtitle: "Cantilevered honed travertine slab balanced over twin fluted bronze architectural plinths.",
    dimensions: "L 210 cm × D 48 cm × H 82 cm",
    materials: "Solid Tivoli Travertine, Cast Patinated Bronze",
    story: "Engineered with an internal steel tension core, Monolith No. 09 achieves a classical stone silhouette that appears almost weightless in an entrance gallery."
  },
  {
    id: "chronos-pendulum",
    title: "Chronos Wall Dial",
    category: "objects",
    categoryLabel: "Horology",
    year: "2026",
    location: "Zürich Atelier",
    edition: "Numbered Edition of 18",
    svgType: "clock",
    subtitle: "Minimalist Roman-chapter architectural timepiece milled from obsidian basalt and brushed brass.",
    dimensions: "Ø 38 cm × D 4.5 cm · Silent Sweep Movement",
    materials: "Honed Basalt Stone, Brushed Solid Brass Hands",
    story: "A living architectural instrument. Our live preview renders the actual current hour, minute, and second with quiet geometric precision."
  }
];

const MATERIALS = {
  travertine: {
    code: "SPECIMEN · TRV-01",
    origin: "TIVOLI, ITALY",
    category: "SEDIMENTARY LIMESTONE",
    name: "Roman Travertine",
    swatchClass: "swatch-travertine",
    desc: "Cut vein-first from historic Tivoli beds and left unfilled to celebrate natural mineral pores. Warm ivory strata diffuse harsh daylight into a soft museum glow.",
    finish: "Velvet Honed, Open Pore",
    aging: "Mellows to warm parchment over 10+ yrs",
    pairing: "Brushed Antique Brass & Cream Bouclé"
  },
  walnut: {
    code: "SPECIMEN · WLN-04",
    origin: "BAVARIA, GERMANY",
    category: "KILN-SMOKED HARDWOOD",
    name: "Smoked European Walnut",
    swatchClass: "swatch-walnut",
    desc: "Slow-seasoned timber steeped in natural tannins for deep espresso undertones without synthetic stain, finished with seven hand-rubbed coats of botanical wax.",
    finish: "Hand-Oiled Matte Satin",
    aging: "Develops a rich amber luster along touch points",
    pairing: "Roman Travertine & Fluted Alabaster"
  },
  brass: {
    code: "SPECIMEN · BRS-07",
    origin: "BRESCIA, ITALY",
    category: "ARCHITECTURAL ALLOY",
    name: "Unlacquered Antique Brass",
    swatchClass: "swatch-brass",
    desc: "Sand-cast and finely brushed by hand in our northern Italian foundry. Intentionally left unsealed so the metal records light and human presence organically.",
    finish: "Linear Satin Brush, Living Surface",
    aging: "Deepens to burnished bronze patina",
    pairing: "Obsidian Basalt & Smoked Walnut"
  },
  basalt: {
    code: "SPECIMEN · BSL-09",
    origin: "MOUNT ETNA, SICILY",
    category: "VOLCANIC IGNEOUS STONE",
    name: "Obsidian Basalt",
    swatchClass: "swatch-basalt",
    desc: "Dense volcanic stone chosen for monolithic hearths, architectural thresholds, and horology dials. Its matte charcoal surface absorbs glare for dramatic contrast.",
    finish: "Thermal Flamed & Micro-Brushed",
    aging: "Virtually immutable architectural permanence",
    pairing: "Antique Brass & Warm Plaster"
  }
};

const ARTICLES = {
  "geometry-of-light": {
    date: "DECEMBER 2026 · ARCHITECTURE ESSAY",
    title: "The Quiet Geometry of Mediterranean Daylight",
    body: [
      "Long before artificial illumination, classical builders treated sunlight as a structural material. A deeply recessed limestone arch did more than carry weight—it measured the passing afternoon across a courtyard floor.",
      "In our contemporary pavilions, we apply the same solar choreography using ultra-slim thermally broken bronze mullions. By calibrating soffit overhangs to the exact summer and winter solstice angles, interiors remain cool in August and luminous in December.",
      "True modernism is never sterile when paired with honest shadow. When sharp light grazes unfilled travertine, every pore becomes quiet architectural music."
    ]
  },
  "venice-pavilion": {
    date: "OCTOBER 2026 · EXHIBITION MONOGRAPH",
    title: "Inside Our Travertine Sound Pavilion at the Biennale",
    body: [
      "For this autumn's installation in Venice, Aurelia assembled twelve dry-stacked monolithic travertine slabs without mortar, relying solely on precision-milled bronze pins and gravitational balance.",
      "Visitors step from the bustling lagoon promenade into an acoustically hushed rotunda where water reflections dance softly overhead. The pavilion demonstrates that ancient dry-stone tectonics can feel radically contemporary.",
      "Following the exhibition close, all twelve blocks will be disassembled and permanently reinstalled as the garden loggia of a public conservatory in Verona."
    ]
  },
  "horology-craft": {
    date: "AUGUST 2026 · CRAFT MONOGRAPH",
    title: "Why We Still Hand-Finish Invisible Brass Mechanisms",
    body: [
      "Open the rear housing of our Chronos Wall Dial and you will find chamfered brass brackets and engraved serial plates that no owner will see once mounted on plaster.",
      "We insist on finishing hidden surfaces for a simple reason: craft is an attitude, not a veneer. When a machinist knows every interior bevel matters, that care radiates outward into the proportions of the entire object.",
      "Objects built with this standard are rarely discarded—they become generational anchors inside the homes they inhabit."
    ]
  }
};

// State
const STORAGE_KEY_THEME = "aurelia_theme";
const STORAGE_KEY_DOSSIER = "aurelia_dossier";

let savedIds = loadSavedIds();
let activeFilter = "all";
let selectedScope = "Architecture";

function loadSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DOSSIER);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistSavedIds() {
  try {
    localStorage.setItem(STORAGE_KEY_DOSSIER, JSON.stringify(savedIds));
  } catch {
    // Ignore storage quota issues
  }
}

// ==========================================================================
// Theme Switcher
// ==========================================================================
function initTheme() {
  const root = document.documentElement;
  let stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY_THEME);
  } catch {
    stored = null;
  }
  if (stored === "dark" || stored === "light") {
    root.setAttribute("data-theme", stored);
  }

  const toggle = document.getElementById("themeToggle");
  toggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, next);
    } catch {
      // ignore
    }
    showToast(next === "dark" ? "Switched to Obsidian Dark theme" : "Switched to Alabaster Light theme");
  });
}

// ==========================================================================
// Live Clocks (Header Milan Clock, Studio Clocks, & Live SVG Horology Dial)
// ==========================================================================
function formatTimeForZone(timeZone, withSeconds = false) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: withSeconds ? "2-digit" : undefined,
      hour12: false
    }).format(new Date());
  } catch {
    const now = new Date();
    return now.toTimeString().slice(0, withSeconds ? 8 : 5);
  }
}

function isStudioOpen(timeZone) {
  try {
    const hourStr = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      hour12: false
    }).format(new Date());
    const hour = Number(hourStr);
    return hour >= 9 && hour < 19;
  } catch {
    return true;
  }
}

function updateLiveClocks() {
  const navClock = document.getElementById("navClock");
  if (navClock) {
    navClock.textContent = formatTimeForZone("Europe/Rome", false);
  }

  document.querySelectorAll(".studio-time[data-tz]").forEach((el) => {
    const tz = el.getAttribute("data-tz");
    el.textContent = formatTimeForZone(tz, true);
  });

  document.querySelectorAll(".studio-status[data-tz-status]").forEach((el) => {
    const tz = el.getAttribute("data-tz-status");
    const open = isStudioOpen(tz);
    el.textContent = open ? "Open" : "By Appt.";
  });

  // Update live analog hands on Chronos SVG dials (card + modal if open)
  const now = new Date();
  const sec = now.getSeconds();
  const min = now.getMinutes() + sec / 60;
  const hr = (now.getHours() % 12) + min / 60;

  document.querySelectorAll(".chronos-hour").forEach((el) => {
    el.setAttribute("transform", `rotate(${hr * 30} 100 100)`);
  });
  document.querySelectorAll(".chronos-minute").forEach((el) => {
    el.setAttribute("transform", `rotate(${min * 6} 100 100)`);
  });
  document.querySelectorAll(".chronos-second").forEach((el) => {
    el.setAttribute("transform", `rotate(${sec * 6} 100 100)`);
  });
}

// ==========================================================================
// Bespoke Architectural SVGs (Blueprint & Live Horology Dial)
// ==========================================================================
function renderWorkArtwork(work) {
  if (work.image) {
    return `<img src="${work.image}" alt="${work.title}" loading="lazy" />`;
  }

  if (work.svgType === "chair") {
    return `
      <div class="work-svg-stage" aria-label="Architectural profile study of Valen Lounge Chair">
        <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="chairGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-opacity="0.07" stroke-width="0.8"/>
            </pattern>
          </defs>
          <rect x="8" y="8" width="304" height="204" rx="4" fill="url(#chairGrid)" stroke="currentColor" stroke-opacity="0.16"/>
          <!-- Golden ratio guide arc -->
          <circle cx="160" cy="112" r="68" stroke="var(--accent)" stroke-opacity="0.28" stroke-dasharray="3 3" stroke-width="0.9"/>
          <!-- Sculpted Lounge Chair Side Profile -->
          <path d="M98 62 C110 62 118 76 122 106 L196 112 C214 114 222 124 222 134 C222 142 214 146 202 146 L112 146 C100 146 92 136 90 120 L84 74 C83 66 89 62 98 62 Z" fill="var(--bg-elevated)" stroke="currentColor" stroke-width="1.4"/>
          <!-- Cushion inner contour -->
          <path d="M124 112 L198 118 C208 119 213 125 213 132 C213 137 208 139 199 139 L120 139" stroke="var(--accent)" stroke-width="1.1"/>
          <!-- Smoked Walnut Cradle Frame & Legs -->
          <path d="M88 128 L108 176 M114 146 L98 176 M206 146 L218 176 M192 146 L198 176" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <path d="M78 104 L138 148 L216 148" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Floor & Dimension -->
          <line x1="36" y1="176" x2="284" y2="176" stroke="currentColor" stroke-width="1.1"/>
          <text x="160" y="34" text-anchor="middle" fill="var(--accent)" font-size="8.5" letter-spacing="2">PROFILE STUDY · 780 × 820 MM</text>
          <text x="160" y="198" text-anchor="middle" fill="var(--text-soft)" font-size="8" letter-spacing="2.2">VALEN LOUNGE · SMOKED WALNUT</text>
        </svg>
      </div>
    `;
  }

  if (work.svgType === "blueprint") {
    return `
      <div class="work-svg-stage" aria-label="Architectural elevation drawing of Monolith Console">
        <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-opacity="0.08" stroke-width="0.8"/>
            </pattern>
          </defs>
          <rect x="8" y="8" width="304" height="204" rx="4" fill="url(#bpGrid)" stroke="currentColor" stroke-opacity="0.16"/>
          <!-- Dimension lines -->
          <line x1="42" y1="36" x2="278" y2="36" stroke="var(--accent)" stroke-width="0.9" stroke-dasharray="3 3"/>
          <line x1="42" y1="31" x2="42" y2="41" stroke="var(--accent)" stroke-width="0.9"/>
          <line x1="278" y1="31" x2="278" y2="41" stroke="var(--accent)" stroke-width="0.9"/>
          <text x="160" y="30" text-anchor="middle" fill="var(--accent)" font-size="8.5" letter-spacing="2">2100 MM</text>
          <!-- Travertine slab -->
          <rect x="42" y="58" width="236" height="24" rx="1.5" fill="var(--bg-elevated)" stroke="currentColor" stroke-width="1.3"/>
          <line x1="42" y1="68" x2="278" y2="68" stroke="currentColor" stroke-opacity="0.22" stroke-width="0.8"/>
          <!-- Twin fluted plinths -->
          <rect x="76" y="82" width="44" height="96" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.2"/>
          <line x1="87" y1="82" x2="87" y2="178" stroke="currentColor" stroke-opacity="0.32"/>
          <line x1="98" y1="82" x2="98" y2="178" stroke="currentColor" stroke-opacity="0.32"/>
          <line x1="109" y1="82" x2="109" y2="178" stroke="currentColor" stroke-opacity="0.32"/>

          <rect x="200" y="82" width="44" height="96" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.2"/>
          <line x1="211" y1="82" x2="211" y2="178" stroke="currentColor" stroke-opacity="0.32"/>
          <line x1="222" y1="82" x2="222" y2="178" stroke="currentColor" stroke-opacity="0.32"/>
          <line x1="233" y1="82" x2="233" y2="178" stroke="currentColor" stroke-opacity="0.32"/>
          <!-- Floor line -->
          <line x1="28" y1="178" x2="292" y2="178" stroke="currentColor" stroke-width="1.2"/>
          <text x="160" y="198" text-anchor="middle" fill="var(--text-soft)" font-size="8" letter-spacing="2.2">ELEVATION · MONOLITH NO. 09</text>
        </svg>
      </div>
    `;
  }

  return `
    <div class="work-svg-stage" aria-label="Live Chronos Architectural Wall Clock">
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="88" fill="#181715" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="100" cy="100" r="78" stroke="rgba(243,239,230,0.18)" stroke-width="0.9"/>
        <!-- Roman Numerals -->
        <text x="100" y="39" text-anchor="middle" fill="#e3be86" font-family="Cormorant Garamond, Georgia, serif" font-size="14" letter-spacing="1">XII</text>
        <text x="163" y="105" text-anchor="middle" fill="#e3be86" font-family="Cormorant Garamond, Georgia, serif" font-size="14">III</text>
        <text x="100" y="170" text-anchor="middle" fill="#e3be86" font-family="Cormorant Garamond, Georgia, serif" font-size="14">VI</text>
        <text x="37" y="105" text-anchor="middle" fill="#e3be86" font-family="Cormorant Garamond, Georgia, serif" font-size="14">IX</text>
        <!-- Subtle hour ticks -->
        <g stroke="rgba(243,239,230,0.35)" stroke-width="1.2">
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(30 100 100)"/>
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(60 100 100)"/>
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(120 100 100)"/>
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(150 100 100)"/>
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(210 100 100)"/>
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(240 100 100)"/>
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(300 100 100)"/>
          <line x1="100" y1="24" x2="100" y2="29" transform="rotate(330 100 100)"/>
        </g>
        <text x="100" y="75" text-anchor="middle" fill="rgba(243,239,230,0.45)" font-size="6.5" letter-spacing="2.4">AURELIA</text>
        <!-- Live Hands -->
        <line class="chronos-hour" x1="100" y1="104" x2="100" y2="60" stroke="#f3efe6" stroke-width="3" stroke-linecap="round"/>
        <line class="chronos-minute" x1="100" y1="106" x2="100" y2="44" stroke="#f3efe6" stroke-width="2" stroke-linecap="round"/>
        <line class="chronos-second" x1="100" y1="112" x2="100" y2="38" stroke="#cfa66b" stroke-width="1" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="3.6" fill="#cfa66b"/>
      </svg>
    </div>
  `;
}

// ==========================================================================
// Collection Rendering & Filtering
// ==========================================================================
function renderWorks() {
  const grid = document.getElementById("worksGrid");
  if (!grid) return;

  const filtered = activeFilter === "all"
    ? WORKS
    : WORKS.filter((w) => w.category === activeFilter);

  grid.innerHTML = filtered.map((work) => {
    const isSaved = savedIds.includes(work.id);
    return `
      <article class="work-card">
        <div class="work-media">
          ${renderWorkArtwork(work)}
          <button
            class="work-save-btn ${isSaved ? "is-saved" : ""}"
            type="button"
            data-save="${work.id}"
            aria-label="${isSaved ? "Remove from dossier" : "Save to dossier"}"
            title="${isSaved ? "Saved in Dossier" : "Save to Dossier"}"
          >
            <svg viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
        <div class="work-body">
          <div class="work-meta-row">
            <span>${work.categoryLabel}</span>
            <span>${work.year}</span>
          </div>
          <h3 class="work-title">${work.title}</h3>
          <p class="work-subtitle">${work.subtitle}</p>
          <div class="work-footer">
            <span class="work-edition">${work.edition}</span>
            <button class="work-inspect-link" type="button" data-inspect="${work.id}">
              Inspect ↗
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  updateLiveClocks();
}

function initFilters() {
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderWorks();
    });
  });
}

// ==========================================================================
// Saved Dossier State & Drawer
// ==========================================================================
function toggleSaveWork(id) {
  const work = WORKS.find((w) => w.id === id);
  if (!work) return;

  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
    showToast(`Removed "${work.title}" from Dossier`);
  } else {
    savedIds = [...savedIds, id];
    showToast(`Saved "${work.title}" to Dossier`);
  }
  persistSavedIds();
  syncDossierUI();
  renderWorks();
}

function syncDossierUI() {
  const countEl = document.getElementById("selectionCount");
  if (countEl) countEl.textContent = String(savedIds.length);

  const note = document.getElementById("formDossierNote");
  const noteText = document.getElementById("formDossierText");
  if (note && noteText) {
    if (savedIds.length > 0) {
      note.hidden = false;
      const names = savedIds
        .map((id) => WORKS.find((w) => w.id === id)?.title)
        .filter(Boolean)
        .join(", ");
      noteText.textContent = `${savedIds.length} saved work${savedIds.length > 1 ? "s" : ""} attached: ${names}`;
    } else {
      note.hidden = true;
    }
  }

  const drawerBody = document.getElementById("drawerBody");
  if (!drawerBody) return;

  if (savedIds.length === 0) {
    drawerBody.innerHTML = `
      <div class="drawer-empty">
        <p>Your personal dossier is currently empty.</p>
        <p>Bookmark any architectural study, furniture piece, or lighting object to include it with your consultation inquiry.</p>
      </div>
    `;
    return;
  }

  drawerBody.innerHTML = savedIds.map((id) => {
    const work = WORKS.find((w) => w.id === id);
    if (!work) return "";
    return `
      <div class="dossier-item">
        <div>
          <strong>${work.title}</strong>
          <span>${work.categoryLabel} · ${work.year} · ${work.edition}</span>
        </div>
        <button class="dossier-remove" type="button" data-remove-dossier="${work.id}">Remove</button>
      </div>
    `;
  }).join("");
}

function openDrawer() {
  const backdrop = document.getElementById("drawerBackdrop");
  if (!backdrop) return;
  syncDossierUI();
  backdrop.hidden = false;
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  const backdrop = document.getElementById("drawerBackdrop");
  if (!backdrop) return;
  backdrop.hidden = true;
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ==========================================================================
// Specimen Inspector & Essay Modal
// ==========================================================================
function openWorkModal(id) {
  const work = WORKS.find((w) => w.id === id);
  const backdrop = document.getElementById("modalBackdrop");
  const content = document.getElementById("modalContent");
  if (!work || !backdrop || !content) return;

  const isSaved = savedIds.includes(work.id);

  content.innerHTML = `
    <div class="modal-work-grid">
      <div class="modal-media">
        ${renderWorkArtwork(work)}
      </div>
      <div class="modal-info">
        <span class="section-index">${work.categoryLabel.toUpperCase()} · ${work.year}</span>
        <h3 id="modalTitle">${work.title}</h3>
        <p style="color: var(--text-muted); margin: 0 0 1rem; font-size: 0.94rem;">${work.story}</p>
        <dl class="modal-specs">
          <div><dt>Location / Origin</dt><dd>${work.location}</dd></div>
          <div><dt>Dimensions</dt><dd>${work.dimensions}</dd></div>
          <div><dt>Materials</dt><dd>${work.materials}</dd></div>
          <div><dt>Availability</dt><dd>${work.edition}</dd></div>
        </dl>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" type="button" id="modalSaveBtn" data-id="${work.id}">
            ${isSaved ? "Saved in Dossier ✓" : "Add to Dossier"}
          </button>
          <button class="btn btn-ghost btn-sm" type="button" id="modalInquireBtn" data-id="${work.id}">
            Request Specification
          </button>
        </div>
      </div>
    </div>
  `;

  backdrop.hidden = false;
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  updateLiveClocks();

  document.getElementById("modalSaveBtn")?.addEventListener("click", (e) => {
    const wid = e.currentTarget.getAttribute("data-id");
    toggleSaveWork(wid);
    e.currentTarget.textContent = savedIds.includes(wid) ? "Saved in Dossier ✓" : "Add to Dossier";
  });

  document.getElementById("modalInquireBtn")?.addEventListener("click", (e) => {
    const wid = e.currentTarget.getAttribute("data-id");
    if (!savedIds.includes(wid)) {
      savedIds = [...savedIds, wid];
      persistSavedIds();
      syncDossierUI();
      renderWorks();
    }
    closeModal();
    document.getElementById("inquire")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Attached "${work.title}" to your inquiry form`);
  });
}

function openArticleModal(articleId) {
  const article = ARTICLES[articleId];
  const backdrop = document.getElementById("modalBackdrop");
  const content = document.getElementById("modalContent");
  if (!article || !backdrop || !content) return;

  content.innerHTML = `
    <article class="modal-article">
      <span class="section-index">${article.date}</span>
      <h3 id="modalTitle">${article.title}</h3>
      ${article.body.map((p) => `<p>${p}</p>`).join("")}
    </article>
  `;

  backdrop.hidden = false;
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const backdrop = document.getElementById("modalBackdrop");
  if (!backdrop) return;
  backdrop.hidden = true;
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ==========================================================================
// Material Library Switcher
// ==========================================================================
function initMaterials() {
  const tabs = document.querySelectorAll(".material-tab");
  const plate = document.getElementById("materialPlate");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-material");
      const mat = MATERIALS[key];
      if (!mat) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (plate) {
        plate.className = `material-plate ${mat.swatchClass}`;
      }
      document.getElementById("matCode").textContent = mat.code;
      document.getElementById("matOrigin").textContent = mat.origin;
      document.getElementById("matCategory").textContent = mat.category;
      document.getElementById("matName").textContent = mat.name;
      document.getElementById("matDesc").textContent = mat.desc;
      document.getElementById("matFinish").textContent = mat.finish;
      document.getElementById("matAging").textContent = mat.aging;
      document.getElementById("matPairing").textContent = mat.pairing;
    });
  });
}

// ==========================================================================
// Consultation Form
// ==========================================================================
function initForm() {
  document.querySelectorAll(".scope-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedScope = pill.getAttribute("data-scope") || "Architecture";
      document.querySelectorAll(".scope-pill").forEach((p) => {
        p.classList.toggle("is-selected", p === pill);
      });
    });
  });

  const form = document.getElementById("inquireForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const studio = document.getElementById("clientStudio").value;
    const message = document.getElementById("clientMessage").value.trim();

    if (!name || !email || !email.includes("@") || !message) {
      showToast("Please complete your name, valid email, and project notes.");
      return;
    }

    showToast(`Thank you, ${name}. Your ${selectedScope} inquiry has been routed to ${studio}.`);
    form.reset();
  });
}

// ==========================================================================
// Toast Utility
// ==========================================================================
function showToast(message) {
  const stack = document.getElementById("toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(6px)";
    el.style.transition = "opacity 0.25s, transform 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

// ==========================================================================
// Scroll Reveal & Header Shadow
// ==========================================================================
function initScrollEffects() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  }, { passive: true });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
}

// ==========================================================================
// Global Event Delegation & Bootstrap
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initFilters();
  initMaterials();
  initForm();
  initScrollEffects();
  renderWorks();
  syncDossierUI();
  updateLiveClocks();
  setInterval(updateLiveClocks, 1000);

  // Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  mobileBtn?.addEventListener("click", () => {
    const nextHidden = !mobileNav.hidden;
    mobileNav.hidden = nextHidden;
    mobileBtn.setAttribute("aria-expanded", String(!nextHidden));
  });
  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Delegated clicks for Inspect & Save buttons
  document.addEventListener("click", (e) => {
    const inspectBtn = e.target.closest("[data-inspect]");
    if (inspectBtn) {
      openWorkModal(inspectBtn.getAttribute("data-inspect"));
      return;
    }

    const saveBtn = e.target.closest("[data-save]");
    if (saveBtn) {
      toggleSaveWork(saveBtn.getAttribute("data-save"));
      return;
    }

    const removeBtn = e.target.closest("[data-remove-dossier]");
    if (removeBtn) {
      toggleSaveWork(removeBtn.getAttribute("data-remove-dossier"));
      return;
    }

    const articleRow = e.target.closest("[data-article]");
    if (articleRow) {
      openArticleModal(articleRow.getAttribute("data-article"));
    }
  });

  // Keyboard support for journal rows
  document.querySelectorAll("[data-article]").forEach((row) => {
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openArticleModal(row.getAttribute("data-article"));
      }
    });
  });

  // Modal & Drawer Controls
  document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
  document.getElementById("modalBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });

  document.getElementById("openSelectionBtn")?.addEventListener("click", openDrawer);
  document.getElementById("drawerCloseBtn")?.addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "drawerBackdrop") closeDrawer();
  });

  document.getElementById("clearDossierBtn")?.addEventListener("click", () => {
    savedIds = [];
    persistSavedIds();
    syncDossierUI();
    renderWorks();
    showToast("Cleared all saved works from Dossier");
  });

  document.getElementById("inquireDossierBtn")?.addEventListener("click", () => {
    closeDrawer();
    document.getElementById("inquire")?.scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeDrawer();
    }
  });
});
