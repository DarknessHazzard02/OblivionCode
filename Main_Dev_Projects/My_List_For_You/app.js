// My List for You — Powered by Haz Database (Hazzard Dark Dev)
const DB_ID = "1TJKDmE4-wOOZg6iteGfNxm44IBIewPz1fG2WnefqGCY";

const CATEGORIES = [
  {
    key: "Personajes Videojuegos",
    emoji: "🎮",
    es: { title: "Videojuegos", fullTitle: "Personajes de Videojuegos", desc: "Kingdom Hearts, Zelda, Sonic, Hollow Knight, Brawl Stars y más" },
    en: { title: "Video Games", fullTitle: "Video Game Characters", desc: "Kingdom Hearts, Zelda, Sonic, Hollow Knight, Brawl Stars & more" },
  },
  {
    key: "Anime",
    emoji: "⚔️",
    es: { title: "Anime", fullTitle: "Anime y Manga", desc: "Personajes favoritos con títulos en Inglés, Español y Japonés" },
    en: { title: "Anime", fullTitle: "Anime & Manga", desc: "Favorite characters with English, Spanish & Japanese titles" },
  },
  {
    key: "Series",
    emoji: "📺",
    es: { title: "Series", fullTitle: "Series", desc: "Marvel, DC (Live-Action y Animadas), Sci-Fi, Sitcoms y Misterio" },
    en: { title: "TV Series", fullTitle: "TV Series", desc: "Marvel, DC (Live-Action & Animated), Sci-Fi, Sitcoms & Mystery" },
  },
  {
    key: "Películas",
    emoji: "🎬",
    es: { title: "Películas", fullTitle: "Películas", desc: "Sagas, Disney/Pixar, DC Animado y películas individuales" },
    en: { title: "Movies", fullTitle: "Movies", desc: "Sagas, Classic Disney/Pixar, DC Animated & standalone films" },
  },
  {
    key: "Caricaturas",
    emoji: "🎨",
    es: { title: "Caricaturas", fullTitle: "Caricaturas", desc: "Series animadas clásicas y modernas con personajes favoritos" },
    en: { title: "Cartoons", fullTitle: "Cartoons", desc: "Classic & modern animated series with favorite characters" },
  },
  {
    key: "Libros y Lectura",
    emoji: "📚",
    es: { title: "Libros", fullTitle: "Libros y Lectura", desc: "Sagas de fantasía, terror cósmico, sci-fi, cómics y manga" },
    en: { title: "Books", fullTitle: "Books & Reading", desc: "Fantasy sagas, cosmic horror, sci-fi, comics & manga" },
  },
  {
    key: "Comidas y Antojos",
    emoji: "🍔",
    es: { title: "Comidas", fullTitle: "Comidas y Antojos", desc: "Tacos, carne asada, hamburguesas, sushi regio, pizza y cine" },
    en: { title: "Food", fullTitle: "Food & Cravings", desc: "Tacos, carne asada, charcoal burgers, Monterrey sushi, pizza & snacks" },
  },
  {
    key: "Dulces y Postres",
    emoji: "🍬",
    es: { title: "Dulces", fullTitle: "Dulces y Postres", desc: "Skwinkles, Pulparindo, chocolates, pasteles y nieves" },
    en: { title: "Sweets", fullTitle: "Sweets & Desserts", desc: "Skwinkles, Pulparindo, chocolates, cakes & ice cream" },
  },
  {
    key: "Bebidas",
    emoji: "⚡",
    es: { title: "Bebidas", fullTitle: "Bebidas", desc: "Monster Energy, refrescos, aguas frescas, frappés y cócteles" },
    en: { title: "Drinks", fullTitle: "Drinks", desc: "Monster Energy, sodas, aguas frescas, frappés & cocktails" },
  },
  {
    key: "Música y Bandas",
    emoji: "🎸",
    es: { title: "Música", fullTitle: "Música y Bandas", desc: "Metalcore (S-Tier), Post-Hardcore, Rock, Pop Punk y J-Rock" },
    en: { title: "Music", fullTitle: "Music & Bands", desc: "Metalcore (S-Tier), Post-Hardcore, Rock, Pop Punk & J-Rock" },
  },
];

