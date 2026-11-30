import { escapeHtml, safeHttpUrl } from "./safe.js";
import { BOARDS, getRecentYears } from "../data/boards.js";
import {
  getPaperResources,
  groupByComponent,
  SESSIONS,
  AVAILABILITY
} from "../data/papers.js";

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
    components: []
  };

  if (BOARDS[board]) {
    for (const qual of Object.values(BOARDS[board].qualifications)) {
      const sub = qual.subjects.find(s => s.code === code);
      if (sub) {
        subjectMeta = {
          name: sub.name,
          boardName: BOARDS[board].name,
          qualification: qual.name,
          components: sub.papers || sub.units || []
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
  if (boardEl) {
    boardEl.textContent = subjectMeta.qualification
      ? `${subjectMeta.boardName} · ${subjectMeta.qualification}`
      : subjectMeta.boardName;
  }
  document.title = `${subjectMeta.name} (${code}) · Study Fly`;

  const filtersEl = document.getElementById("filters");
  const years = getRecentYears(8);
  let activeYear = "all";
  let activeSession = "all";

  const sessionList = Object.entries(SESSIONS[board] || {}).map(([key, val]) => ({
    key,
    label: val.label
  }));

  function renderFilters() {
    if (!filtersEl) return;
    let html = `<button class="pill ${activeYear === "all" ? "active" : ""}" data-year="all">All years</button>`;
    years.slice(0, 5).forEach(y => {
      html += `<button class="pill ${activeYear == y ? "active" : ""}" data-year="${y}">${y}</button>`;
    });
    html += `<button class="pill ${activeSession === "all" ? "active" : ""}" data-session="all">All sessions</button>`;
    sessionList.forEach(s => {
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

    const yearsToShow = activeYear === "all" ? years : [parseInt(activeYear, 10)];
    const sessionsToShow = activeSession === "all"
      ? sessionList.map(s => s.key)
      : [activeSession];

    let html = "";

    yearsToShow.forEach(year => {
      sessionsToShow.forEach(sess => {
        const sessLabel = SESSIONS[board]?.[sess]?.label || sess;
        const resources = getPaperResources({
          board,
          subjectCode: code,
          year,
          session: sess,
          boardsData: BOARDS
        });

        const groups = groupByComponent(resources);
        const isFuture = resources.some(r => r.availability === AVAILABILITY.unavailable);

        html += `<div class="paper-group">
          <h3>${year} · ${escapeHtml(sessLabel)}${isFuture ? ' <span style="color:var(--accent)">(not yet published)</span>' : ""}</h3>`;

        if (groups.length === 0) {
          html += `<p style="color:var(--text-muted);font-size:0.85rem;padding:8px 0">No components defined for this subject.</p>`;
        } else {
          groups.slice(0, 12).forEach(group => {
            const qp = group.items.find(i => i.resourceType === "qp");
            const ms = group.items.find(i => i.resourceType === "ms");
            const viewCode = encodeURIComponent(`${code}/${group.component}`);
            const viewTitle = encodeURIComponent(`${subjectMeta.name} · Paper ${group.component}`);

            html += `<div class="paper-row">
              <span class="session">${escapeHtml(group.component)}</span>
              <span class="label">Paper ${escapeHtml(group.component)}</span>
              <div class="paper-actions">
              <a href="/viewer.html?code=${viewCode}&title=${viewTitle}" class="badge" style="background:var(--bg-elevated);border:1px solid var(--border);color:var(--text)" title="Open in StudyFly and upload PDF">Open</a>`;

            if (qp) {
              if (qp.availability === AVAILABILITY.external && qp.url) {
                const qpSafe = safeHttpUrl(qp.url);
                if (qpSafe) html += `<a href="${escapeHtml(qpSafe)}" target="_blank" rel="noopener noreferrer" class="badge qp" title="Opens external archive">QP ↗</a>`;
              } else if (qp.availability === AVAILABILITY.unavailable) {
                html += `<span class="badge" style="background:var(--text-faint)">QP</span>`;
              } else {
                html += `<span class="badge" style="background:#78716c;color:#fff" title="Link not verified">QP ?</span>`;
              }
            }

            if (ms) {
              if (ms.availability === AVAILABILITY.external && ms.url) {
                const msSafe = safeHttpUrl(ms.url);
                if (msSafe) html += `<a href="${escapeHtml(msSafe)}" target="_blank" rel="noopener noreferrer" class="badge ms" title="Opens external archive">MS ↗</a>`;
              } else if (ms.availability === AVAILABILITY.unavailable) {
                html += `<span class="badge" style="background:var(--text-faint)">MS</span>`;
              } else {
                html += `<span class="badge" style="background:#78716c;color:#fff" title="Link not verified">MS ?</span>`;
              }
            }

            html += `</div></div>`;
          });
          if (groups.length > 12) {
            html += `<p style="color:var(--text-muted);font-size:0.8rem;padding:6px 0">+ ${groups.length - 12} more components</p>`;
          }
        }
        html += `</div>`;
      });
    });

    html += `<p style="color:var(--text-muted);font-size:0.8rem;margin-top:24px;line-height:1.5">
      Use <strong>Open</strong> to view and annotate inside StudyFly (upload your PDF).
      Links marked “External” open a public archive in a new tab. StudyFly does not host past papers.
    </p>`;

    container.innerHTML = html;
  }

  renderFilters();
  renderPapers();
})();
