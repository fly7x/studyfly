/**
 * StudyFly interactive instruments (Stage 7.1)
 * Ruler, protractor, compass – PDF-space overlays.
 */

export function placeInstrument(pageData, pageNum, type, opts = {}) {
  const pd = pageData.get(pageNum);
  if (!pd?.wrap) return null;
  if (!pd.instruments) pd.instruments = [];

  const cx = pd.pdfW * 0.35;
  const cy = pd.pdfH * 0.3;
  let inst;
  if (type === "ruler") {
    inst = { id: Date.now(), type: "ruler", x: cx, y: cy, length: Math.min(pd.pdfW * 0.5, 280), angle: 0, unit: opts.unit || "px" };
  } else if (type === "protractor") {
    inst = { id: Date.now(), type: "protractor", x: cx, y: cy + 40, radius: 90, angle: 0 };
  } else if (type === "compass") {
    inst = { id: Date.now(), type: "compass", x: cx, y: cy, radius: 60 };
  } else return null;

  pd.instruments.push(inst);
  renderInstruments(pageData, pageNum, opts);
  return inst;
}

export function renderInstruments(pageData, pageNum, opts = {}) {
  const pd = pageData.get(pageNum);
  if (!pd?.wrap) return;
  pd.wrap.querySelectorAll(".instrument").forEach(n => n.remove());
  (pd.instruments || []).forEach(inst => {
    if (inst.type === "ruler") renderRuler(pd, pageNum, inst, pageData, opts);
    else if (inst.type === "protractor") renderProtractor(pd, pageNum, inst, pageData, opts);
    else if (inst.type === "compass") renderCompass(pd, pageNum, inst, pageData, opts);
  });
}

function renderRuler(pd, pageNum, inst, pageData, opts) {
  const el = document.createElement("div");
  el.className = "instrument instrument-ruler";
  const screenLen = (inst.length / pd.pdfW) * pd.wrap.clientWidth;
  el.style.width = screenLen + "px";
  el.style.left = (inst.x / pd.pdfW * 100) + "%";
  el.style.top = (inst.y / pd.pdfH * 100) + "%";
  el.style.transformOrigin = "0 50%";
  el.style.transform = `rotate(${inst.angle}deg)`;

  for (let d = 0; d <= inst.length; d += 20) {
    const tick = document.createElement("div");
    tick.className = "tick";
    tick.style.left = (d / inst.length * 100) + "%";
    tick.style.height = d % 100 === 0 ? "14px" : "8px";
    el.appendChild(tick);
    if (d % 100 === 0) {
      const lab = document.createElement("div");
      lab.className = "label";
      lab.style.left = (d / inst.length * 100) + "%";
      lab.textContent = Math.round(d);
      el.appendChild(lab);
    }
  }
  const readout = document.createElement("div");
  readout.className = "instrument-readout";
  readout.textContent = Math.round(inst.length) + " " + (inst.unit || "px");
  el.appendChild(readout);

  const h2 = document.createElement("div");
  h2.className = "instrument-handle";
  h2.style.left = "100%"; h2.style.top = "50%";
  el.appendChild(h2);

  makeDrag(el, pd, pageNum, inst, pageData, opts);
  makeRulerResize(h2, pd, pageNum, inst, pageData, opts);
  el.addEventListener("dblclick", () => removeInst(pageData, pageNum, inst.id, opts));
  pd.wrap.appendChild(el);
}

function renderProtractor(pd, pageNum, inst, pageData, opts) {
  const el = document.createElement("div");
  el.className = "instrument instrument-protractor";
  const screenR = (inst.radius / pd.pdfW) * pd.wrap.clientWidth;
  el.style.width = (screenR * 2) + "px";
  el.style.height = screenR + "px";
  el.style.left = ((inst.x - inst.radius) / pd.pdfW * 100) + "%";
  el.style.top = ((inst.y - inst.radius) / pd.pdfH * 100) + "%";
  el.style.transformOrigin = "50% 100%";
  el.style.transform = `rotate(${inst.angle}deg)`;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "100%"); svg.setAttribute("height", "100%");
  svg.setAttribute("viewBox", "0 0 200 100");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M 10 100 A 90 90 0 0 1 190 100");
  path.setAttribute("fill", "rgba(255,255,255,0.88)");
  path.setAttribute("stroke", "#333"); path.setAttribute("stroke-width", "1.5");
  svg.appendChild(path);
  for (let deg = 0; deg <= 180; deg += 10) {
    const rad = (deg * Math.PI) / 180;
    const x1 = 100 - 90 * Math.cos(rad), y1 = 100 - 90 * Math.sin(rad);
    const len = deg % 30 === 0 ? 12 : 7;
    const x2 = 100 - (90 - len) * Math.cos(rad), y2 = 100 - (90 - len) * Math.sin(rad);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x1); line.setAttribute("y1", y1);
    line.setAttribute("x2", x2); line.setAttribute("y2", y2);
    line.setAttribute("stroke", "#333"); line.setAttribute("stroke-width", "1");
    svg.appendChild(line);
    if (deg % 30 === 0) {
      const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
      t.setAttribute("x", 100 - 68 * Math.cos(rad));
      t.setAttribute("y", 100 - 68 * Math.sin(rad));
      t.setAttribute("text-anchor", "middle"); t.setAttribute("dominant-baseline", "middle");
      t.setAttribute("font-size", "8"); t.setAttribute("fill", "#111");
      t.textContent = String(deg);
      svg.appendChild(t);
    }
  }
  el.appendChild(svg);
  const readout = document.createElement("div");
  readout.className = "instrument-readout";
  readout.textContent = Math.round(inst.angle) + "°";
  el.appendChild(readout);
  const rh = document.createElement("div");
  rh.className = "instrument-handle";
  rh.style.left = "100%"; rh.style.top = "100%";
  el.appendChild(rh);
  makeDrag(el, pd, pageNum, inst, pageData, opts);
  makeRotate(rh, pd, pageNum, inst, pageData, opts, readout);
  el.addEventListener("dblclick", () => removeInst(pageData, pageNum, inst.id, opts));
  pd.wrap.appendChild(el);
}

