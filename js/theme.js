(function () {
  const root = document.documentElement;
  function getStored() {
    try { return localStorage.getItem("studyfly-theme"); } catch { return null; }
  }
  function setStored(v) {
    try { localStorage.setItem("studyfly-theme", v); } catch {}
  }
  const stored = getStored();
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (stored === "light" || (!stored && !prefersDark)) {
    root.classList.remove("dark");
    root.classList.add("light");
  } else {
    root.classList.add("dark");
    root.classList.remove("light");
  }

  window.toggleTheme = function () {
    const isDark = root.classList.contains("dark");
    if (isDark) {
      root.classList.remove("dark");
      root.classList.add("light");
      setStored("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
      setStored("dark");
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.addEventListener("click", window.toggleTheme);
  });
})();
