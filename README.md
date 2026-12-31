# paperfly

Paperfly brings together Cambridge and Pearson Edexcel papers, mark schemes, Solved worked answers and a study desk for annotating PDFs.

## Run locally

Use Node 22 or later and run `node tools/preview.mjs` from the repository root. Open [localhost on port 3000](http://localhost:3000/). The preview serves the static site and the existing Vercel PDF handler. Opening a remote paper requires network access to the exam host and PDF.js.

For Vercel, choose the **Other** framework preset and leave the build command empty. The browser bundle is checked in. The `api/pdf.js` function fetches exam PDFs for the desk.

## Liquid Glass

- `css/glass.css` defines the colour, border, highlight, blur and motion variables. Use `.glass` for repeated rows, `.glass-float` for a standalone floating panel and `.glass-action` for a primary action. Apply backdrop blur once per surface. The navigation, desktop, folders and mobile dock live in `css/home.css`. Shared library, dialog and reader controls live in `css/flight.css`. `js/studio.js` connects the clock, focus timer, backgrounds and subject folders to app state.
- `glass/layers.jsx` mounts the upstream `GlassLayer` through portals from one React root. A persistent element with `data-glass-host` gets the clear material. Use `data-glass-host="fixed"` on fixed navigation and add `data-swell` for an interactive host. Keep ordinary controls and rows on the CSS path. Search, navigation and annotations stay under the original event handlers.
- `js/glass.js` waits for paint and idle time before loading the bundle and preparing one WebGL2 engine. Reduced motion, reduced transparency, data saving and unavailable WebGL2 use CSS. Eight frame intervals over 24 ms in a group of 24 interaction frames switch the page to CSS for the rest of the visit.
- `glass/upstream` contains unmodified sources from [bilalgursen/liquid-glass at 64e8148](https://github.com/bilalgursen/liquid-glass/tree/64e81488d06060c6e5d3a4625a25d8fcf31afc0b/src/components/liquid-glass). Licences are in `glass/LICENSES.txt` and `assets/fonts`.

After changing the React integration or the pinned library, rebuild `js/glass-layers.js` and the notices from the repository root.

```sh
cd glass
npm ci
npm run build
```

## Browser checks

With the preview running, use a separate shell from the repository root.

```sh
python -m pip install playwright
python -m playwright install chromium webkit
python tools/test_ui.py
```

Set `PAPERFLY_URL` for another running build. The tests cover touch and keyboard search, exam navigation, desktop filters, mobile sitting selectors, starring, subject folders, the focus timer, wallpaper and clock preferences, dialogs, annotation controls, glass activation and fallback. WebGL assertions require a browser with a WebGL2 context.

For a physical iPhone Safari check, rotate the device with a PDF open, use the pen and undo, open the mark scheme in split view and check the safe areas around the dock. Verify search with the software keyboard open. Use Safari Web Inspector to measure frame times on the target hardware.
