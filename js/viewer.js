/**
 * StudyFly Viewer + Annotation Engine (Stages 6–9)
 */
import * as pdfjsLib from "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs";
import { placeInstrument, renderInstruments } from "./instruments.js";
import { escapeHtml, safeHttpUrl, isLikelyPdf, safeStorageSet, safeStorageGet } from "./safe.js";

pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs";

const STORAGE_VERSION = 1;
const STORAGE_PREFIX = "studyfly-ann-v" + STORAGE_VERSION + ":";

const els = {
  title: document.getElementById("paper-title"),
  body: document.getElementById("viewer-body"),
  pages: document.getElementById("pdf-pages"),
  statusEmpty: document.getElementById("status-empty"),
  statusLoading: document.getElementById("status-loading"),
  statusError: document.getElementById("status-error"),
  errorMessage: document.getElementById("error-message"),
  pageInfo: document.getElementById("page-info"),
  btnBack: document.getElementById("btn-back"),
  btnUpload: document.getElementById("btn-upload"),
  btnUploadMain: document.getElementById("btn-upload-main"),
  btnUploadError: document.getElementById("btn-upload-error"),
  btnRetry: document.getElementById("btn-retry"),
  btnExternal: document.getElementById("btn-external"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnZoomIn: document.getElementById("btn-zoom-in"),
  btnZoomOut: document.getElementById("btn-zoom-out"),
  btnFit: document.getElementById("btn-fit"),
  btnFullscreen: document.getElementById("btn-fullscreen"),
  fileInput: document.getElementById("file-input")
};

let pdfDoc = null, currentPage = 1, totalPages = 0, scale = 1.15, fitMode = false;
let lastSource = null, renderToken = 0, paperKey = "untitled";
let tool = "pen", color = "#22d3ee", strokeWidth = 2.5, rulerUnit = "px";
let isDrawing = false, startPt = null, currentStroke = null;
let history = [], historyIndex = -1;
const pageData = new Map();

function showStatus(which) {
  els.statusEmpty?.classList.toggle("hidden", which !== "empty");
  els.statusLoading?.classList.toggle("hidden", which !== "loading");
  els.statusError?.classList.toggle("hidden", which !== "error");
  if (which === "empty" || which === "error" || which === "loading") els.pages.innerHTML = "";
}
function setTitle(text) {
  els.title.textContent = text || "Open a paper";
  document.title = text ? `${text} · Study Fly` : "Viewer · Study Fly";
}
function storageKey() { return STORAGE_PREFIX + paperKey; }

function saveAnnotations() {
  const payload = { v: STORAGE_VERSION, paperKey, pages: {} };
  pageData.forEach((data, page) => {
    payload.pages[page] = { strokes: data.strokes, notes: data.notes, instruments: data.instruments || [] };
  });
  const ok = safeStorageSet(storageKey(), JSON.stringify(payload));
  if (!ok) console.warn("Could not save annotations (storage full or unavailable)");
}

function loadAnnotations() {
  try {
    const raw = safeStorageGet(storageKey());
    if (!raw) return;
    const payload = JSON.parse(raw);
    if (payload.v !== STORAGE_VERSION) return;
    Object.entries(payload.pages || {}).forEach(([page, data]) => {
      const p = parseInt(page, 10);
      if (!pageData.has(p)) pageData.set(p, { strokes: [], notes: [], instruments: [], pdfW: 0, pdfH: 0 });
      const pd = pageData.get(p);
      pd.strokes = data.strokes || [];
      pd.notes = data.notes || [];
      pd.instruments = data.instruments || [];
    });
  } catch (e) { console.warn(e); }
}

function pushHistory(page, before, after) {
  history = history.slice(0, historyIndex + 1);
  history.push({ page, before: structuredClone(before), after: structuredClone(after) });
  historyIndex = history.length - 1;
  if (history.length > 80) { history.shift(); historyIndex--; }
}

function snapshot(pd) {
  return { strokes: structuredClone(pd.strokes), notes: structuredClone(pd.notes), instruments: structuredClone(pd.instruments || []) };
}

function undo() {
  if (historyIndex < 0) return;
  const h = history[historyIndex];
  const pd = pageData.get(h.page);
  if (pd) {
    pd.strokes = structuredClone(h.before.strokes);
    pd.notes = structuredClone(h.before.notes);
    pd.instruments = structuredClone(h.before.instruments || []);
    redrawPage(h.page);
    renderInstruments(pageData, h.page, instrumentOpts());
    saveAnnotations();
  }
  historyIndex--;
}

function redo() {
  if (historyIndex >= history.length - 1) return;
  historyIndex++;
  const h = history[historyIndex];
  const pd = pageData.get(h.page);
  if (pd) {
    pd.strokes = structuredClone(h.after.strokes);
    pd.notes = structuredClone(h.after.notes);
    pd.instruments = structuredClone(h.after.instruments || []);
    redrawPage(h.page);
    renderInstruments(pageData, h.page, instrumentOpts());
    saveAnnotations();
  }
}

function instrumentOpts() {
  return {
    unit: rulerUnit,
    onChange: () => saveAnnotations(),
    onCommitCircle: (pageNum, inst) => {
      const pd = pageData.get(pageNum);
      if (!pd) return;
      const before = snapshot(pd);
      pd.strokes.push({
        tool: "circle", type: "circle", color, width: strokeWidth,
        points: [{ x: inst.x, y: inst.y }, { x: inst.x + inst.radius, y: inst.y }]
      });
      pd.instruments = (pd.instruments || []).filter(i => i.id !== inst.id);
      pushHistory(pageNum, before, snapshot(pd));
      redrawPage(pageNum);
      renderInstruments(pageData, pageNum, instrumentOpts());
      saveAnnotations();
    }
  };
}

function clientToPage(pageNum, clientX, clientY) {
  const pd = pageData.get(pageNum);
  if (!pd?.drawCanvas) return null;
  const rect = pd.drawCanvas.getBoundingClientRect();
  return { x: ((clientX - rect.left) / rect.width) * pd.pdfW, y: ((clientY - rect.top) / rect.height) * pd.pdfH };
}

function redrawPage(pageNum) {
  const pd = pageData.get(pageNum);
  if (!pd?.drawCtx) return;
  const ctx = pd.drawCtx, canvas = pd.drawCanvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(canvas.width / pd.pdfW, 0, 0, canvas.height / pd.pdfH, 0, 0);

  pd.strokes.forEach(stroke => {
    if (!stroke.points?.length) return;
    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (stroke.tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = stroke.width * 3;
      ctx.strokeStyle = "rgba(0,0,0,1)";
    } else if (stroke.tool === "highlighter") {
      ctx.globalCompositeOperation = "multiply";
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width * 4;
      ctx.globalAlpha = 0.35;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
      ctx.globalAlpha = 1;
    }
    if (stroke.type === "line" || stroke.type === "arrow") {
      const a = stroke.points[0], b = stroke.points[stroke.points.length - 1];
      ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      if (stroke.type === "arrow") {
        const ang = Math.atan2(b.y - a.y, b.x - a.x);
        const head = 12 * (stroke.width / 2);
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x - head * Math.cos(ang - 0.4), b.y - head * Math.sin(ang - 0.4));
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x - head * Math.cos(ang + 0.4), b.y - head * Math.sin(ang + 0.4));
        ctx.stroke();
      }
    } else if (stroke.type === "rect") {
      const a = stroke.points[0], b = stroke.points[stroke.points.length - 1];
      ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
    } else if (stroke.type === "circle") {
      const a = stroke.points[0], b = stroke.points[stroke.points.length - 1];
      ctx.beginPath();
      ctx.arc(a.x, a.y, Math.hypot(b.x - a.x, b.y - a.y), 0, Math.PI * 2);
      ctx.stroke();
    } else if (stroke.type === "text" && stroke.text) {
      ctx.fillStyle = stroke.color;
      ctx.font = `${Math.max(12, stroke.width * 6)}px Inter, sans-serif`;
      ctx.fillText(stroke.text, stroke.points[0].x, stroke.points[0].y);
    } else {
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  });
  renderNotes(pageNum);
}

