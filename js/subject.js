import { BOARDS, getPastPapers, getRecentYears } from "../data/boards.js";

(function () {
  const params = new URLSearchParams(window.location.search);
  const code = (params.get("code") || "9702").toUpperCase();

  function detectBoard(code) {
    if (/^92\d{2}$/.test(code)) return "oxford-aqa";
    if (/^4[A-Z0-9]{3}$/i.test(code)) return "edexcel";
    if (/^W[A-Z]{2}/i.test(code)) return "edexcel";
    if (/^\d{4}$/.test(code)) return "caie";
    return "caie";
  }

  const board = detectBoard(code);

  let subjectMeta = {
    name: code,
    boardName: BOARDS[board]?.name || "Unknown board",
    qualification: "",
    papers: null
  };

  if (BOARDS[board]) {
    for (const [qualKey, qual] of Object.entries(BOARDS[board].qualifications)) {
      const sub = qual.subjects.find(s => s.code === code);
      if (sub) {
        subjectMeta = {
          name: sub.name,
          boardName: BOARDS[board].name,
          qualification: qual.name,
          papers: sub.papers || sub.units || null
        };
        break;
      }
    }
  }

  const titleEl = document.getElementById("subject-title");
  const codeEl = document.getElementById("subject-code");
  const boardEl = document.getElementById("board-label");
  if (titleEl) titleEl.textContent = subjectMeta.name;
  if (codeEl) codeEl.textContent = code;
  if (boardEl) boardEl.textContent = subjectMeta.qualification
    ? `${subjectMeta.boardName} · ${subjectMeta.qualification}`
    : subjectMeta.boardName;
  document.title = `${subjectMeta.name} (${code}) · Study Fly`;

  const filtersEl = document.getElementById("filters");
  const years = getRecentYears(8);
  let activeYear = "all";
  let activeSession = "all";

  function renderFilters() {
    if (!filtersEl) return;
    const sessions = board === "caie"
      ? [{ key: "s", label: "May/June" }, { key: "w", label: "Oct/Nov" }, { key: "m", label: "Feb/March" }]
      : board === "edexcel"
      ? [{ key: "june", label: "June" }, { key: "jan", label: "January" }, { key: "nov", label: "November" }]
      : [{ key: "june", label: "June" }, { key: "nov", label: "November" }];

    let html = `<button class="pill ${activeYear === "all" ? "active" : ""}" data-year="all">All years</button>`;
    years.slice(0, 5).forEach(y => {
      html += `<button class="pill ${activeYear == y ? "active" : ""}" data-year="${y}">${y}</button>`;
    });
    html += `<button class="pill ${activeSession === "all" ? "active" : ""}" data-session="all">All sessions</button>`;
    sessions.forEach(s => {
      html += `<button class="pill ${activeSession === s.key ? "active" : ""}" data-session="${s.key}">${s.label}</button>`;
    });
    filtersEl.innerHTML = html;

    filtersEl.querySelectorAll("[data-year]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeYear = btn.dataset.year;
        renderFilters();
        renderPapers();
      });
    });
    filtersEl.querySelectorAll("[data-session]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSession = btn.dataset.session;
        renderFilters();
        renderPapers();
      });
    });
  }

  function renderPapers() {
    const container = document.getElementById("papers-container");
    if (!container) return;

    const sessions = board === "caie" ? ["s", "w", "m"] : board === "edexcel" ? ["june", "jan", "nov"] : ["june", "nov"];
    let html = "";
    const yearsToShow = activeYear === "all" ? years : [parseInt(activeYear, 10)];

    yearsToShow.forEach(year => {
      sessions.forEach(sess => {
        if (activeSession !== "all" && activeSession !== sess) return;

        const isFuture = (year > 2026) || (year === 2026 && (sess === "w" || sess === "nov"));
        const sessLabel = board === "caie"
          ? (BOARDS.caie.sessions[sess]?.label || sess)
          : (BOARDS.edexcel?.sessions[sess]?.label || sess);

        html += `<div class="paper-group"><h3>${year} · ${sessLabel}${isFuture ? ' <span style="color:var(--accent)">(not yet published)</span>' : ""}</h3>`;

        if (isFuture) {
          html += `<div class="paper-row unpublished"><span class="session">${sess.toUpperCase()}</span><span class="label">Board has not published these yet</span><span class="badge">Coming soon</span></div>`;
        } else {
          const papers = getPastPapers({ board, subjectCode: code, year, session: sess, components: subjectMeta.papers });
          if (papers.length === 0) {
            html += `<p style="color:var(--text-muted);font-size:0.85rem;padding:8px 0">No components listed.</p>`;
          } else {
            papers.slice(0, 10).forEach(p => {
              html += `<div class="paper-row"><span class="session">${p.sessionLabel}</span><span class="label">${p.title}</span><div class="paper-actions"><a href="${p.qpUrl}" target="_blank" rel="noopener" class="badge qp">QP</a><a href="${p.msUrl}" target="_blank" rel="noopener" class="badge ms">MS</a></div></div>`;
            });
            if (papers.length > 10) html += `<p style="color:var(--text-muted);font-size:0.8rem;padding:6px 0">+ ${papers.length - 10} more</p>`;
          }
        }
        html += `</div>`;
      });
    });

    container.innerHTML = html || `<p style="color:var(--text-muted)">No papers match the current filters.</p>`;
  }

  renderFilters();
  renderPapers();
})();
