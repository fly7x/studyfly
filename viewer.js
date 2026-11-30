import * as pdfjsLib from 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs';

pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';

const params = new URLSearchParams(window.location.search);
const paperCode = params.get('code') || '9702/42/M/J/23';
document.getElementById('paper-title').textContent = paperCode;

const pdfCanvas = document.getElementById('pdf-canvas');
const drawCanvas = document.getElementById('draw-canvas');
const ctx = drawCanvas.getContext('2d');
const wrap = document.getElementById('canvas-wrap');
const stylusStatus = document.getElementById('stylus-status');
const stickiesContainer = document.getElementById('stickies');

let currentTool = 'pen';
let isDrawing = false;
let lastX = 0, lastY = 0;
let strokes = []; // for undo/save
let currentStroke = null;
let showGrid = false;
let rulerStart = null;
let notesKey = `studyfly-notes-${paperCode}`;

// Resize canvases
function resize() {
  const rect = wrap.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  [pdfCanvas, drawCanvas].forEach(c => {
    c.width = rect.width * dpr;
    c.height = rect.height * dpr;
    c.style.width = rect.width + 'px';
    c.style.height = rect.height + 'px';
  });
  ctx.scale(dpr, dpr);
  redraw();
}
window.addEventListener('resize', resize);
resize();

// Load a sample PDF (public domain / demo). In production replace with real legal PDFs.
async function loadPdf() {
  // Using a simple public sample PDF for demo purposes
  const url = 'https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf';
  try {
    const pdf = await pdfjsLib.getDocument(url).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1.2 });
    const dpr = window.devicePixelRatio || 1;
    pdfCanvas.width = viewport.width * dpr;
    pdfCanvas.height = viewport.height * dpr;
    pdfCanvas.style.width = viewport.width + 'px';
    pdfCanvas.style.height = viewport.height + 'px';
    const pdfCtx = pdfCanvas.getContext('2d');
    pdfCtx.scale(dpr, dpr);
    await page.render({ canvasContext: pdfCtx, viewport }).promise;

    // Match draw canvas
    drawCanvas.width = pdfCanvas.width;
    drawCanvas.height = pdfCanvas.height;
    drawCanvas.style.width = pdfCanvas.style.width;
    drawCanvas.style.height = pdfCanvas.style.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    loadNotes();
  } catch (e) {
    console.warn('PDF load failed, using blank page', e);
    // Fallback blank paper look
    const pdfCtx = pdfCanvas.getContext('2d');
    pdfCtx.fillStyle = '#f8f8f8';
    pdfCtx.fillRect(0, 0, pdfCanvas.width, pdfCanvas.height);
    pdfCtx.fillStyle = '#333';
    pdfCtx.font = '16px Inter';
    pdfCtx.fillText(paperCode + ' — Demo page (add your own legal PDF)', 40, 60);
  }
}
loadPdf();

// Tool selection
document.querySelectorAll('.tool-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tool = btn.dataset.tool;
    if (tool === 'clear') {
      if (confirm('Clear all drawings on this page?')) {
        strokes = [];
        redraw();
        saveNotes();
      }
      return;
    }
    if (tool === 'grid') {
      showGrid = !showGrid;
      btn.classList.toggle('active', showGrid);
      redraw();
      return;
    }
    if (tool === 'sticky') {
      addSticky(80, 120);
      return;
    }
    document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTool = tool;
  });
});

// Pointer events with stylus detection
function getPos(e) {
  const rect = drawCanvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
    pressure: e.pressure || 0.5,
    type: e.pointerType
  };
}

drawCanvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const pos = getPos(e);

  // Stylus / pen detection
  if (e.pointerType === 'pen' || e.pointerType === 'stylus') {
    stylusStatus.classList.add('active');
    setTimeout(() => stylusStatus.classList.remove('active'), 2500);
  }

  // Ignore pure touch if we want strict palm rejection simulation
  // (real devices handle this better via OS)
  if (e.pointerType === 'touch' && currentTool !== 'sticky') {
    // soft ignore for demo – still allow but status shows
  }

  isDrawing = true;
  lastX = pos.x;
  lastY = pos.y;
  drawCanvas.setPointerCapture(e.pointerId);

  if (currentTool === 'ruler') {
    rulerStart = { x: pos.x, y: pos.y };
    return;
  }

  currentStroke = {
    tool: currentTool,
    color: currentTool === 'highlighter' ? 'rgba(34,211,238,0.35)' : (currentTool === 'eraser' ? null : '#22d3ee'),
    width: currentTool === 'highlighter' ? 18 : (currentTool === 'pen' ? 2.5 * (pos.pressure || 1) : 16),
    points: [{ x: pos.x, y: pos.y, p: pos.pressure }]
  };
});

