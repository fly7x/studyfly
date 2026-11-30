import { BOARDS, getPastPapers, getRecentYears } from "../data/boards.js";

(function () {
  const params = new URLSearchParams(window.location.search);
  const code = (params.get("code") || "9702").toUpperCase();

  function detectBoard(code) {
    if (/^\d{4}$/.test(code) && (code.startsWith("9") || code.startsWith("0"))) return "caie";
    if (/^4[A-Z0-9]{3}$/i.test(code)) return "edexcel";
    if (/^W[A-Z]{2}/i.test(code)) return "edexcel";
    if (/^9[A-Z0-9]{3}$/i.test(code)) return "edexcel";
    if (/^92\d{2}$/.test(code)) return "oxford-aqa";
    return "caie";
  }

  const board = detectBoard(code);

  let subjectMeta = { name: code, boardName: BOARDS[board]?.name || "Unknown" };
  let validPapers = null;

  if (BOARDS[board]) {
    for (const qual of Object.values(BOARDS[board].qualifications)) {
      const sub = qual.subjects.find(s => s.code === code);
      if (sub) {
        subjectMeta = {
          name: sub.name,
          boardName: BOARDS[board].name + " · " + qual.name,
          papers: sub.papers || sub.units
        };
        validPapers = sub.papers || sub.units;
        break;
      }
    }
  }

  document.getElementById("subject-title").textContent = subjectMeta.name;
  document.getElementById("subject-code").textContent = code;
  document.getElementById("board-label").textContent = subjectMeta.boardName;
  document.title = `${subjectMeta.name} ${code} · Study Fly`;

  const container = document.getElementById("papers-container");
  const years = getRecentYears(9);
  const sessions = board === "caie"
    ? ["s", "w", "m"]
    : board === "edexcel"
    ? ["june", "jan", "nov"]
    : ["june", "nov"];

  let html = "";

  years.forEach(year => {
    sessions.forEach(sess => {
      const isFuture =
        (year > 2026) ||
        (year === 2026 && (sess === "w" || sess === "nov"));

      const sessLabel = board === "caie"
        ? (BOARDS.caie.sessions[sess]?.label || sess)
        : (BOARDS.edexcel?.sessions[sess]?.label || sess);

      html += `<div class="paper-group">
        <h3>${year} · ${sessLabel}${isFuture ? ' <span style="color:var(--cyan)">(not yet published)</span>' : ""}</h3>`;

      if (isFuture) {
        html += `<div class="paper-row unpublished">
          <span class="session">${sess.toUpperCase()}</span>
          <span class="label">Board hasn’t published these yet</span>
          <span class="badge">Coming soon</span>
        </div>`;
      } else {
        const papers = getPastPapers({
          board,
          subjectCode: code,
          year,
          session: sess,
          components: validPapers
        });

        const toShow = papers.slice(0, 8);

        toShow.forEach(p => {
          html += `
            <div class="paper-row">
              <span class="session">${p.sessionLabel}</span>
              <span class="label">${p.title}</span>
              <div class="paper-actions" style="display:flex;gap:6px;">
                <a href="${p.qpUrl}" target="_blank" rel="noopener" class="badge" style="background:var(--cyan);color:#000;">QP</a>
                <a href="${p.msUrl}" target="_blank" rel="noopener" class="badge" style="background:#a1a1aa;color:#000;">MS</a>
              </div>
            </div>`;
        });

        if (papers.length > 8) {
          html += `<p style="color:var(--text-muted);font-size:0.85rem;padding:8px 4px">+ ${papers.length - 8} more variants…</p>`;
        }
      }

      html += `</div>`;
    });
  });

  container.innerHTML = html;
})();