const UI_TEXT = {
  es: {
    homeTab: "🏠 Inicio",
    yexiTab: "❤️ Para Yexi",
    yexiNavLabel: "Para Yexi",
    syncBtn: "Sync DB",
    heroBadge: "HAZ DATABASE · EN VIVO",
    heroTitle: 'Lista de Favoritos de <span class="accent">Haz</span>',
    heroDesc:
      "Un índice interactivo con videojuegos, anime, series, películas, caricaturas, libros, comidas, dulces, bebidas y música — conectado en vivo a <strong>Haz Database</strong> para <strong>Yexi</strong>.",
    statCategories: "Categorías",
    statLoaded: "Registros cargados",
    backToHome: "← Volver al Índice",
    exportCsv: "Exportar CSV",
    searchPlaceholder: "Buscar por nombre, franquicia, idioma o notas...",
    allPill: "Todos",
    openArrow: "Abrir →",
    entriesWord: "registros",
    loading: (name) => `Cargando "${name}" desde Haz Database...`,
    loadError: (msg) => `<strong>Error al conectar con Haz Database:</strong> ${msg}`,
    noResults: "Sin resultados para este filtro.",
    specialCardTitle: "Para Yexi",
    specialCardDesc: "Un pequeño secreto en 8 bits al final de toda esta lista…",
    spotifyKicker: "PLAYLIST OFICIAL EN SPOTIFY",
    spotifyTitle: "🎧 Hazzard — Playlist Personal",
    spotifyDesc: "Escucha mi playlist completa directamente aquí o ábrela en Spotify.",
    spotifyBtn: "Abrir en Spotify ↗",
    loveBadge: "★ S-TIER ABSOLUTO ★",
    loveHeadline: "Entre todos mis favoritos, el verdadero S-Tier siempre vas a ser tú, Yexi.",
    loveMain: "De toda esta lista… lo que más me gusta eres tú, mi amor.",
    loveSub: "“Out of everything on this list… the thing I like the most is you, my love.”",
    spawnHearts: "✨ Soltar corazones",
    footerLeft: "My List for You · Powered by Haz Database",
    footerRight: "Hecho con 🖤 por Haz",
  },
  en: {
    homeTab: "🏠 Home",
    yexiTab: "❤️ For Yexi",
    yexiNavLabel: "For Yexi",
    syncBtn: "Sync DB",
    heroBadge: "HAZ DATABASE · LIVE",
    heroTitle: 'Favorites List by <span class="accent">Haz</span>',
    heroDesc:
      "An interactive index of video games, anime, TV series, movies, cartoons, books, food, sweets, drinks, and music — powered live by <strong>Haz Database</strong> for <strong>Yexi</strong>.",
    statCategories: "Categories",
    statLoaded: "Loaded entries",
    backToHome: "← Back to Index",
    exportCsv: "Export CSV",
    searchPlaceholder: "Search by title, franchise, language, or notes...",
    allPill: "All",
    openArrow: "Open →",
    entriesWord: "entries",
    loading: (name) => `Loading "${name}" from Haz Database...`,
    loadError: (msg) => `<strong>Unable to connect to Haz Database:</strong> ${msg}`,
    noResults: "No entries match your filter.",
    specialCardTitle: "For Yexi",
    specialCardDesc: "A little 8-bit secret waiting at the end of this list…",
    spotifyKicker: "OFFICIAL SPOTIFY PLAYLIST",
    spotifyTitle: "🎧 Hazzard — Personal Playlist",
    spotifyDesc: "Listen to my full playlist right here or open it in Spotify.",
    spotifyBtn: "Open in Spotify ↗",
    loveBadge: "★ ABSOLUTE S-TIER ★",
    loveHeadline: "Out of all my favorites, the true S-Tier will always be you, Yexi.",
    loveMain: "Out of everything on this list… the thing I like the most is you, my love.",
    loveSub: "“De toda esta lista… lo que más me gusta eres tú, mi amor.”",
    spawnHearts: "✨ Release hearts",
    footerLeft: "My List for You · Powered by Haz Database",
    footerRight: "Made with 🖤 by Haz",
  },
};

