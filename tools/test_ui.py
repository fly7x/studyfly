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
    mobile = width <= 960
    page = browser.new_page(viewport=dict(width=width, height=height),
                            has_touch=mobile, is_mobile=mobile,
                            reduced_motion="reduce" if mode == "lite" else "no-preference")
    page.add_init_script(PROBE)
    page.on("console", lambda m: print("Console", m.text[:150]) if m.type == "error" else None)
    if mode == "save":
        page.add_init_script("""Object.defineProperty(navigator,'connection',
            {value:Object.assign(new EventTarget(), {saveData:true})})""")
    elif mode == "unsupported":
        page.add_init_script("window.WebGL2RenderingContext = undefined")
    page.set_default_timeout(12000)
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
      '.mast-in,.cover,.cover-actions,.file-bar,.lookup,.quick-row,.fav-card,dialog,.collection-list,.desk-bar,#boardSections,#paperSelector,.exam-row,.sheet-actions'
    )).every(el => {
      const r = el.getBoundingClientRect();
      if (!r.width) return true;
      if (el.matches('.mast-in') && r.bottom > pageScroll.getBoundingClientRect().top + 1) return false;
      if (r.left < -1 || r.right > innerWidth + 1) return false;
      // GlassLayer draws shadows past the host. Its canvas has no hit area.
      if (el.matches('[data-glass-ready]') || el.querySelector('[data-glass-ready]')) {
        return [...el.querySelectorAll('button')].every(button => {
          const b = button.getBoundingClientRect();
          return !b.width || (b.left >= r.left - 1 && b.right <= r.right + 1);
        });
      }
      const overflow = el.scrollWidth - el.clientWidth;
      if (overflow > 2) console.error(el.id, el.className, overflow);
      return overflow <= 2;
    })""")


def check_flow(browser, width, height):
    page = open_page(browser, width, height, "lite")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def tap(selector):
        button = page.locator(selector).first
        if width <= 960:
            button.tap()
        else:
            button.click()

    def visit(view):
        if width <= 760:
            tap("#moreMenu")
        tap(f'nav [data-go="{view}"]:visible')

    def search(text):
        tap("#openSearch")
        page.fill("#headerSearch", text)

    layout(page)
    assert page.is_visible("#subjectPage")
    assert page.locator(".wordmark:visible img").get_attribute("src") == "assets/wing.webp"
    assert page.locator(".course-link").count() == 4
    assert page.inner_text("#courseName") == "Physics"
    # Use both session controls, then confirm subject, artwork and papers change.
    if width <= 760:
        page.select_option("#sessionSelect", index=1)
    else:
        tap("#sittings button:nth-of-type(2)")
    assert "Feb/March" in page.text_content("#currentSession")
    tap("#nextSession")
    assert "Oct/Nov" in page.text_content("#currentSession")
    tap("#prevSession")
    assert "Feb/March" in page.text_content("#currentSession")
    tap(".course-link:nth-child(2)")
    page.wait_for_selector("html[data-scene=luna]")
    assert page.inner_text("#courseName") == "Biology"
    tap(".course-link:first-child")
    tap("#openSearch")
    assert page.locator(".quick-main").count() == 4
    layout(page)
    tap(".quick-star")
    tap("#closeSearch")
    visit("starred")
    assert page.locator("#starredList .starred-row").count() == 1
    tap("[data-unstar-paper]")
    visit("home")
    tap("#focusBtn")
    tap('[data-minutes="15"]')
    tap('#begin')
    assert page.inner_text("#begin") == "Pause"
    tap("#begin")
    tap("#resetFocus")
    assert page.inner_text("#countdown") == "15:00"
    tap("#focusSheet [data-dismiss]")
    if width <= 760:
        tap("#moreMenu")
    tap("[data-settings]:visible")
    assert page.locator("[data-wall]").count() == 14
    tap('[data-wall="coast"]')
    page.wait_for_selector('html[data-scene="coast"]')
    tap("#clockMode")
    tap("#settingsSheet [data-dismiss]")
    page.reload()
    assert page.get_attribute("html","data-scene") == "coast"
    assert page.inner_text("#ampm") in ("AM", "PM")
    page.wait_for_selector("#subjectPage")
    layout(page)
    page.evaluate("pageScroll.scrollTo({top:pageScroll.scrollHeight,behavior:'instant'})")
    page.wait_for_selector(".back-top")
    assert page.evaluate("""() => {
        const top=document.querySelector('.back-top').getBoundingClientRect();
        return [...document.querySelectorAll('.mast button:not(.back-top), .save-paper')].every(el=>{
          const r=el.getBoundingClientRect();
          return !r.width || top.left>=r.right || top.right<=r.left || top.bottom<=r.top || top.top>=r.bottom;
        });
    }""")
    tap(".back-top")
    page.wait_for_function("pageScroll.scrollTop < 2")
    # Regression for the iPhone Chemistry Paper 22 layout.
    search("0971")
    tap("#lookupSheet [data-hit='0']")
    assert "0971" in page.inner_text("#libHead")
    assert "Chemistry" in page.inner_text('.course-link[aria-pressed="true"]')
    tap("#paperFilters")
    layout(page)
    tap("[data-filter-paper='2']")
    tap("[data-filter-variant='2']")
    assert page.get_attribute("[data-filter-variant='2']", "aria-pressed") == "true"
    tap("#applyFilters")
    assert page.is_visible(".exam-row.has-solution")
    layout(page)
    assert page.evaluate("""() => {
        const row=document.querySelector('.exam-row.has-solution');
        const buttons=[...row.querySelectorAll('button')].map(b => b.getBoundingClientRect());
        const center=b=>b.top+b.height/2;
        return buttons.length===4 && buttons.every((b,i) =>
          Math.abs(center(b)-center(buttons[0]))<1 && (!i || b.left >= buttons[i-1].right)) &&
          row.querySelector('.paper-id').getBoundingClientRect().right <= buttons[0].left;
    }""")
    tap("[data-session-options]")
    assert page.is_visible("#openThresholds") and page.is_visible("#openReport")
    tap("#sessionSheet .round")
    if width > 760:
        tap("[data-filter-sort]")
    else:
        tap("#paperFilters")
        page.select_option("#filterOrder", value="oldest")
        tap("#applyFilters")
    assert page.get_attribute("[data-filter-sort]", "title") == "Oldest first"
    tap("#filterSelection")
    tap("#paperFilters")
    page.select_option("#filterSession", label="May/June")
    tap("#applyFilters")
    assert "May/June" in page.inner_text("#filterSelection")
    tap(".save-paper:visible")
    visit("starred")
    assert page.locator("#starredList .starred-row").count()
    assert not page.locator("#toast.show").count()
    layout(page)
    visit("home")
    tap("#editFavs")
    layout(page)
    page.fill("#favSearch", "Physics")
    tap(".fav-pick")
    tap("#favDone")
    assert page.locator(".course-link").count() == 4  # Three saved plus the active 0971.
    assert not page.locator(".course-link").filter(has_text="Physics").count()
    visit("library")
    tap(".code-section summary")
    layout(page)
    tap('#boardSections [data-qual="1"]')
    page.fill("#qualFilter", "Mathematics")
    tap(".subject-row")
    page.wait_for_selector("#subjectPage")
    layout(page)
    visit("home")
    search("0625")
    page.press("#headerSearch", "ArrowDown")
    page.keyboard.press("Enter")
    page.wait_for_selector("#subjectPage")
    assert "Physics" in page.inner_text("#libHead")
    tap("#paperMore")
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


def backgrounds(browser):
    # Accelerate just the wallpaper timer. Avoid changing DOM and browser time.
    page = browser.new_page(viewport=dict(width=390, height=844))
    page.add_init_script("""
        window.WebGL2RenderingContext = undefined;
        const nativeTimeout = window.setTimeout;
        window.setTimeout = (fn, ms, ...args) => {
          if (ms === 900000) { window.advanceScene=fn; return 0; }
          return nativeTimeout(fn,ms,...args);
        }
    """)
    page.goto(BASE)
    assert page.get_attribute("html","data-scene") == "saturn"
    page.evaluate("advanceScene()")
    page.wait_for_selector("html[data-scene=luna]")
    page.reload()
    assert page.get_attribute("html","data-scene") == "saturn"
    page.click(".course-link:nth-child(3)")
    page.wait_for_selector("html[data-scene=quartz]")
    assert page.evaluate("document.querySelector('.wall-photo.in-view').getAnimations().length > 0")
    page.reload()
    assert page.get_attribute("html","data-scene") == "quartz"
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
        page.wait_for_selector("#openSearch[data-glass-ready]", timeout=15000)
        page.wait_for_selector("#paperMore[data-glass-ready]", timeout=15000)
        assert page.evaluate("glContexts.size") == 1
        layout(page)
        page.emulate_media(reduced_motion="reduce")
        page.wait_for_selector("[data-glass-ready]", state="detached")
        assert not page.locator("[data-glass-host] canvas").count()
        page.emulate_media(reduced_motion="no-preference")
        page.wait_for_selector("#paperMore[data-glass-ready]", timeout=15000)
        # Throttle frames during a sustained interaction and check cleanup.
        page.evaluate("""() => {
          const frame = window.requestAnimationFrame.bind(window);
          window.requestAnimationFrame = fn => setTimeout(() => frame(fn), 38);
          window.pressure = setInterval(() => window.dispatchEvent(new Event("input")), 120);
        }""")
        page.wait_for_selector("html.glass-slow", timeout=10000)
        page.evaluate("clearInterval(window.pressure)")
        assert not page.locator("[data-glass-host] canvas").count()
        page.click("#openSearch")
        assert page.locator("#headerSearch").is_editable()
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
                backgrounds(browser)
                rendering(browser)
                print(engine, "passed")
            finally:
                browser.close()
