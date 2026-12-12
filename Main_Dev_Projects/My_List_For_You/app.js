// My List for You — Live Google Sheets Frontend (Hazzard Dark Dev)
const SPREADSHEET_ID = "1TJKDmE4-wOOZg6iteGfNxm44IBIewPz1fG2WnefqGCY";

const CATEGORIES = [
  { key: "Personajes Videojuegos", emoji: "🎮", label: "Videojuegos", desc: "Kingdom Hearts, Zelda, Sonic, Hollow Knight, Brawl Stars y más" },
  { key: "Anime", emoji: "⚔️", label: "Anime", desc: "Personajes favoritos con títulos en Inglés, Español y Japonés" },
  { key: "Series", emoji: "📺", label: "Series", desc: "Marvel, DC (Live-Action y Animadas), Sci-Fi, Sitcoms y Misterio" },
  { key: "Películas", emoji: "🎬", label: "Películas", desc: "Sagas, Disney/Pixar, DC Animado y películas individuales" },
  { key: "Caricaturas", emoji: "🎨", label: "Caricaturas", desc: "Series animadas clásicas y modernas con personajes favoritos" },
  { key: "Libros y Lectura", emoji: "📚", label: "Libros y Lectura", desc: "Sagas de fantasía, terror cósmico, sci-fi, cómics y manga" },
  { key: "Comidas y Antojos", emoji: "🍔", label: "Comidas y Antojos", desc: "Tacos, carne asada, hamburguesas, sushi regio, pizza y cine" },
  { key: "Dulces y Postres", emoji: "🍬", label: "Dulces y Postres", desc: "Skwinkles, Pulparindo, chocolates, pasteles y nieves" },
  { key: "Bebidas", emoji: "⚡", label: "Bebidas", desc: "Monster Energy, refrescos, aguas frescas, frappés y cócteles" },
  { key: "Música y Bandas", emoji: "🎸", label: "Música y Bandas", desc: "Metalcore (S-Tier), Post-Hardcore, Rock, Pop Punk y J-Rock" },
];