const HEADER_TRANSLATIONS_EN = {
  "Personaje": "Character",
  "Videojuego Principal": "Main Game",
  "Franquicia": "Franchise",
  "Nivel de Favoritismo": "Tier",
  "Notas / Por qué me gusta": "Notes / Why I Like It",
  "Anime (Inglés)": "Anime (English)",
  "Anime (Español Latam)": "Anime (Spanish Latam)",
  "Anime (Japonés / Romaji)": "Anime (Japanese / Romaji)",
  "Nombre en Inglés": "English Title",
  "Nombre en Español (Latam)": "Spanish Title (Latam)",
  "Plataforma": "Platform",
  "Universo / Franquicia": "Universe / Franchise",
  "Género": "Genre",
  "Tipo": "Type",
  "Estudio / Universo": "Studio / Universe",
  "Contenido / Películas": "Movies / Content",
  "Personajes Favoritos": "Favorite Characters",
  "Canal / Plataforma": "Network / Platform",
  "Género / Obra": "Title / Genre",
  "Formato": "Format",
  "Autor / Creador": "Author / Creator",
  "Obra / Saga de Referencia": "Books / Reference",
  "Platillo / Antojo": "Dish / Craving",
  "Categoría": "Category",
  "Cómo me gusta / Variantes Favoritas": "How I Like It / Variants",
  "Dulce / Postre": "Sweet / Dessert",
  "Detalles / Sabores Favoritos": "Details / Favorite Flavors",
  "Bebida": "Drink",
  "Notas / Sabores Favoritos": "Notes / Favorite Flavors",
  "Banda / Género": "Band / Artist",
  "Subgénero Musical": "Subgenre",
  "Canciones / Álbumes y Detalles": "Key Songs / Albums & Notes",
};

const VISUAL_TABS = new Set([
  "Personajes Videojuegos",
  "Anime",
  "Series",
  "Películas",
  "Caricaturas",
  "Libros y Lectura",
  "Música y Bandas",
]);

const state = {
  lang: localStorage.getItem("haz_list_lang") || "es",
  cache: new Map(), // sheetName -> { headers: [], rows: [] }
  thumbs: {}, // "Tab::ItemName" -> imageUrl
  activeCategory: null,
  tierFilter: "ALL",
  searchQuery: "",
  sortCol: -1,
  sortAsc: true,
};

// --- DOM refs ---
const tabStrip = document.getElementById("tabStrip");
const indexGrid = document.getElementById("indexGrid");
const homeView = document.getElementById("homeView");
const tableView = document.getElementById("tableView");
const yexiView = document.getElementById("yexiView");
const categoryTitle = document.getElementById("categoryTitle");
const categoryDesc = document.getElementById("categoryDesc");
const rowCountBadge = document.getElementById("rowCountBadge");
const searchInput = document.getElementById("searchInput");
const tierFilters = document.getElementById("tierFilters");
const statusBanner = document.getElementById("statusBanner");
const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");
const spotifyCard = document.getElementById("spotifyCard");
const statLoaded = document.getElementById("statLoaded");
const statSTier = document.getElementById("statSTier");

// --- Haz Database Live Loader (GViz JSONP with explicit range=A2:G&headers=0) ---
let jsonpSeq = 0;
function fetchTable(sheetName) {
  return new Promise((resolve, reject) => {
    const cbName = `__hazDbCb_${Date.now()}_${++jsonpSeq}`;
    const script = document.createElement("script");
    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("Connection timeout."));
    }, 12000);

    function cleanup() {
      clearTimeout(timeout);
      delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[cbName] = (response) => {
      cleanup();
      if (!response || response.status === "error") {
        reject(new Error("Database returned an error. Please check read access."));
        return;
      }
      resolve(parseTable(response.table));
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("Could not reach Haz Database."));
    };

    // Explicitly start at Row 2 (skipping Row 1 merged banner) with headers=0
    // so GViz never misguesses or concatenates Row 1 into column labels!
    const url = `https://docs.google.com/spreadsheets/d/${DB_ID}/gviz/tq?sheet=${encodeURIComponent(sheetName)}&range=A2:G&headers=0&tqx=responseHandler:${cbName}`;
    script.src = url;
    document.head.appendChild(script);
  });
}

