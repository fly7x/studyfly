# paperfly

Premium exam-study platform: Cambridge and Pearson Edexcel past papers, mark schemes, and an annotated study workspace.

Deploy on Vercel: framework preset Other, no build step. `api/pdf.js` is a serverless function that fetches exam PDFs server-side so the desk renders them same-origin.

- `index.html` — markup
- `css/` — core, theme, glass, compact, polish
- `js/` — catalogue (paper index), app, desk (PDF workspace), glass, models3d
- `api/pdf.js` — PDF proxy function
