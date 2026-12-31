"""Browser regressions for the static Paperfly site. Start tools/preview.mjs first."""
import os
from playwright.sync_api import sync_playwright

BASE = os.getenv("PAPERFLY_URL", "http://127.0.0.1:3000/")
VIEWPORTS = [(320, 568), (390, 844), (820, 1180), (844, 390), (1366, 900)]
PROBE = """
window.glContexts = new Set();
window.triedGL = false;
const original = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
  const ctx = original.call(this, kind, ...args);
  if (kind === 'webgl2') {
    window.triedGL = true;
    if (ctx) glContexts.add(ctx);
  }
  return ctx;
};
"""


def open_page(browser, width, height, mode):
    mobile = width <= 900
    page = browser.new_page(viewport=dict(width=width, height=height),
                            has_touch=mobile, is_mobile=mobile,
                            reduced_motion="reduce" if mode == "lite" else "no-preference")
    page.add_init_script(PROBE)
    if mode == "save":
        page.add_init_script("""Object.defineProperty(navigator,'connection',
            {value:Object.assign(new EventTarget(), {saveData:true})})""")
    elif mode == "unsupported":
        page.add_init_script("window.WebGL2RenderingContext = undefined")
    page.goto(BASE)
    page.evaluate("document.fonts.ready")
    return page


def check_css(page):
    assert page.evaluate("glContexts.size === 0")
    assert not page.locator("[data-glass-ready]").count()
    assert not page.evaluate("""performance.getEntriesByType('resource')
        .some(r => r.name.includes('glass-layers.js'))""")


def layout(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    assert page.evaluate("""Array.from(document.querySelectorAll(
      '.header-in,nav.main,.mobile-nav,.hero-in,.board-tile,.home-action,.exam-stats,.fav-card,.panel,.desk-bar,.qual-card,.subject-filter-bar,.filter-seg'
    )).every(el => {
      const r = el.getBoundingClientRect();
      if (!r.width) return true;
      if (r.left < -1 || r.right > innerWidth + 1) return false;
      // GlassLayer draws shadows past the host. Its canvas has no hit area.
      if (el.matches('[data-glass-ready]') || el.querySelector('[data-glass-ready]')) {
        return [...el.querySelectorAll('button')].every(button => {
          const b = button.getBoundingClientRect();
          return !b.width || (b.left >= r.left - 1 && b.right <= r.right + 1);
        });
      }
      return el.scrollWidth <= el.clientWidth + 2;
    })""")


def check_flow(browser, width, height):
    page = open_page(browser, width, height, "lite")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def tap(selector):
        button = page.locator(selector).first
        if width <= 900:
            button.tap()
        else:
            button.click()

    layout(page)
    assert page.is_visible("#uploadBtnTop")
    tap("[data-shortcut-board='1']")
    assert page.locator("#shelfGrid [data-shelf-subject^='1|']").count()
    page.evaluate("scrollTo({top:document.body.scrollHeight,behavior:'instant'})")
    tap(".back-top")
    page.wait_for_function("scrollY < 2")
    tap("#headerSearchBtn")
    page.fill("#headerSearch", "0625")
    tap(".header-actions [data-hit='0']")
    page.wait_for_selector("#subjectPage")
    layout(page)
    tap("[data-filter-paper='4']")
    tap("[data-filter-variant='2']")
    assert page.locator("[data-filter-variant='2'].on").count()
    if width <= 1059:
        page.select_option("#filterSession", label="May/June")
    else:
        tap('[data-filter-sitting="May/June"]')
    assert page.locator('[data-filter-sitting="May/June"].on').count()
    tap(".star-paper")
    tap('nav [data-go="dashboard"]:visible')
    assert page.locator("#starredList .starred-row").count()
    assert not page.locator("#toast.show").count()
    layout(page)
    tap("#editFavs")
    layout(page)
    page.fill("#favSearch", "Physics")
    tap(".fav-pick")
    tap("#favDone")
    assert page.locator("#dashSubjects .fav-subject").count()
    tap('nav [data-go="home"]:visible')
    tap('nav [data-go="library"]:visible')
    tap(".categories summary")
    layout(page)
    tap('nav [data-go="home"]:visible')
    tap('.exam-stats [data-shelf-link="1"]')
    page.fill("#qualFilter", "Mathematics")
    tap(".subject-row")
    page.wait_for_selector("#subjectPage")
    layout(page)
    tap('nav [data-go="home"]:visible')
    page.fill("#heroSearch", "0625")
    page.press("#heroSearch", "ArrowDown")
    page.keyboard.press("Enter")
    page.wait_for_selector("#subjectPage")
    assert "Physics" in page.inner_text("#libHead")
    tap("[data-subject-help]")
    page.wait_for_selector("#legalClose")
    page.keyboard.press("Escape")
    assert not page.is_visible("#legalOverlay")
    # Exercise the dock without depending on a third-party exam server.
    page.evaluate('go("workspace")')
    tap('[data-tool="pen"]')
    for tool in ("pen", "shapes"):
        if tool == "shapes":
            tap('[data-tool="shapes"]')
        assert page.evaluate("""() => {
          const dock = document.querySelector('.desk-toolbar').getBoundingClientRect();
          const palette = document.querySelector('.dock-options');
          return palette.clientWidth > 80 &&
            [...document.querySelectorAll('.dock-core button')].every(el => {
              const r = el.getBoundingClientRect();
              return !r.width || (r.left >= dock.left && r.right <= dock.right &&
                r.top >= dock.top && r.bottom <= dock.bottom);
            });
        }"""), (width, tool)
    layout(page)
    check_css(page)
    assert not errors, errors
    page.close()


def rendering(browser):
    for mode in ("save", "unsupported"):
        page = open_page(browser, 390, 844, mode)
        page.wait_for_timeout(700)
        check_css(page)
        page.close()
    page = open_page(browser, 1280, 800, "normal")
    page.wait_for_function("triedGL || !window.WebGL2RenderingContext", timeout=15000)
    if page.evaluate("glContexts.size"):
        page.wait_for_selector(".hero-search[data-glass-ready]", timeout=15000)
        page.wait_for_selector("nav.main[data-glass-ready]", timeout=15000)
        assert page.evaluate("glContexts.size") == 1
        layout(page)
        page.emulate_media(reduced_motion="reduce")
        page.wait_for_selector("[data-glass-ready]", state="detached")
        assert not page.locator("[data-glass-host] canvas").count()
        page.emulate_media(reduced_motion="no-preference")
        page.wait_for_selector("nav.main[data-glass-ready]", timeout=15000)
        # Throttle frames during a sustained interaction and check cleanup.
        page.evaluate("""() => {
          const frame = window.requestAnimationFrame.bind(window);
          window.requestAnimationFrame = fn => setTimeout(() => frame(fn), 38);
          window.pressure = setInterval(() => window.dispatchEvent(new Event("input")), 120);
        }""")
        page.wait_for_selector("html.glass-slow", timeout=10000)
        page.evaluate("clearInterval(window.pressure)")
        assert not page.locator("[data-glass-host] canvas").count()
        assert page.locator("#heroSearch").is_editable()
    else:
        print("Browser has no WebGL2 context. Verified CSS only.")
        assert not page.locator("[data-glass-ready]").count()
    page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        for engine in ("chromium", "webkit"):
            executable = os.getenv(f"{engine.upper()}_PATH")
            browser = getattr(playwright, engine).launch(executable_path=executable)
            try:
                for viewport in VIEWPORTS:
                    print(engine, viewport, flush=True)
                    check_flow(browser, *viewport)
                rendering(browser)
                print(engine, "passed")
            finally:
                browser.close()