function parseTable(table) {
  const rawRows = (table.rows || []).map((r) =>
    (r.c || []).map((cell) => {
      if (!cell || cell.v === null || cell.v === undefined) return "";
      return String(cell.f !== undefined && cell.f !== null ? cell.f : cell.v).trim();
    })
  );

  if (!rawRows.length) return { headers: [], rows: [] };

  let headers = rawRows[0];
  let validCols = headers.length;
  while (validCols > 0 && !headers[validCols - 1]) validCols--;
  headers = headers.slice(0, validCols);

  // Drop Estado column if ever present
  const estadoIdx = headers.findIndex((h) => h.toLowerCase() === "estado");
  if (estadoIdx >= 0) {
    headers = headers.filter((_, idx) => idx !== estadoIdx);
  }

  const dataRows = rawRows
    .slice(1)
    .map((r) => {
      const sliced = r.slice(0, validCols);
      return estadoIdx >= 0 ? sliced.filter((_, idx) => idx !== estadoIdx) : sliced;
    })
    .filter((r) => r[0] && r[0].trim() !== "");

  return { headers, rows: dataRows };
}

async function getTableData(sheetName, forceRefresh = false) {
  if (!forceRefresh && state.cache.has(sheetName)) {
    return state.cache.get(sheetName);
  }
  const parsed = await fetchTable(sheetName);
  state.cache.set(sheetName, parsed);
  updateGlobalStats();
  return parsed;
}

function updateGlobalStats() {
  const t = UI_TEXT[state.lang];
  let total = 0;
  let sTier = 0;
  for (const [key, data] of state.cache.entries()) {
    total += data.rows.length;
    const tierCol = data.headers.findIndex((h) => h.toLowerCase().includes("nivel de favoritismo"));
    if (tierCol >= 0) {
      sTier += data.rows.filter((r) => r[tierCol] === "S-Tier").length;
    }
    const cardBadge = document.querySelector(`[data-count-for="${CSS.escape(key)}"]`);
    if (cardBadge) cardBadge.textContent = `${data.rows.length} ${t.entriesWord}`;
  }
  if (total > 0) {
    statLoaded.textContent = total.toLocaleString("es-MX");
    statSTier.textContent = sTier.toLocaleString("es-MX");
  }
}

// --- Language Rendering ---
function applyLanguage() {
  const t = UI_TEXT[state.lang];
  document.documentElement.lang = state.lang;

  document.getElementById("langEsBtn").classList.toggle("active", state.lang === "es");
  document.getElementById("langEnBtn").classList.toggle("active", state.lang === "en");
  document.getElementById("yexiNavLabel").textContent = t.yexiNavLabel;
  document.getElementById("syncBtnLabel").textContent = t.syncBtn;
  document.getElementById("heroBadge").textContent = t.heroBadge;
  document.getElementById("heroTitle").innerHTML = t.heroTitle;
  document.getElementById("heroDesc").innerHTML = t.heroDesc;
  document.getElementById("statCatLabel").textContent = t.statCategories;
  document.getElementById("statLoadedLabel").textContent = t.statLoaded;
  document.getElementById("backToHomeBtn").textContent = t.backToHome;
  document.getElementById("yexiBackBtn").textContent = t.backToHome;
  document.getElementById("exportCsvLabel").textContent = t.exportCsv;
  searchInput.placeholder = t.searchPlaceholder;
  document.getElementById("pillAll").textContent = t.allPill;

  document.getElementById("spotifyKicker").textContent = t.spotifyKicker;
  document.getElementById("spotifyTitle").textContent = t.spotifyTitle;
  document.getElementById("spotifyDesc").textContent = t.spotifyDesc;
  document.getElementById("spotifyOpenLink").textContent = t.spotifyBtn;

  document.getElementById("loveBadge").textContent = t.loveBadge;
  document.getElementById("loveHeadline").textContent = t.loveHeadline;
  document.getElementById("loveMain").textContent = t.loveMain;
  document.getElementById("loveSub").textContent = t.loveSub;
  document.getElementById("spawnHeartsBtn").textContent = t.spawnHearts;

  document.getElementById("footerLeft").textContent = t.footerLeft;
  document.getElementById("footerRight").textContent = t.footerRight;

  renderNavAndCards();
  updateGlobalStats();

  if (state.activeCategory && tableView.classList.contains("active")) {
    const cat = CATEGORIES.find((c) => c.key === state.activeCategory);
    if (cat) {
      categoryTitle.textContent = `${cat.emoji} ${cat[state.lang].fullTitle}`;
      categoryDesc.textContent = cat[state.lang].desc;
    }
    renderTable();
  }
}