drawCanvas.addEventListener('pointermove', (e) => {
  if (!isDrawing) return;
  e.preventDefault();
  const pos = getPos(e);

  if (currentTool === 'ruler' && rulerStart) {
    redraw();
    ctx.beginPath();
    ctx.moveTo(rulerStart.x, rulerStart.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    return;
  }

  if (!currentStroke) return;
  currentStroke.points.push({ x: pos.x, y: pos.y, p: pos.pressure });
  // live draw
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  if (currentTool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 20;
  } else {
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = currentStroke.color;
    ctx.lineWidth = currentStroke.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }
  ctx.stroke();
  lastX = pos.x;
  lastY = pos.y;
});

drawCanvas.addEventListener('pointerup', (e) => {
  if (!isDrawing) return;
  isDrawing = false;
  drawCanvas.releasePointerCapture(e.pointerId);

  if (currentTool === 'ruler' && rulerStart) {
    const pos = getPos(e);
    strokes.push({
      tool: 'ruler',
      color: '#22d3ee',
      width: 2,
      points: [rulerStart, { x: pos.x, y: pos.y }]
    });
    rulerStart = null;
    redraw();
    saveNotes();
    return;
  }

  if (currentStroke && currentStroke.points.length > 1) {
    strokes.push(currentStroke);
    saveNotes();
  }
  currentStroke = null;
});

drawCanvas.addEventListener('pointercancel', () => {
  isDrawing = false;
  currentStroke = null;
  rulerStart = null;
});

function redraw() {
  ctx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
  if (showGrid) {
    ctx.strokeStyle = 'rgba(34,211,238,0.12)';
    ctx.lineWidth = 1;
    const step = 24;
    for (let x = 0; x < drawCanvas.width; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, drawCanvas.height); ctx.stroke();
    }
    for (let y = 0; y < drawCanvas.height; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(drawCanvas.width, y); ctx.stroke();
    }
  }
  strokes.forEach(s => {
    if (s.tool === 'ruler') {
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      ctx.lineTo(s.points[1].x, s.points[1].y);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      return;
    }
    if (s.points.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (let i = 1; i < s.points.length; i++) {
      ctx.lineTo(s.points[i].x, s.points[i].y);
    }
    if (s.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 20;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
    ctx.stroke();
  });
  ctx.globalCompositeOperation = 'source-over';
}

// Sticky notes
function addSticky(x, y, text = '') {
  const el = document.createElement('div');
  el.className = 'sticky';
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.innerHTML = `<textarea placeholder="Type note…">${text}</textarea>`;
  stickiesContainer.appendChild(el);

  let dragging = false, ox = 0, oy = 0;
  el.addEventListener('pointerdown', (e) => {
    if (e.target.tagName === 'TEXTAREA') return;
    dragging = true;
    ox = e.clientX - el.offsetLeft;
    oy = e.clientY - el.offsetTop;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    el.style.left = (e.clientX - ox) + 'px';
    el.style.top = (e.clientY - oy) + 'px';
  });
  el.addEventListener('pointerup', () => { dragging = false; saveNotes(); });
  el.querySelector('textarea').addEventListener('input', saveNotes);
}

// Menu
const menuBtn = document.getElementById('menu-btn');
const menuPanel = document.getElementById('menu-panel');
menuBtn.addEventListener('click', () => menuPanel.classList.toggle('hidden'));

document.getElementById('save-notes').addEventListener('click', () => {
  saveNotes();
  menuPanel.classList.add('hidden');
  alert('Notes saved locally for this paper.');
});

document.getElementById('wipe-notes').addEventListener('click', () => {
  if (confirm('Wipe all notes and drawings for this paper?')) {
    strokes = [];
    stickiesContainer.innerHTML = '';
    localStorage.removeItem(notesKey);
    redraw();
  }
  menuPanel.classList.add('hidden');
});

document.getElementById('open-annotated').addEventListener('click', () => {
  // Simple: open current view in new tab (real implementation would composite PDF + drawings)
  window.open(window.location.href, '_blank');
  menuPanel.classList.add('hidden');
});

document.getElementById('export-json').addEventListener('click', () => {
  const data = {
    paper: paperCode,
    strokes,
    stickies: Array.from(stickiesContainer.children).map(el => ({
      x: el.style.left,
      y: el.style.top,
      text: el.querySelector('textarea').value
    }))
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `studyfly-notes-${paperCode.replace(/\//g, '-')}.json`;
  a.click();
  menuPanel.classList.add('hidden');
});

function saveNotes() {
  const data = {
    strokes,
    stickies: Array.from(stickiesContainer.children).map(el => ({
      x: parseInt(el.style.left) || 0,
      y: parseInt(el.style.top) || 0,
      text: el.querySelector('textarea')?.value || ''
    }))
  };
  localStorage.setItem(notesKey, JSON.stringify(data));
}

function loadNotes() {
  try {
    const raw = localStorage.getItem(notesKey);
    if (!raw) return;
    const data = JSON.parse(raw);
    strokes = data.strokes || [];
    (data.stickies || []).forEach(s => addSticky(s.x, s.y, s.text));
    redraw();
  } catch (e) {}
}

// Prevent scroll while drawing
wrap.addEventListener('touchmove', (e) => {
  if (isDrawing) e.preventDefault();
}, { passive: false });
