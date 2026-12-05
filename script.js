// DETUNE — Google Sheets CSV source
const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQBHVMXXMBmIUmPfEOUQ_CwesXpA8A_CusnE7EiiEiqDOFblH2Nj9-i6tt2HohwyU2vUaikSbdk-WGF/pub?gid=0&single=true&output=csv";

// Optional event details. Update these when date and venue are confirmed.
const EVENT_DATE = "TO BE ANNOUNCED";
const EVENT_LOCATION = "TORINO - BUNKER";

document.getElementById("event-date").textContent = EVENT_DATE;
document.getElementById("event-location").textContent = EVENT_LOCATION;

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (ch === '"' && quoted && next === '"') { cell += '"'; i++; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) { row.push(cell.trim()); cell = ""; }
    else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && next === "\n") i++;
      row.push(cell.trim());
      if (row.some(v => v !== "")) rows.push(row);
      row = []; cell = "";
    } else cell += ch;
  }
  row.push(cell.trim());
  if (row.some(v => v !== "")) rows.push(row);
  return rows;
}

function safeUrl(value) {
  if (!value) return "";
  try {
    const u = new URL(value);
    return ["https:", "http:"].includes(u.protocol) ? u.href : "";
  } catch { return ""; }
}

function cell(record, headers, name) {
  const index = headers.indexOf(name);
  return index < 0 ? "" : (record[index] || "").trim();
}

function renderArtists(rows) {
  const root = document.getElementById("lineup");
  if (!rows.length) {
    root.innerHTML = '<p class="status">NESSUN ARTISTA INSERITO AL MOMENTO.</p>';
    document.getElementById("artist-count").textContent = "0 ARTISTS";
    return;
  }
  const headers = rows[0].map(h => h.trim().toUpperCase());
  const required = ["ORARIO", "ARTISTA", "FOTO", "SPOTIFY", "SOUNDCLOUD"];
  if (!required.every(h => headers.includes(h))) {
    throw new Error("Controlla le intestazioni del foglio: ORARIO, ARTISTA, FOTO, SPOTIFY, SOUNDCLOUD.");
  }
  const artists = rows.slice(1).filter(r => cell(r, headers, "ARTISTA"));
  document.getElementById("artist-count").textContent = `${artists.length} ARTISTS`;
  root.innerHTML = "";
  artists.forEach((record, i) => {
    const time = cell(record, headers, "ORARIO");
    const name = cell(record, headers, "ARTISTA");
    const photo = safeUrl(cell(record, headers, "FOTO"));
    const spotify = safeUrl(cell(record, headers, "SPOTIFY"));
    const soundcloud = safeUrl(cell(record, headers, "SOUNDCLOUD"));
    const article = document.createElement("article");
    article.className = "artist";

    const visual = photo ? document.createElement("img") : document.createElement("div");
    if (photo) {
      visual.className = "artist-photo";
      visual.src = photo;
      visual.alt = `Foto di ${name}`;
      visual.loading = "lazy";
      visual.onerror = () => {
        const placeholder = document.createElement("div");
        placeholder.className = "photo-placeholder";
        placeholder.textContent = String(i + 1).padStart(2, "0");
        visual.replaceWith(placeholder);
      };
    } else {
      visual.className = "photo-placeholder";
      visual.textContent = String(i + 1).padStart(2, "0");
    }

    const info = document.createElement("div");
    info.className = "artist-info";
    const timing = document.createElement("div");
    timing.className = "artist-time";
    timing.textContent = time || "TIME TBA";
    const title = document.createElement("div");
    title.className = "artist-name";
    title.textContent = name;
    const links = document.createElement("div");
    links.className = "artist-links";
    if (spotify) links.append(makeLink("SPOTIFY ↗", spotify));
    if (soundcloud) links.append(makeLink("SOUNDCLOUD ↗", soundcloud));
    info.append(timing, title);
    if (links.childElementCount) info.append(links);
    article.append(visual, info);
    root.append(article);
  });
}

function makeLink(label, href) {
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = label;
  return a;
}

async function loadLineup() {
  const status = document.getElementById("status");
  try {
    const response = await fetch(CSV_URL, { cache: "no-store" });
    if (!response.ok) throw new Error("Il foglio non è raggiungibile.");
    const rows = parseCSV(await response.text());
    renderArtists(rows);
  } catch (error) {
    document.getElementById("lineup").innerHTML = "";
    status.textContent = `${error.message} Verifica che il foglio sia pubblicato sul Web in formato CSV e che le intestazioni siano corrette.`;
    document.getElementById("artist-count").textContent = "LINE-UP UNAVAILABLE";
  }
}
loadLineup();