function renderNavAndCards() {
  const t = UI_TEXT[state.lang];

  tabStrip.innerHTML = [
    `<button class="tab-btn" data-target="__HOME__">${t.homeTab}</button>`,
    ...CATEGORIES.map(
      (c) => `<button class="tab-btn" data-target="${c.key}">${c.emoji} ${c[state.lang].title}</button>`
    ),
    `<button class="tab-btn" data-target="__YEXI__">${t.yexiTab}</button>`,
  ].join("");

  indexGrid.innerHTML = [
    ...CATEGORIES.map(
      (c) => `
      <button class="index-card" data-open="${c.key}">
        <div class="index-card-top">
          <span class="card-emoji">${c.emoji}</span>
          <span class="card-count" data-count-for="${c.key}">${t.openArrow}</span>
        </div>
        <div class="card-title">${c[state.lang].fullTitle}</div>
        <div class="card-desc">${c[state.lang].desc}</div>
      </button>`
    ),
    `
    <button class="index-card special-card" data-open="__YEXI__">
      <div class="index-card-top">
        <span class="card-emoji">❤️🗝️</span>
        <span class="card-count">★ S-Tier</span>
      </div>
      <div class="card-title">${t.specialCardTitle}</div>
      <div class="card-desc">${t.specialCardDesc}</div>
    </button>`,
  ].join("");

  syncActiveTabHighlight();
}

function syncActiveTabHighlight() {
  const currentView = homeView.classList.contains("active")
    ? "homeView"
    : yexiView.classList.contains("active")
    ? "yexiView"
    : "tableView";

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const target = btn.dataset.target;
    const isMatch =
      (currentView === "homeView" && target === "__HOME__") ||
      (currentView === "yexiView" && target === "__YEXI__") ||
      (currentView === "tableView" && target === state.activeCategory);
    btn.classList.toggle("active", isMatch);
  });
}