function renderNotes(pageNum) {
  const pd = pageData.get(pageNum);
  if (!pd?.wrap) return;
  pd.wrap.querySelectorAll(".sticky-note").forEach(n => n.remove());
  pd.notes.forEach((note, idx) => {
    const el = document.createElement("div");
    el.className = "sticky-note";
    el.style.left = (note.x / pd.pdfW * 100) + "%";
    el.style.top = (note.y / pd.pdfH * 100) + "%";
    const ta = document.createElement("textarea");
    ta.value = note.text || "";
    ta.placeholder = "Note…";
    ta.addEventListener("change", () => {
      const before = snapshot(pd);
      note.text = ta.value;
      pushHistory(pageNum, before, snapshot(pd));
      saveAnnotations();
    });
    ta.addEventListener("pointerdown", e => e.stopPropagation());
    const del = document.createElement("button");
    del.type = "button"; del.className = "sticky-del"; del.textContent = "×";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      const before = snapshot(pd);
      pd.notes.splice(idx, 1);
      pushHistory(pageNum, before, snapshot(pd));
      redrawPage(pageNum);
      saveAnnotations();
    });
    el.appendChild(del); el.appendChild(ta); pd.wrap.appendChild(el);
    let drag = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.target === ta || e.target === del) return;
      e.preventDefault(); e.stopPropagation();
      drag = { ox: e.clientX, oy: e.clientY, nx: note.x, ny: note.y };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const rect = pd.drawCanvas.getBoundingClientRect();
      note.x = Math.max(0, Math.min(pd.pdfW - 40, drag.nx + ((e.clientX - drag.ox) / rect.width) * pd.pdfW));
      note.y = Math.max(0, Math.min(pd.pdfH - 40, drag.ny + ((e.clientY - drag.oy) / rect.height) * pd.pdfH));
      el.style.left = (note.x / pd.pdfW * 100) + "%";
      el.style.top = (note.y / pd.pdfH * 100) + "%";
    });
    el.addEventListener("pointerup", () => { if (drag) { saveAnnotations(); drag = null; } });
  });
}

