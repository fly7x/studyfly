/* Native controls are always usable. Only the optics load after paint. */
(() => {
  const root = document.documentElement;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const transparency = matchMedia("(prefers-reduced-transparency: reduce)");
  const data = matchMedia("(prefers-reduced-data: reduce)");
  const connection = navigator.connection;
  // Browsers without requestIdleCallback get a quiet period after user input.
  function idle(fn) {
    if (window.requestIdleCallback) { requestIdleCallback(fn); return; }
    let timer;
    const events = ["scroll", "input", "pointerdown"];
    function delay() {
      clearTimeout(timer);
      timer = setTimeout(() => {
        events.forEach(event => window.removeEventListener(event, delay, true));
        fn();
      }, 180);
    }
    events.forEach(event => window.addEventListener(event, delay, {passive:true,capture:true}));
    delay();
  }
  const cheap = () => motion.matches || transparency.matches || data.matches || connection?.saveData;
  root.classList.toggle("glass-lite", !!cheap());
  let unmount, slow = false, loading = false, unavailable = false;

  // Sample only during interactions. Ignore the first frame after inactivity,
  // shader warmup, tab switches and isolated long tasks.
  let frame = 0, until = 0, last = 0, count = 0, misses = 0;
  function sample(now) {
    frame = 0;
    if (!unmount || document.hidden || now > until) {
      last = count = misses = 0;
      return;
    }
    if (last) {
      if (now - last > 24) misses++;
      count++;
      if (misses >= 8) {
        slow = true;
        configure();
        return;
      }
      if (count === 24) count = misses = 0;
    }
    last = now;
    frame = requestAnimationFrame(sample);
  }
  function measure() {
    if (document.body.classList.contains("desk-mode")) return;
    until = performance.now() + 1000;
    if (!frame) frame = requestAnimationFrame(sample);
  }
  function monitor(on) {
    for (const event of ["scroll", "pointerdown", "input", "pointerover"]) {
      const source=event==="scroll"?pageScroll:window;
      source[on ? "addEventListener" : "removeEventListener"](event, measure, {passive:true});
    }
  }
  const paused = () => cheap() || slow || document.hidden || document.body.classList.contains("desk-mode");
  function configure() {
    root.classList.toggle("glass-lite", !!cheap());
    root.classList.toggle("glass-slow", slow);
    if (cheap() || slow) {
      monitor(false);
      unmount?.();
      unmount = null;
      return;
    }
    if (loading || unmount || unavailable || !window.WebGL2RenderingContext || paused()) return;
    loading = true;
    idle(async () => {
      if (paused()) { loading = false; return; }
      try {
        const {mountGlass} = await import("./glass-layers.js");
        // The import may finish mid-gesture. Start the singleton and compile
        // its shaders in a separate idle slot.
        idle(() => {
          loading = false;
          if (paused()) return;
          try {
            unmount = mountGlass();
            if (unmount) monitor(true);
            else unavailable = true;
          } catch { unavailable = true; }
        });
      } catch { loading = false; unavailable = true; }
    });
  }
  [motion, transparency, data, connection].forEach(pref => pref?.addEventListener("change",configure));
  document.addEventListener("visibilitychange", configure);
  new MutationObserver(configure).observe(document.body,{attributes:true,attributeFilter:["class"]});
  requestAnimationFrame(() => requestAnimationFrame(configure));

  // Changing the wallpaper or the view can leave every host the same size.
  // Refresh the scene once after its CSS has settled, without a React render.
  let snapTimer;
  function refreshScene(){
    if (!unmount || paused()) return;
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => {
      if (!unmount || paused()) return;
      for (const host of document.querySelectorAll("[data-glass-ready]")) {
        host.dispatchEvent(new Event("glass-measure"));
      }
    }, 150);
  }
  const sceneChanges = new MutationObserver(refreshScene);
  document.addEventListener("wallpaper-ready",refreshScene);
  sceneChanges.observe(root, {attributes:true,attributeFilter:["data-scene"]});
  sceneChanges.observe(document.body, {attributes:true,attributeFilter:["data-view"]});

  // Travel between persistent tabs. Transient filter rows use CSS selection
  // so a new list or a keystroke never needs a document-wide mutation scan.
  const bars = document.querySelectorAll(".desk-tabs");
  for (const bar of bars) {
    const lens = document.createElement("span");
    lens.className = "lg-lens";
    lens.ariaHidden = "true";
    bar.prepend(lens);
    let queued = false;
    function place() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const active = [...bar.querySelectorAll("button.on")].find(b=>b.offsetWidth);
        lens.hidden = !active?.offsetWidth;
        if (lens.hidden) return;
        lens.style.width = active.offsetWidth + "px";
        lens.style.height = active.offsetHeight + "px";
        lens.style.transform = "translate(" + active.offsetLeft + "px," + active.offsetTop + "px)";
        bar.classList.add("has-lens");
      });
    }
    const sizes = new ResizeObserver(place);
    const selected = new MutationObserver(place);
    sizes.observe(bar);
    for (const button of bar.querySelectorAll("button")) {
      sizes.observe(button);
      selected.observe(button,{attributes:true,attributeFilter:["class","hidden"]});
    }
  }
  const top = document.querySelector(".back-top");
  function scrollState() {
    root.classList.toggle("scrolled",pageScroll.scrollTop > 32);
    const hide = pageScroll.scrollTop < Math.min(380,pageScroll.clientHeight * 0.7);
    if (top.hidden !== hide) top.hidden = hide;
  }
  pageScroll.addEventListener("scroll",scrollState,{passive:true});
  addEventListener("resize",scrollState);
  scrollState();
  top.onclick = () => pageScroll.scrollTo({top:0,behavior:cheap() ? "instant" : "smooth"});
})();
