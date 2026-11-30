document.addEventListener('DOMContentLoaded', () => {
  const searchBtn = document.getElementById('search-btn');
  const overlay = document.getElementById('search-overlay');
  const closeBtn = document.getElementById('close-search');
  const input = document.getElementById('global-search');
  const results = document.getElementById('search-results');

  if (searchBtn && overlay) {
    searchBtn.addEventListener('click', () => {
      overlay.classList.remove('hidden');
      setTimeout(() => input?.focus(), 50);
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => overlay.classList.add('hidden'));
  }
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  }

  // Simple mock search
  const subjects = [
    { code: '9702', name: 'Physics', board: 'Cambridge AS & A Level' },
    { code: '9701', name: 'Chemistry', board: 'Cambridge AS & A Level' },
    { code: '9700', name: 'Biology', board: 'Cambridge AS & A Level' },
    { code: '9709', name: 'Mathematics', board: 'Cambridge AS & A Level' },
    { code: '0625', name: 'Physics', board: 'Cambridge IGCSE' },
    { code: '0610', name: 'Biology', board: 'Cambridge IGCSE' },
    { code: '0620', name: 'Chemistry', board: 'Cambridge IGCSE' },
    { code: '0580', name: 'Mathematics', board: 'Cambridge IGCSE' },
    { code: '4PH1', name: 'Physics', board: 'Edexcel International GCSE' },
    { code: '4CH1', name: 'Chemistry', board: 'Edexcel International GCSE' },
    { code: '4BI1', name: 'Biology', board: 'Edexcel International GCSE' },
    { code: 'WPH', name: 'Physics', board: 'Edexcel International A Level' },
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
      results.innerHTML = matches.map(s => `
        <a href="/subject.html?code=${s.code}" class="search-result">
          <strong>${s.code}</strong> — ${s.name}
          <span style="color:var(--text-muted);font-size:0.8rem">${s.board}</span>
        </a>
      `).join('') || '<p style="color:var(--text-muted);padding:12px">No matches. Try a syllabus code.</p>';
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.includes('/')) {
        // Simulate flying to a paper
        window.location.href = `/viewer.html?code=${encodeURIComponent(input.value.trim())}`;
      }
    });
  }
});