function renderCompass(pd, pageNum, inst, pageData, opts) {
  const el = document.createElement("div");
  el.className = "instrument instrument-compass";
  el.style.left = (inst.x / pd.pdfW * 100) + "%";
  el.style.top = (inst.y / pd.pdfH * 100) + "%";
  el.style.width = "0"; el.style.height = "0";
  const screenR = (inst.radius / pd.pdfW) * pd.wrap.clientWidth;
  const ring = document.createElement("div");
  ring.style.cssText = `position:absolute;left:0;top:0;transform:translate(-50%,-50%);width:${screenR*2}px;height:${screenR*2}px;border:1.5px dashed var(--accent);border-radius:50%;pointer-events:none`;
  el.appendChild(ring);
  const center = document.createElement("div");
  center.className = "instrument-handle";
  center.style.left = "0"; center.style.top = "0";
  el.appendChild(center);
  const rh = document.createElement("div");
  rh.className = "instrument-handle";
  rh.style.left = screenR + "px"; rh.style.top = "0";
  el.appendChild(rh);
  const readout = document.createElement("div");
  readout.className = "instrument-readout";
  readout.style.top = "-28px";
  readout.textContent = "r=" + Math.round(inst.radius);
  el.appendChild(readout);
  makeDrag(center, pd, pageNum, inst, pageData, opts, el);
  makeCompassRadius(rh, pd, pageNum, inst, pageData, opts);
  el.addEventListener("dblclick", (e) => {
    e.stopPropagation();
    if (opts.onCommitCircle) opts.onCommitCircle(pageNum, inst);
  });
  pd.wrap.appendChild(el);
}

function removeInst(pageData, pageNum, id, opts) {
  const pd = pageData.get(pageNum);
  if (!pd) return;
  pd.instruments = (pd.instruments || []).filter(i => i.id !== id);
  renderInstruments(pageData, pageNum, opts);
  if (opts.onChange) opts.onChange(pageNum);
}

function makeDrag(handle, pd, pageNum, inst, pageData, opts) {
  let drag = null;
  handle.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    drag = { ox: e.clientX, oy: e.clientY, ix: inst.x, iy: inst.y };
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const rect = pd.drawCanvas.getBoundingClientRect();
    inst.x = drag.ix + ((e.clientX - drag.ox) / rect.width) * pd.pdfW;
    inst.y = drag.iy + ((e.clientY - drag.oy) / rect.height) * pd.pdfH;
    renderInstruments(pageData, pageNum, opts);
  });
  handle.addEventListener("pointerup", () => { if (drag) { drag = null; if (opts.onChange) opts.onChange(pageNum); } });
}

function makeRulerResize(handle, pd, pageNum, inst, pageData, opts) {
  let drag = null;
  handle.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    drag = true; handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const rect = pd.drawCanvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * pd.pdfW;
    const py = ((e.clientY - rect.top) / rect.height) * pd.pdfH;
    inst.length = Math.max(40, Math.hypot(px - inst.x, py - inst.y));
    inst.angle = Math.atan2(py - inst.y, px - inst.x) * 180 / Math.PI;
    renderInstruments(pageData, pageNum, opts);
  });
  handle.addEventListener("pointerup", () => { if (drag) { drag = null; if (opts.onChange) opts.onChange(pageNum); } });
}

function makeRotate(handle, pd, pageNum, inst, pageData, opts, readout) {
  let drag = null;
  handle.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    drag = true; handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const rect = pd.drawCanvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * pd.pdfW;
    const py = ((e.clientY - rect.top) / rect.height) * pd.pdfH;
    inst.angle = Math.atan2(py - inst.y, px - inst.x) * 180 / Math.PI;
    if (readout) readout.textContent = Math.round(inst.angle) + "°";
    renderInstruments(pageData, pageNum, opts);
  });
  handle.addEventListener("pointerup", () => { if (drag) { drag = null; if (opts.onChange) opts.onChange(pageNum); } });
}

function makeCompassRadius(handle, pd, pageNum, inst, pageData, opts) {
  let drag = null;
  handle.addEventListener("pointerdown", (e) => {
    e.preventDefault(); e.stopPropagation();
    drag = true; handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const rect = pd.drawCanvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * pd.pdfW;
    const py = ((e.clientY - rect.top) / rect.height) * pd.pdfH;
    inst.radius = Math.max(10, Math.hypot(px - inst.x, py - inst.y));
    renderInstruments(pageData, pageNum, opts);
  });
  handle.addEventListener("pointerup", () => { if (drag) { drag = null; if (opts.onChange) opts.onChange(pageNum); } });
}