function bindPageEvents(pageNum) {
  const pd = pageData.get(pageNum);
  if (!pd?.drawCanvas) return;
  const canvas = pd.drawCanvas;

  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const pt = clientToPage(pageNum, e.clientX, e.clientY);
    if (!pt) return;

    if (tool === "sticky") {
      const before = snapshot(pd);
      pd.notes.push({ x: pt.x, y: pt.y, text: "" });
      pushHistory(pageNum, before, snapshot(pd));
      redrawPage(pageNum); saveAnnotations(); return;
    }
    if (tool === "text") {
      const text = prompt("Enter text:");
      if (text) {
        const before = snapshot(pd);
        pd.strokes.push({ tool: "text", type: "text", color, width: strokeWidth, points: [pt], text: String(text).slice(0, 500) });
        pushHistory(pageNum, before, snapshot(pd));
        redrawPage(pageNum); saveAnnotations();
      }
      return;
    }
    if (tool === "ruler" || tool === "protractor" || tool === "compass") return;

    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    isDrawing = true; startPt = pt;
    currentStroke = {
      tool, type: ["line", "rect", "circle", "arrow"].includes(tool) ? tool : "path",
      color: tool === "eraser" ? "#000" : color, width: strokeWidth, points: [pt]
    };
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing || !currentStroke) return;
    e.preventDefault();
    const pt = clientToPage(pageNum, e.clientX, e.clientY);
    if (!pt) return;
    if (currentStroke.type === "path") currentStroke.points.push(pt);
    else currentStroke.points = [startPt, pt];
    pd.strokes.push(currentStroke); redrawPage(pageNum); pd.strokes.pop();
  });

  const endDraw = (e) => {
    if (!isDrawing || !currentStroke) return;
    isDrawing = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    const before = snapshot(pd);
    if (currentStroke.type === "path" && currentStroke.points.length < 2) { currentStroke = null; return; }
    pd.strokes.push(currentStroke);
    pushHistory(pageNum, before, snapshot(pd));
    currentStroke = null; redrawPage(pageNum); saveAnnotations();
  };
  canvas.addEventListener("pointerup", endDraw);
  canvas.addEventListener("pointercancel", endDraw);
}

function destroyPdf() {
  if (pdfDoc) {
    try { pdfDoc.destroy(); } catch (_) {}
    pdfDoc = null;
  }
  pageData.clear();
  history = [];
  historyIndex = -1;
  if (els.pages) els.pages.innerHTML = "";
  totalPages = 0;
  currentPage = 1;
}

async function loadFromUrl(url, title = "Paper") {
  const safe = safeHttpUrl(url);
  if (!safe) {
    showStatus("error");
    if (els.errorMessage) els.errorMessage.textContent = "Invalid or unsafe URL.";
    return;
  }
  url = safe;
  destroyPdf();
  lastSource = { type: "url", value: url, title };
  paperKey = "url:" + btoa(unescape(encodeURIComponent(url))).slice(0, 48);
  setTitle(title); showStatus("loading");
  try {
    pdfDoc = await pdfjsLib.getDocument({ url, withCredentials: false }).promise;
    totalPages = pdfDoc.numPages; currentPage = 1;
    loadAnnotations(); await renderAllPages(); showStatus(null); updatePageInfo();
  } catch (err) {
    pdfDoc = null; showStatus("error");
    els.errorMessage.textContent = "This source blocked loading or the file is missing.";
    if (url) { els.btnExternal.href = url; els.btnExternal.rel = "noopener noreferrer"; els.btnExternal.style.display = "inline-flex"; }
  }
}

