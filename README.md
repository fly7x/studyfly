# Paperfly

Paperfly brings together Cambridge and Pearson Edexcel papers, mark schemes, Solved worked answers and a study desk for annotating PDFs.

## Study

The first visit opens Cambridge IGCSE Physics. The browser remembers the last subject, starred items, recent papers and study preferences on this device. Use the subject strip or search to switch courses. On a phone, tap the session name to choose another sitting. On a larger screen, use the session index. The arrows below the paper list move one session at a time. The three dots beside the filters open grade thresholds and examiner reports when available.

Open **Library** for the full catalogue. Search accepts a subject name, syllabus code or individual paper. Press `/`, `Ctrl K` or `⌘ K` to start a search. The timer in the top bar opens Focus. On a phone, the menu also contains starred papers, recent activity, PDF uploads and settings.

## Run locally

Use Node 22 or later and run `node tools/preview.mjs` from the repository root. Open [localhost on port 3000](http://localhost:3000/). The preview serves the static site and the existing Vercel PDF handler. Opening a remote paper requires network access to the exam host and PDF.js.

For Vercel, choose the **Other** framework preset and leave the build command empty. The browser bundle is checked in. The `api/pdf.js` function fetches exam PDFs for the desk.

## Liquid Glass

- `css/glass.css` defines the colour, border, highlight, blur and motion variables. Use `.glass` for repeated rows, `.glass-float` for a standalone floating panel and `.glass-action` for a primary action. Apply backdrop blur once per surface. `css/atlas.css` provides the study layout, session index and search. `css/home.css` contains shared control and sheet styles. `css/reader.css` handles the responsive PDF reader. `js/papers.js` builds rows for the selected session and keeps the filters in sync.
- `js/studio.js` connects the clock, focus timer and study shortcuts. `js/motion.js` handles transitions with the Web Animations API. A route becomes interactive as soon as it opens. Only the reader's opacity animates so annotation coordinates stay stable.
- `glass/layers.jsx` mounts the upstream `GlassLayer` through portals from one React root. A persistent element with `data-glass-host` gets the clear material. Use `data-glass-host="fixed"` on fixed navigation and add `data-swell` for an interactive host. Keep ordinary controls and rows on the CSS path. Search, navigation and annotations stay under the original event handlers.
- `js/glass.js` waits for paint and idle time before loading the bundle and preparing one WebGL2 engine. Reduced motion, reduced transparency, data saving and unavailable WebGL2 use CSS. Eight frame intervals over 24 ms in a group of 24 interaction frames switch the page to CSS for the rest of the visit.
- `glass/upstream` contains unmodified sources from [bilalgursen/liquid-glass at 64e8148](https://github.com/bilalgursen/liquid-glass/tree/64e81488d06060c6e5d3a4625a25d8fcf31afc0b/src/components/liquid-glass). Licences are in `glass/LICENSES.txt` and `assets/fonts`.

After changing the React integration or the pinned library, rebuild `js/glass-layers.js` and the notices from the repository root.

```sh
cd glass
npm ci
npm run build
```

## Backgrounds

The four illustrated covers are local WebP files. Physics opens with Saturn, Biology with a luna moth, Chemistry with quartz and Mathematics with a nautilus. Newsreader is bundled locally under the SIL Open Font License. `js/scenes.js` loads the selected artwork and sets the interface accent from its palette. It decodes a new cover before fading it in.

By default covers rotate every 15 minutes while the page is visible. Rotation pauses for documents, dialogs, search, reduced motion and data saving. Use the picture control for the next cover. Select a thumbnail in **Settings** to pin it. Select **Match each subject** to restore automatic artwork. Ink is a manual choice.

Six of the photographs are from [Unsplash](https://unsplash.com/license). The original image links are [Aurora](https://images.unsplash.com/photo-1531366936337-7c912a4589a7), [Starlight](https://images.unsplash.com/photo-1519681393784-d120267933ba), [Lake](https://images.unsplash.com/photo-1470770841072-f978cf4d019e), [Sunrise](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8), [Forest](https://images.unsplash.com/photo-1473448912268-2022ce9509d8) and [Kyoto](https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e).

## Browser checks

With the preview running, use a separate shell from the repository root.

```sh
python -m pip install playwright
python -m playwright install chromium webkit
python tools/test_ui.py
```

Set `PAPERFLY_URL` for another running build. The tests cover touch and keyboard search, exam navigation, the Chemistry 0971 Paper 22 layout, session selection, paging, filters, stars, the focus timer, background rotation, clock preferences, transitions, dialogs, annotation controls, glass activation and fallback. WebGL assertions require a browser with a WebGL2 context.

For a physical iPhone Safari check, rotate the device with a PDF open, use the pen and undo, open the mark scheme in split view and check the safe areas around the toolbar and navigation. Verify search with the software keyboard open. Use Safari Web Inspector to measure frame times on the target hardware.
