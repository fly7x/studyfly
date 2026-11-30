(function () {
  const params = new URLSearchParams(window.location.search);
  const code = (params.get('code') || '9702').toUpperCase();

  const subjectMap = {
    '9702': { name: 'Physics', board: 'Cambridge AS & A Level', papers: generatePapers('9702', true) },
    '9701': { name: 'Chemistry', board: 'Cambridge AS & A Level', papers: generatePapers('9701', true) },
    '9700': { name: 'Biology', board: 'Cambridge AS & A Level', papers: generatePapers('9700', true) },
    '9709': { name: 'Mathematics', board: 'Cambridge AS & A Level', papers: generatePapers('9709', true) },
    '9695': { name: 'Literature in English', board: 'Cambridge AS & A Level', papers: generatePapers('9695', true) },
    '0625': { name: 'Physics', board: 'Cambridge IGCSE', papers: generatePapers('0625', false) },
    '0610': { name: 'Biology', board: 'Cambridge IGCSE', papers: generatePapers('0610', false) },
    '0620': { name: 'Chemistry', board: 'Cambridge IGCSE', papers: generatePapers('0620', false) },
    '0580': { name: 'Mathematics', board: 'Cambridge IGCSE', papers: generatePapers('0580', false) },
    '4PH1': { name: 'Physics', board: 'Edexcel International GCSE', papers: generatePapers('4PH1', false) },
    '4CH1': { name: 'Chemistry', board: 'Edexcel International GCSE', papers: generatePapers('4CH1', false) },
    '4BI1': { name: 'Biology', board: 'Edexcel International GCSE', papers: generatePapers('4BI1', false) },
    '4MA1': { name: 'Mathematics A', board: 'Edexcel International GCSE', papers: generatePapers('4MA1', false) },
    'WPH': { name: 'Physics', board: 'Edexcel International A Level', papers: generatePapers('WPH', true) },
    'WCH': { name: 'Chemistry', board: 'Edexcel International A Level', papers: generatePapers('WCH', true) },
    'WBI': { name: 'Biology', board: 'Edexcel International A Level', papers: generatePapers('WBI', true) },
    'WMA': { name: 'Mathematics', board: 'Edexcel International A Level', papers: generatePapers('WMA', true) },
  };

  function generatePapers(syllabus, isALevel) {
    const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018];
    const sessions = isALevel
      ? [{ key: 'M/J', label: 'May/June' }, { key: 'O/N', label: 'Oct/Nov' }, { key: 'F/M', label: 'Feb/March' }]
      : [{ key: 'M/J', label: 'May/June' }, { key: 'O/N', label: 'Oct/Nov' }];
    const paperNums = isALevel ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 6];
    const variants = [1, 2, 3];

    const groups = [];
    years.forEach(year => {
      const yy = String(year).slice(-2);
      sessions.forEach(sess => {
        const isUnpublished = (year === 2026 && sess.key === 'O/N') || (year > 2026);
        const papers = [];
        paperNums.forEach(p => {
          variants.forEach(v => {
            const pcode = `${p}${v}`;
            papers.push({
              code: `${syllabus}/${pcode}/${sess.key}/${yy}`,
              label: `Paper ${p} Variant ${v}`,
              qp: true,
              ms: true,
              unpublished: isUnpublished
            });
          });
        });
        groups.push({
          year,
          session: sess.label,
          key: sess.key,
          unpublished: isUnpublished,
          papers
        });
      });
    });
    return groups;
  }

  const data = subjectMap[code] || subjectMap['9702'];
  document.getElementById('subject-title').textContent = data.name;
  document.getElementById('subject-code').textContent = code;
  document.getElementById('board-label').textContent = data.board;
  document.title = `${data.name} ${code} · Study Fly`;

  const container = document.getElementById('papers-container');
  let html = '';

  data.papers.forEach(group => {
    html += `<div class="paper-group">
      <h3>${group.year} · ${group.session}${group.unpublished ? ' <span style="color:var(--cyan)">(not yet published)</span>' : ''}</h3>`;
    
    if (group.unpublished) {
      html += `<div class="paper-row unpublished">
        <span class="session">${group.key}</span>
        <span class="label">Cambridge hasn’t published these yet</span>
        <span class="badge">Coming soon</span>
      </div>`;
    } else {
      group.papers.slice(0, 6).forEach(p => {
        html += `<a href="/viewer.html?code=${encodeURIComponent(p.code)}" class="paper-row">
          <span class="session">${p.code.split('/')[2]}/${p.code.split('/')[3]}</span>
          <span class="label">${p.label}</span>
          <span class="badge">QP + MS</span>
        </a>`;
      });
      if (group.papers.length > 6) {
        html += `<p style="color:var(--text-muted);font-size:0.85rem;padding:8px 4px">+ ${group.papers.length - 6} more variants…</p>`;
      }
    }
    html += `</div>`;
  });

  container.innerHTML = html;
})();