const state = {
  cache: new Map(), // sheetName -> { headers: [], rows: [] }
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
const newFilterPill = document.getElementById("newFilterPill");
const statusBanner = document.getElementById("statusBanner");
const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");
const statLoaded = document.getElementById("statLoaded");
const statSTier = document.getElementById("statSTier");

// --- Google Sheets GViz JSONP Loader (works on GitHub Pages, Netlify & local file://) ---
let jsonpSeq = 0;
function fetchSheetViaJSONP(sheetName) {
  return new Promise((resolve, reject) => {
    const cbName = `__gvizCb_${Date.now()}_${++jsonpSeq}`;
    const script = document.createElement("script");
    const timeout = setTimeout(() => {
      cleanup();
      reject(new Error("Tiempo de espera agotado al conectar con Google Sheets."));
    }, 12000);

    function cleanup() {
      clearTimeout(timeout);
      delete window[cbName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[cbName] = (response) => {
      cleanup();
      if (!response || response.status === "error") {
        reject(new Error("Google Sheets devolvió un error. Verifica que el archivo sea público (Cualquier persona con el enlace -> Lector)."));
        return;
      }
      resolve(parseGvizTable(response.table));
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("No se pudo cargar la hoja. Asegúrate de que el Google Sheet esté compartido como 'Cualquier persona con el enlace -> Lector'."));
    };

    const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?sheet=${encodeURIComponent(sheetName)}&tqx=responseHandler:${cbName}`;
    script.src = url;
    document.head.appendChild(script);
  });
}

function parseGvizTable(table) {
  const rawRows = (table.rows || []).map((r) =>
    (r.c || []).map((cell) => {
      if (!cell || cell.v === null || cell.v === undefined) return "";
      return String(cell.f !== undefined && cell.f !== null ? cell.f : cell.v).trim();
    })
  );

  // Find the header row (row containing "Nivel de Favoritismo")
  let headerIdx = rawRows.findIndex((r) =>
    r.some((c) => c.toLowerCase().includes("nivel de favoritismo"))
  );

  // Fallback: if GViz promoted row 2 to cols.label
  let headers = [];
  let dataRows = [];

  if (headerIdx >= 0) {
    headers = rawRows[headerIdx];
    dataRows = rawRows.slice(headerIdx + 1);
  } else {
    headers = (table.cols || []).map((c) => (c.label || "").trim());
    dataRows = rawRows;
    // If first row is still the banner emoji row, drop it
    if (dataRows.length && dataRows[0].filter(Boolean).length === 1) {
      dataRows = dataRows.slice(1);
    }
  }

  // Trim trailing empty columns
  let validCols = headers.length;
  while (validCols > 0 && !headers[validCols - 1]) validCols--;
  headers = headers.slice(0, validCols);

  dataRows = dataRows
    .map((r) => r.slice(0, validCols))
    .filter((r) => r[0] && r[0].trim() !== "");

  return { headers, rows: dataRows };
}

async function getSheetData(sheetName, forceRefresh = false) {
  if (!forceRefresh && state.cache.has(sheetName)) {
    return state.cache.get(sheetName);
  }
  const parsed = await fetchSheetViaJSONP(sheetName);
  state.cache.set(sheetName, parsed);
  updateGlobalStats();
  return parsed;
}

function updateGlobalStats() {
  let total = 0;
  let sTier = 0;
  for (const [key, data] of state.cache.entries()) {
    total += data.rows.length;
    const tierCol = data.headers.findIndex((h) => h.toLowerCase().includes("nivel de favoritismo"));
    if (tierCol >= 0) {
      sTier += data.rows.filter((r) => r[tierCol] === "S-Tier").length;
    }
    const cardBadge = document.querySelector(`[data-count-for="${CSS.escape(key)}"]`);
    if (cardBadge) cardBadge.textContent = `${data.rows.length} registros`;
  }
  if (total > 0) {
    statLoaded.textContent = total.toLocaleString("es-MX");
    statSTier.textContent = sTier.toLocaleString("es-MX");
  }
}

// --- Navigation & Views ---
function showView(viewId) {
  [homeView, tableView, yexiView].forEach((v) => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const target = btn.dataset.target;
    const isMatch =
      (viewId === "homeView" && target === "__HOME__") ||
      (viewId === "yexiView" && target === "__YEXI__") ||
      (viewId === "tableView" && target === state.activeCategory);
    btn.classList.toggle("active", isMatch);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function openCategory(catKey, forceRefresh = false) {
  const cat = CATEGORIES.find((c) => c.key === catKey);
  if (!cat) return;

  state.activeCategory = catKey;
  state.tierFilter = "ALL";
  state.searchQuery = "";
  state.sortCol = -1;
  searchInput.value = "";
  resetTierPills();

  categoryTitle.textContent = `${cat.emoji} ${cat.key}`;
  categoryDesc.textContent = cat.desc;
  showView("tableView");

  statusBanner.textContent = `Cargando "${cat.key}" en vivo desde Google Sheets...`;
  statusBanner.classList.remove("hidden");
  tableHead.innerHTML = "";
  tableBody.innerHTML = "";

  try {
    const data = await getSheetData(catKey, forceRefresh);
    statusBanner.classList.add("hidden");
    const hasEstado = data.headers.some((h) => h.toLowerCase() === "estado");
    newFilterPill.classList.toggle("hidden", !hasEstado);
    renderTable();
  } catch (err) {
    statusBanner.innerHTML = `<strong>No se pudo conectar en vivo:</strong> ${err.message}`;
    statusBanner.classList.remove("hidden");
  }
}

function resetTierPills() {
  tierFilters.querySelectorAll(".pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.tier === "ALL");
  });
}

function renderTable() {
  const data = state.cache.get(state.activeCategory);
  if (!data) return;

  const { headers, rows } = data;
  const tierCol = headers.findIndex((h) => h.toLowerCase().includes("nivel de favoritismo"));
  const estadoCol = headers.findIndex((h) => h.toLowerCase() === "estado");

  const q = state.searchQuery.trim().toLowerCase();
  let filtered = rows.filter((row) => {
    if (state.tierFilter === "NEW" && estadoCol >= 0) {
      if ((row[estadoCol] || "").toLowerCase() !== "new") return false;
    } else if (state.tierFilter !== "ALL" && tierCol >= 0) {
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

  rowCountBadge.textContent = `${filtered.length} / ${rows.length} registros`;

  // Headers
  tableHead.innerHTML = `<tr>${headers
    .map((h, i) => {
      const arrow = state.sortCol === i ? (state.sortAsc ? " ▲" : " ▼") : "";
      return `<th data-col="${i}">${escapeHtml(h)}${arrow}</th>`;
    })
    .join("")}</tr>`;

  // Body
  if (!filtered.length) {
    tableBody.innerHTML = `<tr><td colspan="${headers.length}" style="text-align:center;padding:2rem;color:var(--text-muted)">Sin resultados para este filtro.</td></tr>`;
    return;
  }

  tableBody.innerHTML = filtered
    .map(
      (row) =>
        `<tr>${row
          .map((cell, i) => {
            if (i === tierCol) {
              const cls =
                cell === "S-Tier" ? "badge-s" : cell === "Top Pick" ? "badge-top" : "badge-gen";
              return `<td><span class="badge ${cls}">${escapeHtml(cell)}</span></td>`;
            }
            if (i === estadoCol && cell) {
              return `<td><span class="badge badge-new">${escapeHtml(cell)}</span></td>`;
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

// --- Build UI ---
function initUI() {
  // Top tab strip
  const tabsHtml = [
    `<button class="tab-btn active" data-target="__HOME__">🏠 Inicio</button>`,
    ...CATEGORIES.map(
      (c) => `<button class="tab-btn" data-target="${c.key}">${c.emoji} ${c.label}</button>`
    ),
    `<button class="tab-btn" data-target="__YEXI__">❤️ Para Yexi</button>`,
  ].join("");
  tabStrip.innerHTML = tabsHtml;

  // Index cards
  const cardsHtml = [
    ...CATEGORIES.map(
      (c) => `
      <button class="index-card" data-open="${c.key}">
        <div class="index-card-top">
          <span class="card-emoji">${c.emoji}</span>
          <span class="card-count" data-count-for="${c.key}">Abrir →</span>
        </div>
        <div class="card-title">${c.key}</div>
        <div class="card-desc">${c.desc}</div>
      </button>`
    ),
    `
    <button class="index-card special-card" data-open="__YEXI__">
      <div class="index-card-top">
        <span class="card-emoji">❤️🗝️</span>
        <span class="card-count">★ S-Tier</span>
      </div>
      <div class="card-title">Para Yexi</div>
      <div class="card-desc">Un pequeño secreto en 8 bits al final de toda esta lista…</div>
    </button>`,
  ].join("");
  indexGrid.innerHTML = cardsHtml;

  // Events
  tabStrip.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    const t = btn.dataset.target;
    if (t === "__HOME__") showView("homeView");
    else if (t === "__YEXI__") showView("yexiView");
    else openCategory(t);
  });

  indexGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".index-card");
    if (!card) return;
    const t = card.dataset.open;
    if (t === "__YEXI__") showView("yexiView");
    else openCategory(t);
  });

  document.getElementById("brandHomeBtn").addEventListener("click", () => showView("homeView"));
  document.getElementById("backToHomeBtn").addEventListener("click", () => showView("homeView"));
  document.getElementById("yexiBackBtn").addEventListener("click", () => showView("homeView"));
  document.getElementById("yexiNavBtn").addEventListener("click", () => showView("yexiView"));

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

  // Preload live counts in background
  preloadAllCounts();
}

async function preloadAllCounts() {
  for (const cat of CATEGORIES) {
    try {
      await getSheetData(cat.key);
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

initUI();
