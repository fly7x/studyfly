/**
 * StudyFly Viewer – Stage 6
 * Real multi-page PDF loading with local file upload (primary),
 * public URL attempt, loading/error states, page nav, zoom, fit, fullscreen.
 * Architecture left ready for Stage 7 annotation.
 * Does NOT rehost copyrighted papers.
 */

import * as pdfjsLib from "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs";
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs";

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

let pdfDoc = null;
let currentPage = 1;
let totalPages = 0;
let scale = 1.2;
let fitMode = false;
let lastSource = null;
let renderToken = 0;

function showStatus(which) {
  els.statusEmpty.classList.toggle("hidden", which !== "empty");
  els.statusLoading.classList.toggle("hidden", which !== "loading");
  els.statusError.classList.toggle("hidden", which !== "error");
  if (which === "empty" || which === "error" || which === "loading") {
    els.pages.innerHTML = "";
  }
}

function setTitle(text) {
  els.title.textContent = text || "Open a paper";
  document.title = text ? `${text} · Study Fly` : "Viewer · Study Fly";
}

async function loadFromUrl(url, title = "Paper") {
  lastSource = { type: "url", value: url, title, externalUrl: url };
  setTitle(title);
  showStatus("loading");
  try {
    const loadingTask = pdfjsLib.getDocument({ url, withCredentials: false });
    pdfDoc = await loadingTask.promise;
    totalPages = pdfDoc.numPages;
    currentPage = 1;
    await renderAllPages();
    showStatus(null);
    updatePageInfo();
  } catch (err) {
    console.warn("PDF URL load failed:", err);
    pdfDoc = null;
    showStatus("error");
    const msg =
      err?.name === "UnexpectedResponseException" ||
      err?.message?.includes("CORS") ||
      err?.message?.includes("fetch")
        ? "This source blocked loading inside StudyFly (CORS or access restriction)."
        : "The file could not be loaded. It may be missing or not a valid PDF.";
    els.errorMessage.textContent = msg;
    if (url) {
      els.btnExternal.href = url;
      els.btnExternal.style.display = "inline-flex";
    } else {
      els.btnExternal.style.display = "none";
    }
  }
}

async function loadFromFile(file) {
  lastSource = { type: "file", value: file, title: file.name };
  setTitle(file.name.replace(/\.pdf$/i, ""));
  showStatus("loading");
  try {
    const buffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: buffer });
    pdfDoc = await loadingTask.promise;
    totalPages = pdfDoc.numPages;
    currentPage = 1;
    await renderAllPages();
    showStatus(null);
    updatePageInfo();
  } catch (err) {
    console.warn("Local PDF load failed:", err);
    pdfDoc = null;
    showStatus("error");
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
    const maxW = Math.min(els.body.clientWidth - 32, 900);
    renderScale = maxW / vp.width;
  }

  for (let i = 1; i <= totalPages; i++) {
    if (token !== renderToken) return;
    const page = await pdfDoc.getPage(i);
    const viewport = page.getViewport({ scale: renderScale });

    const wrap = document.createElement("div");
    wrap.className = "pdf-page";
    wrap.dataset.page = i;

    const canvas = document.createElement("canvas");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(viewport.width * dpr);
    canvas.height = Math.floor(viewport.height * dpr);
    canvas.style.width = `${viewport.width}px`;
    canvas.style.height = `${viewport.height}px`;

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    wrap.appendChild(canvas);
    els.pages.appendChild(wrap);

    await page.render({ canvasContext: ctx, viewport }).promise;
  }
}

function updatePageInfo() {
  els.pageInfo.textContent = pdfDoc ? `${currentPage} / ${totalPages}` : "– / –";
}

function scrollToPage(n) {
  const el = els.pages.querySelector(`[data-page="${n}"]`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  currentPage = n;
  updatePageInfo();
}

els.btnBack?.addEventListener("click", () => history.back());

function triggerUpload() {
  els.fileInput.value = "";
  els.fileInput.click();
}
els.btnUpload?.addEventListener("click", triggerUpload);
els.btnUploadMain?.addEventListener("click", triggerUpload);
els.btnUploadError?.addEventListener("click", triggerUpload);

els.fileInput?.addEventListener("change", () => {
  const file = els.fileInput.files?.[0];
  if (file) loadFromFile(file);
});

els.btnRetry?.addEventListener("click", () => {
  if (!lastSource) {
    showStatus("empty");
    return;
  }
  if (lastSource.type === "url") loadFromUrl(lastSource.value, lastSource.title);
  else if (lastSource.type === "file") loadFromFile(lastSource.value);
});

els.btnPrev?.addEventListener("click", () => {
  if (currentPage > 1) scrollToPage(currentPage - 1);
});
els.btnNext?.addEventListener("click", () => {
  if (currentPage < totalPages) scrollToPage(currentPage + 1);
});

els.btnZoomIn?.addEventListener("click", async () => {
  fitMode = false;
  scale = Math.min(scale + 0.2, 3);
  if (pdfDoc) {
    showStatus("loading");
    await renderAllPages();
    showStatus(null);
  }
});
els.btnZoomOut?.addEventListener("click", async () => {
  fitMode = false;
  scale = Math.max(scale - 0.2, 0.5);
  if (pdfDoc) {
    showStatus("loading");
    await renderAllPages();
    showStatus(null);
  }
});
els.btnFit?.addEventListener("click", async () => {
  fitMode = true;
  if (pdfDoc) {
    showStatus("loading");
    await renderAllPages();
    showStatus(null);
  }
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
      currentPage = parseInt(p.dataset.page, 10);
      updatePageInfo();
      break;
    }
  }
});

(function init() {
  const params = new URLSearchParams(window.location.search);
  const url = params.get("url");
  const title = params.get("title") || params.get("code") || "Paper";
  const code = params.get("code");

  if (url) {
    loadFromUrl(url, title || code || "Paper");
  } else if (code) {
    setTitle(code);
    showStatus("empty");
    els.statusEmpty.querySelector("h2").textContent = code;
    els.statusEmpty.querySelector("p").textContent =
      "No embeddable source is available for this paper inside StudyFly. Upload the PDF from your device, or open it from an external archive.";
  } else {
    showStatus("empty");
  }
})();