async function loadFromFile(file) {
  if (!(await isLikelyPdf(file))) {
    showStatus("error");
    if (els.errorMessage) els.errorMessage.textContent = "Please choose a valid PDF file (max 80 MB).";
    return;
  }
  destroyPdf();
  lastSource = { type: "file", value: file, title: file.name };
  paperKey = "file:" + file.name + ":" + file.size;
  setTitle(file.name.replace(/\.pdf$/i, "")); showStatus("loading");
  try {
    const buffer = await file.arrayBuffer();
    pdfDoc = await pdfjsLib.getDocument({ data: buffer }).promise;
    totalPages = pdfDoc.numPages; currentPage = 1;
    loadAnnotations(); await renderAllPages(); showStatus(null); updatePageInfo();
  } catch (err) {
    pdfDoc = null; showStatus("error");
    els.errorMessage.textContent = "That file is not a valid PDF or could not be read.";
    els.btnExternal.style.display = "none";
  }
}

async function renderAllPages() {
  if (!pdfDoc) return;
  const token = ++renderToken;
  els.pages.innerHTML = "";
  let renderScale = scale;
  if (fitMode) {
    const page1 = await pdfDoc.getPage(1);
    const vp = page1.getViewport({ scale: 1 });
    renderScale = Math.min(els.body.clientWidth - 32, 900) / vp.width;
  }
  for (let i = 1; i <= totalPages; i++) {
    if (token !== renderToken) return;
    const page = await pdfDoc.getPage(i);
    const viewport = page.getViewport({ scale: renderScale });
    const pdfW = viewport.width / renderScale, pdfH = viewport.height / renderScale;
    const wrap = document.createElement("div");
    wrap.className = "pdf-page"; wrap.dataset.page = i;
    wrap.style.position = "relative"; wrap.style.width = viewport.width + "px";

    const pdfCanvas = document.createElement("canvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pdfCanvas.width = Math.floor(viewport.width * dpr);
    pdfCanvas.height = Math.floor(viewport.height * dpr);
    pdfCanvas.style.width = viewport.width + "px";
    pdfCanvas.style.height = viewport.height + "px";
    pdfCanvas.style.display = "block";
    const pdfCtx = pdfCanvas.getContext("2d");
    pdfCtx.scale(dpr, dpr);
    await page.render({ canvasContext: pdfCtx, viewport }).promise;

    const drawCanvas = document.createElement("canvas");
    drawCanvas.width = pdfCanvas.width; drawCanvas.height = pdfCanvas.height;
    drawCanvas.style.width = pdfCanvas.style.width; drawCanvas.style.height = pdfCanvas.style.height;
    drawCanvas.style.position = "absolute"; drawCanvas.style.left = "0"; drawCanvas.style.top = "0";
    drawCanvas.style.touchAction = "none"; drawCanvas.className = "draw-canvas";

    wrap.appendChild(pdfCanvas); wrap.appendChild(drawCanvas); els.pages.appendChild(wrap);

    if (!pageData.has(i)) pageData.set(i, { strokes: [], notes: [], instruments: [], pdfW, pdfH });
    const pd = pageData.get(i);
    pd.pdfW = pdfW; pd.pdfH = pdfH;
    pd.drawCanvas = drawCanvas; pd.drawCtx = drawCanvas.getContext("2d");
    pd.wrap = wrap; pd.scale = renderScale;
    if (!pd.instruments) pd.instruments = [];

    bindPageEvents(i); redrawPage(i);
    renderInstruments(pageData, i, instrumentOpts());
  }
}

function updatePageInfo() {
  if (els.pageInfo) els.pageInfo.textContent = pdfDoc ? `${currentPage} / ${totalPages}` : "– / –";
}
function scrollToPage(n) {
  const el = els.pages.querySelector(`[data-page="${n}"]`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  currentPage = n; updatePageInfo();
}

function setTool(t) {
  tool = t;
  document.querySelectorAll("[data-tool]").forEach(btn => btn.classList.toggle("active", btn.dataset.tool === t));
  if (t === "ruler" || t === "protractor" || t === "compass") {
    const pd = pageData.get(currentPage);
    if (!pd) return;
    const before = snapshot(pd);
    placeInstrument(pageData, currentPage, t, instrumentOpts());
    pushHistory(currentPage, before, snapshot(pd));
    saveAnnotations();
  }
}

function wireToolbar() {
  document.querySelectorAll("[data-tool]").forEach(btn => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.tool;
      if (t === "undo") { undo(); return; }
      if (t === "redo") { redo(); return; }
      if (t === "clear") {
        const pd = pageData.get(currentPage);
        if (!pd || !confirm("Clear all annotations on this page?")) return;
        const before = snapshot(pd);
        pd.strokes = []; pd.notes = [];
        pushHistory(currentPage, before, snapshot(pd));
        redrawPage(currentPage); saveAnnotations(); return;
      }
      setTool(t);
    });
  });
  document.querySelectorAll("[data-color]").forEach(btn => {
    btn.addEventListener("click", () => {
      color = btn.dataset.color;
      document.querySelectorAll("[data-color]").forEach(b => b.classList.toggle("active", b.dataset.color === color));
    });
  });
  const widthSlider = document.getElementById("stroke-width");
  if (widthSlider) widthSlider.addEventListener("input", () => { strokeWidth = parseFloat(widthSlider.value) || 2.5; });
  const unitSel = document.getElementById("unit-select");
  if (unitSel) unitSel.addEventListener("change", () => { rulerUnit = unitSel.value; });
}

