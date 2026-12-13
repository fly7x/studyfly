/* =====================================================================
   Liquid Glass behaviour (after bilalgursen/liquid-glass):
   - pointer-tracked specular highlight on floating glass only
   - travelling lens: the selection in nav / segmented controls /
     desk tabs slides as one body of glass with spring easing
   Press-swell and the glass material itself live in css/polish.css.
   ===================================================================== */
(function () {
  "use strict";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- specular highlight follows the pointer on floating glass ---- */
  var FLOATING =
    "header.site .wordmark,header.site nav.main,header.site .header-search," +
    "header.site .header-actions .btn,.mobile-nav,.desk-toolbar," +
    ".papers-search,.hero-search,.qual-filter,.seg-control,.filter-seg,.desk-tabs";
  var ticking = false, lastEvent = null;
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    lastEvent = e;
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (!lastEvent || !lastEvent.target.closest) return;
      var el = lastEvent.target.closest(FLOATING);
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      el.style.setProperty("--gx", ((lastEvent.clientX - r.left) / r.width * 100) + "%");
      el.style.setProperty("--gy", ((lastEvent.clientY - r.top) / r.height * 100) + "%");
    });
  }, { passive: true });

  /* ---- travelling lens ---- */
  var HOSTS = "nav.main,.mobile-nav,.seg-control,.filter-seg,.desk-tabs";

  function placeLens(host) {
    var btn = host.querySelector(":scope > button.on");
    var lens = host.querySelector(":scope > .lg-lens");
    if (!btn) { if (lens) lens.style.opacity = "0"; return; }
    if (!lens) {
      lens = document.createElement("span");
      lens.className = "lg-lens";
      lens.setAttribute("aria-hidden", "true");
      host.insertBefore(lens, host.firstChild);
      host.classList.add("lg-lens-host");
      /* first placement lands instantly, later moves travel */
      lens.style.transition = "none";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { lens.style.transition = ""; });
      });
    }
    var x = btn.offsetLeft, y = btn.offsetTop;
    var w = btn.offsetWidth, h = btn.offsetHeight;
    if (!w || !h) { lens.style.opacity = "0"; return; }
    lens.style.width = w + "px";
    lens.style.height = h + "px";
    lens.style.transform = "translate(" + x + "px," + y + "px)";
    lens.style.opacity = "1";
  }

  var scanQueued = false;
  function scan() {
    if (scanQueued) return;
    scanQueued = true;
    requestAnimationFrame(function () {
      scanQueued = false;
      document.querySelectorAll(HOSTS).forEach(placeLens);
    });
  }

  /* selection changes happen on click; class flips in the same task */
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(HOSTS)) scan();
  }, true);
  addEventListener("resize", scan, { passive: true });
  addEventListener("orientationchange", function () { setTimeout(scan, 60); });

  /* hosts are re-rendered when views change (filters, desk tabs) */
  if ("MutationObserver" in window) {
    var mo = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1 && n.querySelector &&
              (n.matches(HOSTS) || n.querySelector(HOSTS))) { scan(); return; }
        }
        if (records[i].type === "attributes") {
          var t = records[i].target;
          if (t.closest && t.closest(HOSTS)) { scan(); return; }
        }
      }
    });
    mo.observe(document.body, {
      childList: true, subtree: true,
      attributes: true, attributeFilter: ["class"]
    });
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", scan);
  else scan();
  /* fonts settling can change pill widths */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scan);
  setTimeout(scan, 350);
})();
