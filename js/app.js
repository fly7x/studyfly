document.addEventListener('DOMContentLoaded', () => {
  const searchBtn = document.getElementById('search-btn');
  const overlay = document.getElementById('search-overlay');
  const closeBtn = document.getElementById('close-search');
  const input = document.getElementById('global-search');
  const results = document.getElementById('search-results');
  const tryBtn = document.getElementById('try-code');

  if (searchBtn) searchBtn.addEventListener('click', () => {
    overlay.classList.add('open');
    setTimeout(() => input?.focus(), 50);
  });
  if (closeBtn) closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  if (overlay) overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });

  if (tryBtn) tryBtn.addEventListener('click', () => {
    if (input) {
      input.value = '0625/42/M/J/23';
      overlay.classList.add('open');
      input.focus();
    }
  });

  const subjects = [
    { code: '9702', name: 'Physics', board: 'Cambridge A Level' },
    { code: '9701', name: 'Chemistry', board: 'Cambridge A Level' },
    { code: '9700', name: 'Biology', board: 'Cambridge A Level' },
    { code: '9709', name: 'Mathematics', board: 'Cambridge A Level' },
    { code: '0625', name: 'Physics', board: 'Cambridge IGCSE' },
    { code: '0620', name: 'Chemistry', board: 'Cambridge IGCSE' },
    { code: '0610', name: 'Biology', board: 'Cambridge IGCSE' },
    { code: '0580', name: 'Mathematics', board: 'Cambridge IGCSE' },
    { code: '4PH1', name: 'Physics', board: 'Edexcel IGCSE' },
    { code: '4CH1', name: 'Chemistry', board: 'Edexcel IGCSE' },
    { code: '4BI1', name: 'Biology', board: 'Edexcel IGCSE' },
    { code: '4MA1', name: 'Mathematics A', board: 'Edexcel IGCSE' },
    { code: 'WPH', name: 'Physics', board: 'Edexcel IAL' },
    { code: 'WCH', name: 'Chemistry', board: 'Edexcel IAL' },
    { code: 'WBI', name: 'Biology', board: 'Edexcel IAL' },
    { code: 'WMA', name: 'Mathematics', board: 'Edexcel IAL' }
  ];

  if (input && results) {
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.innerHTML = ''; return; }
      const matches = subjects.filter(s =>
        s.code.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.board.toLowerCase().includes(q)
      );
      results.innerHTML = matches.map(s =>
        `<a href="/subject.html?code=${s.code}" style="display:block;padding:12px 0;border-bottom:1px solid var(--border);">
          <strong>${s.code}</strong> — ${s.name}
          <span style="color:var(--text-muted);font-size:0.8rem;margin-left:8px">${s.board}</span>
        </a>`
      ).join('') || '<p style="color:var(--text-muted);padding:12px 0">No matches</p>';
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        const code = input.value.trim().split('/')[0];
        window.location.href = `/subject.html?code=${encodeURIComponent(code)}`;
      }
    });
  }
});
