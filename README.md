# Study Fly 🪽

The smoothest past-paper experience for Cambridge International, Edexcel International GCSE & A Level.

**Cyan theme · True stylus support · Sticky notes · Rulers & grids · Local note saving**

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Import the repo in [vercel.com](https://vercel.com)
3. Deploy (zero config – pure static)

Or from CLI:

```bash
npx vercel
```

## Features

- Dark / Light mode (follows system + manual night-light toggle)
- Search by subject or full paper code (`9702/42/M/J/23`)
- Subject pages with years 2018–2026, sessions M/J, O/N, F/M
- Future sittings show **“Cambridge hasn’t published these yet”**
- Full-screen PDF viewer with:
  - Stylus / pen detection → “Stylus detected · Palm ignored”
  - Pen, highlighter, eraser
  - Straight-line ruler
  - Toggleable grid (perfect for Physics / Maths)
  - Draggable sticky notes
  - Save / Wipe notes (localStorage)
  - Export notes as JSON
  - Open annotated view in new tab

## Important – Copyright

This is the **UI + annotation engine only**.

Real Cambridge and Pearson Edexcel past papers are copyrighted.  
You must obtain papers legally (your school, official Cambridge portal, or other authorised sources).  

The viewer currently loads a public demo PDF so you can test the stylus tools immediately.  
Replace the PDF source in `js/viewer.js` with your own legally obtained files or a private backend.

## Customise

- Colours: edit CSS variables in `css/styles.css` (`--cyan`)
- Add more subjects: extend the map in `js/subject.js`
- Real paper PDFs: host them privately and update the load function in the viewer

Built for students who want the paper experience without the friction.
