function escapeHtml(str) {
  return String(str ?? "").replace(/&/g,"&").replace(/</g,"<").replace(/>/g,">").replace(/"/g,""");
}

document.addEventListener('DOMContentLoaded', () => {
  const searchBtn = document.getElementById('search-btn');
  const overlay = document.getElementById('search-overlay');
  const closeBtn = document.getElementById('close-search');
  const input = document.getElementById('global-search');
  const results = document.getElementById('search-results');
  const tryBtn = document.getElementById('try-code');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      overlay.classList.add('open');
      setTimeout(() => input?.focus(), 50);
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  }
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay?.classList.contains('open')) {
      overlay.classList.remove('open');
    }
  });

  if (tryBtn) {
    tryBtn.addEventListener('click', () => {
      if (input) {
        input.value = '0625/42/M/J/23';
        overlay.classList.add('open');
        input.focus();
        input.dispatchEvent(new Event('input'));
      }
    });
  }

  const subjects = [
    { code: '9702', name: 'Physics', board: 'Cambridge A Level', boardKey: 'caie' },
    { code: '9701', name: 'Chemistry', board: 'Cambridge A Level', boardKey: 'caie' },
    { code: '9700', name: 'Biology', board: 'Cambridge A Level', boardKey: 'caie' },
    { code: '9709', name: 'Mathematics', board: 'Cambridge A Level', boardKey: 'caie' },
    { code: '9695', name: 'Literature in English', board: 'Cambridge A Level', boardKey: 'caie' },
    { code: '0625', name: 'Physics', board: 'Cambridge IGCSE', boardKey: 'caie' },
    { code: '0620', name: 'Chemistry', board: 'Cambridge IGCSE', boardKey: 'caie' },
    { code: '0610', name: 'Biology', board: 'Cambridge IGCSE', boardKey: 'caie' },
    { code: '0580', name: 'Mathematics', board: 'Cambridge IGCSE', boardKey: 'caie' },
    { code: '0500', name: 'First Language English', board: 'Cambridge IGCSE', boardKey: 'caie' },
    { code: '4PH1', name: 'Physics', board: 'Edexcel IGCSE', boardKey: 'edexcel' },
    { code: '4CH1', name: 'Chemistry', board: 'Edexcel IGCSE', boardKey: 'edexcel' },
    { code: '4BI1', name: 'Biology', board: 'Edexcel IGCSE', boardKey: 'edexcel' },
    { code: '4MA1', name: 'Mathematics A', board: 'Edexcel IGCSE', boardKey: 'edexcel' },
    { code: '4EA1', name: 'English Language A', board: 'Edexcel IGCSE', boardKey: 'edexcel' },
    { code: 'WPH', name: 'Physics', board: 'Edexcel IAL', boardKey: 'edexcel' },
    { code: 'WCH', name: 'Chemistry', board: 'Edexcel IAL', boardKey: 'edexcel' },
    { code: 'WBI', name: 'Biology', board: 'Edexcel IAL', boardKey: 'edexcel' },
    { code: 'WMA', name: 'Mathematics', board: 'Edexcel IAL', boardKey: 'edexcel' },
    { code: '9201', name: 'Chemistry', board: 'Oxford AQA IGCSE', boardKey: 'oxford-aqa' },
    { code: '9202', name: 'Biology', board: 'Oxford AQA IGCSE', boardKey: 'oxford-aqa' },
    { code: '9203', name: 'Physics', board: 'Oxford AQA IGCSE', boardKey: 'oxford-aqa' },
    { code: '9260', name: 'Mathematics', board: 'Oxford AQA IGCSE', boardKey: 'oxford-aqa' }
  ];

  if (input && results) {
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        results.innerHTML = '';
        return;
      }

      const matches = subjects.filter(s =>
        s.code.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.board.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        results.innerHTML = '<p style="color:var(--text-muted);padding:12px 0">No matching subjects</p>';
        return;
      }

      results.innerHTML = matches.map(s =>
        `<a href="/subject.html?code=${encodeURIComponent(s.code)}" class="search-result">
          <strong>${escapeHtml(s.code)}</strong> — ${escapeHtml(s.name)}
          <span style="color:var(--text-muted);font-size:0.8rem">${escapeHtml(s.board)}</span>
        </a>`
      ).join('');
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        const raw = input.value.trim();
        const code = raw.split('/')[0].toUpperCase();
        window.location.href = `/subject.html?code=${encodeURIComponent(code)}`;
      }
    });
  }

  const pills = document.querySelectorAll('.pill[data-board]');
  const cards = document.querySelectorAll('.board-card[data-board]');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.board;
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.board === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});