els.btnBack?.addEventListener("click", () => history.back());
function triggerUpload() { els.fileInput.value = ""; els.fileInput.click(); }
els.btnUpload?.addEventListener("click", triggerUpload);
els.btnUploadMain?.addEventListener("click", triggerUpload);
els.btnUploadError?.addEventListener("click", triggerUpload);
els.fileInput?.addEventListener("change", () => { const f = els.fileInput.files?.[0]; if (f) loadFromFile(f); });
els.btnRetry?.addEventListener("click", () => {
  if (!lastSource) { showStatus("empty"); return; }
  if (lastSource.type === "url") loadFromUrl(lastSource.value, lastSource.title);
  else if (lastSource.type === "file") loadFromFile(lastSource.value);
});
els.btnPrev?.addEventListener("click", () => { if (currentPage > 1) scrollToPage(currentPage - 1); });
els.btnNext?.addEventListener("click", () => { if (currentPage < totalPages) scrollToPage(currentPage + 1); });
els.btnZoomIn?.addEventListener("click", async () => {
  fitMode = false; scale = Math.min(scale + 0.2, 3);
  if (pdfDoc) { showStatus("loading"); await renderAllPages(); showStatus(null); }
});
els.btnZoomOut?.addEventListener("click", async () => {
  fitMode = false; scale = Math.max(scale - 0.2, 0.5);
  if (pdfDoc) { showStatus("loading"); await renderAllPages(); showStatus(null); }
});
els.btnFit?.addEventListener("click", async () => {
  fitMode = true;
  if (pdfDoc) { showStatus("loading"); await renderAllPages(); showStatus(null); }
});
els.btnFullscreen?.addEventListener("click", () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});
els.body?.addEventListener("scroll", () => {
  if (!pdfDoc) return;
  const pages = [...els.pages.querySelectorAll(".pdf-page")];
  const mid = els.body.scrollTop + els.body.clientHeight / 3;
  for (const p of pages) {
    if (p.offsetTop <= mid && p.offsetTop + p.offsetHeight > mid) {
      currentPage = parseInt(p.dataset.page, 10); updatePageInfo(); break;
    }
  }
});
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT") return;
  if ((e.metaKey || e.ctrlKey) && e.key === "z" && !e.shiftKey) { e.preventDefault(); undo(); }
  if ((e.metaKey || e.ctrlKey) && (e.key === "y" || (e.key === "z" && e.shiftKey))) { e.preventDefault(); redo(); }
  if (e.key === "p" || e.key === "P") setTool("pen");
  if (e.key === "h" || e.key === "H") setTool("highlighter");
  if (e.key === "e" || e.key === "E") setTool("eraser");
  if (e.key === "l" || e.key === "L") setTool("line");
});

wireToolbar();
window.addEventListener("beforeunload", () => { try { saveAnnotations(); } catch (_) {} });
let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(async () => {
    if (pdfDoc && fitMode) await renderAllPages();
  }, 200);
});

(function init() {
  const params = new URLSearchParams(window.location.search);
  const url = params.get("url");
  const title = params.get("title") || params.get("code") || "Paper";
  const code = params.get("code");
  if (url) loadFromUrl(url, title || code || "Paper");
  else if (code) {
    paperKey = "code:" + code; setTitle(code); showStatus("empty");
    const h2 = els.statusEmpty?.querySelector("h2");
    const p = els.statusEmpty?.querySelector("p");
    if (h2) h2.textContent = code;
    if (p) p.textContent = "Upload the PDF for this paper to view and annotate it inside StudyFly.";
  } else showStatus("empty");
})();
