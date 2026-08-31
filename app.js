(function () {
  const repos = window.REPOS || [];
  const langColors = window.LANG_COLORS || {};
  const catColors = window.CATEGORY_COLORS || {};

  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const search = document.getElementById("q");
  const filtersEl = document.getElementById("filters");
  const langSelect = document.getElementById("lang-filter");
  const viewGridBtn = document.getElementById("view-grid");
  const viewListBtn = document.getElementById("view-list");
  const statsEl = document.getElementById("stats");
  const themeBtn = document.getElementById("theme-toggle");

  // ───── Theme ─────
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = stored || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initialTheme);
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // ───── Stats ─────
  const liveCount = repos.filter(r => r.liveUrl).length;
  const categories = Array.from(new Set(repos.map(r => r.category))).sort();
  statsEl.innerHTML = `
    <div class="stat"><span class="stat-num">${repos.length}</span><span class="stat-label">Repositories</span></div>
    <div class="stat"><span class="stat-num">${liveCount}</span><span class="stat-label">Live sites</span></div>
    <div class="stat"><span class="stat-num">${categories.length}</span><span class="stat-label">Categories</span></div>
  `;

  // ───── Filter pills ─────
  let activeCategory = "All";
  const allCats = ["All", ...categories];
  filtersEl.innerHTML = allCats.map(c =>
    `<button class="filter-pill" type="button" role="tab" data-cat="${c}" aria-pressed="${c === "All"}">${c}</button>`
  ).join("");
  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    filtersEl.querySelectorAll(".filter-pill").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.cat === activeCategory);
    });
    render();
  });

  // ───── Language filter ─────
  let activeLanguage = "";
  const languages = Array.from(new Set(repos.map(r => r.language).filter(Boolean))).sort();
  languages.forEach(l => {
    const opt = document.createElement("option");
    opt.value = l; opt.textContent = l;
    langSelect.appendChild(opt);
  });
  langSelect.addEventListener("change", () => {
    activeLanguage = langSelect.value;
    render();
  });

  // ───── View mode toggle ─────
  const storedView = localStorage.getItem("view") || "grid";
  setView(storedView);
  viewGridBtn.addEventListener("click", () => setView("grid"));
  viewListBtn.addEventListener("click", () => setView("list"));
  function setView(mode) {
    localStorage.setItem("view", mode);
    grid.classList.toggle("list-view", mode === "list");
    viewGridBtn.classList.toggle("active", mode === "grid");
    viewListBtn.classList.toggle("active", mode === "list");
    viewGridBtn.setAttribute("aria-pressed", mode === "grid");
    viewListBtn.setAttribute("aria-pressed", mode === "list");
  }

  // ───── Format helpers ─────
  function fmtDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    const now = new Date();
    const diffDays = Math.round((now - d) / (1000 * 60 * 60 * 24));
    if (diffDays < 1) return "today";
    if (diffDays === 1) return "yesterday";
    if (diffDays < 30) return `${diffDays} days ago`;
    if (diffDays < 365) return `${Math.round(diffDays / 30)} mo ago`;
    return `${Math.round(diffDays / 365)} yr ago`;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  // ───── Render ─────
  function render() {
    const q = (search.value || "").trim().toLowerCase();
    const filtered = repos.filter(r => {
      if (activeCategory !== "All" && r.category !== activeCategory) return false;
      if (activeLanguage && r.language !== activeLanguage) return false;
      if (!q) return true;
      const hay = `${r.name} ${r.description} ${r.category} ${r.language || ""}`.toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    grid.innerHTML = filtered.map(r => {
      const cat = catColors[r.category] || { accent: "#4f46e5", soft: "#eef2ff" };
      const langDot = r.language && langColors[r.language] ? langColors[r.language] : "#94a3b8";
      const liveBtn = r.liveUrl
        ? `<a class="btn primary" href="${r.liveUrl}" target="_blank" rel="noopener">${r.private ? "Private Site →" : "Live Site →"}</a>`
        : `<a class="btn" aria-disabled="true" style="opacity:.55;cursor:not-allowed;pointer-events:none">No live site</a>`;
      const privateBadge = r.private
        ? `<span class="badge-private" title="Private repo — requires GitHub access">
             <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="M4 4a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 7.5v6A1.5 1.5 0 0 1 12.5 15h-9A1.5 1.5 0 0 1 2 13.5v-6A1.5 1.5 0 0 1 3.5 6H4V4Zm1.5 2h5V4a2.5 2.5 0 1 0-5 0v2Z"/></svg>
             Private
           </span>` : "";
      return `
        <article class="card${r.private ? " is-private" : ""}" style="--card-accent:${cat.accent};--card-accent-soft:${cat.soft};">
          <div class="card-head">
            <h3 class="card-title">${escapeHtml(r.name)}</h3>
            <span class="card-cat">${escapeHtml(r.category)}</span>
          </div>
          <p class="card-desc">${escapeHtml(r.description)}</p>
          <div class="card-meta">
            ${privateBadge}
            ${r.language ? `<span class="lang"><span class="lang-dot" style="background:${langDot}"></span>${escapeHtml(r.language)}</span>` : ""}
            <span title="Last pushed">Updated ${fmtDate(r.pushedAt)}</span>
          </div>
          <div class="card-actions">
            ${liveBtn}
            <a class="btn" href="${r.repoUrl}" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.05c-3.2.7-3.87-1.37-3.87-1.37-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.74 2.67 1.24 3.32.94.1-.74.4-1.24.72-1.52-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.92 10.92 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
              Code
            </a>
          </div>
        </article>
      `;
    }).join("");
  }

  search.addEventListener("input", render);
  render();

  // Footer year
  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
