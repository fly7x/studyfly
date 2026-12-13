// Flyin PDF proxy (Vercel serverless): fetches exam PDFs server-side so the
// desk can render them same-origin — no CORS proxies, no viewer fallback.
const ALLOWED = [
  'pastpapers.papacambridge.com',
  'www.cambridgeinternational.org',
  'cambridgeinternational.org',
  'qualifications.pearson.com',
];
export default async function handler(req, res) {
  const url = req.query && req.query.url;
  if (!url) { res.status(400).json({ error: 'missing url' }); return; }
  let u;
  try { u = new URL(url); } catch { res.status(400).json({ error: 'bad url' }); return; }
  if (u.protocol !== 'https:' || !ALLOWED.includes(u.hostname)) {
    res.status(403).json({ error: 'host not allowed' }); return;
  }
  try {
    const r = await fetch(u.toString(), {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Flyin/1.0)' },
      redirect: 'follow',
    });
    if (!r.ok) { res.status(r.status).json({ error: 'upstream ' + r.status }); return; }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.subarray(0, 4).toString() !== '%PDF') {
      res.status(502).json({ error: 'not a pdf' }); return;
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, immutable');
    res.status(200).send(buf);
  } catch (e) {
    res.status(502).json({ error: 'fetch failed' });
  }
}
