// Keep the decorative 3D renderer and Three.js off the initial request path.
// The horizon and the hangar's SVG artwork need no rendering loop.
(() => {
  const stage = document.querySelector("#modelExplorer");
  const show = document.querySelector("#showModels");
  const hide = document.querySelector("#hideModels");
  const canvas = document.querySelector("#wingCanvas");
  const tag = document.querySelector("#heroModelTag");
  let loading;
  function toggle(active) {
    stage.hidden = !active;
    show.setAttribute("aria-expanded",String(active));
    canvas.hidden = hide.hidden = tag.hidden = !active;

  }
  function loadThree() {
    const urls = [
      "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js",
      "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js"
    ];
    return new Promise((resolve,reject) => {
      function next() {
        if (window.THREE) return resolve(window.THREE);
        if (!urls.length) return reject(new Error("3D unavailable"));
        const script = document.createElement("script");
        script.src = urls.shift();
        script.onload = script.onerror = next;
        document.head.appendChild(script);
      }
      next();
    });
  }
  function load() {
    if (!loading) {
      loading = Promise.all([import("./models3d.js"),loadThree()])
        .then(([models,three])=>models.boot(three))
        .catch(error=>{ loading = null; throw error; });
    }
    return loading;
  }
  show.onclick = async () => {
    if (!stage.hidden) { toggle(false); return; }
    show.disabled = true;
    try {
      const startHero = await load();
      if (!startHero()) throw new Error("WebGL unavailable");
      toggle(true);
      stage.scrollIntoView({block:"center"});
      tag.focus({preventScroll:true});
    } catch {
      toast("3D models need WebGL and a network connection.");
    } finally { show.disabled = false; }
  };
  hide.onclick = () => { toggle(false); show.focus({preventScroll:true}); };
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    if (document.documentElement.matches(".glass-lite,.glass-slow")) return;
    observer.disconnect();
    load().catch(()=>{}); // Leave the fallback artwork visible offline.
  }, {rootMargin:"320px"});
  document.querySelectorAll(".hangar-grid,#footerWing").forEach(el=>observer.observe(el));
})();