// --- Navigation & Views ---
function showView(viewId) {
  [homeView, tableView, yexiView].forEach((v) => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
  syncActiveTabHighlight();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function openCategory(catKey, forceRefresh = false) {
  const cat = CATEGORIES.find((c) => c.key === catKey);
  if (!cat) return;

  const t = UI_TEXT[state.lang];
  state.activeCategory = catKey;
  state.tierFilter = "ALL";
  state.searchQuery = "";
  state.sortCol = -1;
  searchInput.value = "";
  resetTierPills();

  categoryTitle.textContent = `${cat.emoji} ${cat[state.lang].fullTitle}`;
  categoryDesc.textContent = cat[state.lang].desc;
  spotifyCard.classList.toggle("hidden", catKey !== "Música y Bandas");
  showView("tableView");

  statusBanner.textContent = t.loading(cat[state.lang].fullTitle);
  statusBanner.classList.remove("hidden");
  tableHead.innerHTML = "";
  tableBody.innerHTML = "";

  try {
    await getTableData(catKey, forceRefresh);
    statusBanner.classList.add("hidden");
    renderTable();
  } catch (err) {
    statusBanner.innerHTML = t.loadError(err.message);
    statusBanner.classList.remove("hidden");
  }
}

function resetTierPills() {
  tierFilters.querySelectorAll(".pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.tier === "ALL");
  });
}

function translateHeader(h) {
  if (state.lang === "en" && HEADER_TRANSLATIONS_EN[h]) {
    return HEADER_TRANSLATIONS_EN[h];
  }
  return h;
}

function getFilteredRows() {
  const data = state.cache.get(state.activeCategory);
  if (!data) return { headers: [], rows: [], total: 0 };

  const { headers, rows } = data;
  const tierCol = headers.findIndex((h) => h.toLowerCase().includes("nivel de favoritismo"));

  const q = state.searchQuery.trim().toLowerCase();
  let filtered = rows.filter((row) => {
    if (state.tierFilter !== "ALL" && tierCol >= 0) {
      if (row[tierCol] !== state.tierFilter) return false;
    }
    if (q) {
      return row.some((cell) => cell.toLowerCase().includes(q));
    }
    return true;
  });

  if (state.sortCol >= 0) {
    const col = state.sortCol;
    const dir = state.sortAsc ? 1 : -1;
    filtered = [...filtered].sort((a, b) =>
      (a[col] || "").localeCompare(b[col] || "", "es", { sensitivity: "base" }) * dir
    );
  }

  return { headers, rows: filtered, total: rows.length, tierCol };
}

function renderTable() {
  const { headers, rows: filtered, total, tierCol } = getFilteredRows();
  if (!headers.length) return;

  const t = UI_TEXT[state.lang];
  const notesCol = headers.length - 1;

  rowCountBadge.textContent = `${filtered.length} / ${total} ${t.entriesWord}`;

  tableHead.innerHTML = `<tr>${headers
    .map((h, i) => {
      const arrow = state.sortCol === i ? (state.sortAsc ? " ▲" : " ▼") : "";
      return `<th data-col="${i}">${escapeHtml(translateHeader(h))}${arrow}</th>`;
    })
    .join("")}</tr>`;

  if (!filtered.length) {
    tableBody.innerHTML = `<tr><td colspan="${headers.length}" style="text-align:center;padding:2rem;color:var(--text-muted)">${t.noResults}</td></tr>`;
    return;
  }

  const isVisualTab = VISUAL_TABS.has(state.activeCategory);
  const catObj = CATEGORIES.find((c) => c.key === state.activeCategory);
  const fallbackEmoji = catObj ? catObj.emoji : "✨";

  tableBody.innerHTML = filtered
    .map(
      (row) =>
        `<tr>${row
          .map((cell, i) => {
            if (i === 0 && isVisualTab) {
              const thumbUrl = state.thumbs[`${state.activeCategory}::${cell}`];
              const thumbHtml = thumbUrl
                ? `<img class="item-thumb" src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(cell)}" loading="lazy" data-preview-title="${escapeHtml(cell)}" onerror="this.outerHTML='<span class=\\'item-thumb-fallback\\'>${fallbackEmoji}</span>'" />`
                : `<span class="item-thumb-fallback">${fallbackEmoji}</span>`;
              return `<td><div class="item-cell">${thumbHtml}<span>${escapeHtml(cell)}</span></div></td>`;
            }
            if (i === tierCol) {
              const cls =
                cell === "S-Tier" ? "badge-s" : cell === "Top Pick" ? "badge-top" : "badge-gen";
              return `<td class="col-tier"><span class="badge ${cls}">${escapeHtml(cell)}</span></td>`;
            }
            if (i === notesCol) {
              return `<td class="col-notes">${escapeHtml(cell)}</td>`;
            }
            return `<td>${escapeHtml(cell)}</td>`;
          })
          .join("")}</tr>`
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function initEvents() {
  tabStrip.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    const target = btn.dataset.target;
    if (target === "__HOME__") showView("homeView");
    else if (target === "__YEXI__") showView("yexiView");
    else openCategory(target);
  });

  indexGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".index-card");
    if (!card) return;
    const target = card.dataset.open;
    if (target === "__YEXI__") showView("yexiView");
    else openCategory(target);
  });

  document.getElementById("brandHomeBtn").addEventListener("click", () => showView("homeView"));
  document.getElementById("backToHomeBtn").addEventListener("click", () => showView("homeView"));
  document.getElementById("yexiBackBtn").addEventListener("click", () => showView("homeView"));
  document.getElementById("yexiNavBtn").addEventListener("click", () => showView("yexiView"));

  document.getElementById("langEsBtn").addEventListener("click", () => setLanguage("es"));
  document.getElementById("langEnBtn").addEventListener("click", () => setLanguage("en"));

  document.getElementById("syncBtn").addEventListener("click", () => {
    state.cache.clear();
    if (state.activeCategory && tableView.classList.contains("active")) {
      openCategory(state.activeCategory, true);
    } else {
      preloadAllCounts();
    }
  });

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderTable();
  });

  tierFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.tierFilter = pill.dataset.tier;
    tierFilters.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p === pill));
    renderTable();
  });

  tableHead.addEventListener("click", (e) => {
    const th = e.target.closest("th");
    if (!th) return;
    const col = Number(th.dataset.col);
    if (state.sortCol === col) state.sortAsc = !state.sortAsc;
    else {
      state.sortCol = col;
      state.sortAsc = true;
    }
    renderTable();
  });

  document.getElementById("spawnHeartsBtn").addEventListener("click", spawnHearts);
  document.getElementById("exportCsvBtn").addEventListener("click", exportCurrentTableCsv);

  // Lightbox preview on thumbnail click
  const imgModal = document.getElementById("imgModal");
  const imgModalSrc = document.getElementById("imgModalSrc");
  const imgModalCaption = document.getElementById("imgModalCaption");
  const closeModal = () => imgModal.classList.add("hidden");

  tableBody.addEventListener("click", (e) => {
    const img = e.target.closest(".item-thumb");
    if (!img) return;
    imgModalSrc.src = img.src;
    imgModalSrc.alt = img.dataset.previewTitle || "";
    imgModalCaption.textContent = img.dataset.previewTitle || "";
    imgModal.classList.remove("hidden");
  });
  document.getElementById("imgModalClose").addEventListener("click", closeModal);
  document.getElementById("imgModalBackdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

async function loadThumbnails() {
  try {
    const res = await fetch("thumbnails.json");
    if (res.ok) {
      state.thumbs = await res.json();
      if (state.activeCategory && tableView.classList.contains("active")) {
        renderTable();
      }
    }
  } catch {
    // Graceful fallback to emoji badges
  }
}

function exportCurrentTableCsv() {
  const { headers, rows } = getFilteredRows();
  if (!headers.length) return;

  const csvEscape = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const translatedHeaders = headers.map(translateHeader);
  const lines = [
    translatedHeaders.map(csvEscape).join(","),
    ...rows.map((r) => r.map(csvEscape).join(",")),
  ];

  // UTF-8 BOM so Excel displays accents cleanly
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const slug = (state.activeCategory || "export")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const a = document.createElement("a");
  a.href = url;
  a.download = `haz-${slug}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("haz_list_lang", lang);
  applyLanguage();
}

async function preloadAllCounts() {
  for (const cat of CATEGORIES) {
    try {
      await getTableData(cat.key);
    } catch {
      // Handled when user opens tab
    }
  }
}

function spawnHearts() {
  const layer = document.getElementById("heartsLayer");
  const icons = ["❤️", "🖤", "🗝️", "✨", "💖"];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("span");
    el.className = "floating-heart";
    el.textContent = icons[i % icons.length];
    el.style.left = `${8 + Math.random() * 84}%`;
    el.style.animationDelay = `${Math.random() * 0.6}s`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }
}

initEvents();
applyLanguage();
loadThumbnails();
preloadAllCounts();
