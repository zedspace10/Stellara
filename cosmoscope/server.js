import express from 'express';
import compression from 'compression';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const API_URL = 'https://intuitive-reflection-production.up.railway.app';
const PUBLIC = path.join(__dirname, 'dist/public');

// Send everything compressed. The site's code shrinks to about a third of its size on the way.
app.use(compression());

// Railway passes on the visitor's address in a header; this makes req.ip read it.
app.set('trust proxy', 1);

// The mailing list, passed on to our API. It is the only thing passed on.
// Each address may try a few times an hour, which stops automated sign ups without getting in
// anyone's way. Addresses are kept in memory only and forgotten within the hour.
const HOUR = 60 * 60 * 1000;
const SIGN_UPS_PER_HOUR = 5;
const tries = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [ip, t] of tries) if (now - t.since >= HOUR) tries.delete(ip);
}, 10 * 60 * 1000).unref();

function tooMany(ip) {
  const now = Date.now();
  const t = tries.get(ip);
  if (!t || now - t.since >= HOUR) {
    tries.set(ip, { since: now, count: 1 });
    return false;
  }
  t.count += 1;
  return t.count > SIGN_UPS_PER_HOUR;
}

app.post('/api/subscribe', express.json({ limit: '2kb' }), async (req, res) => {
  const { email, website } = req.body ?? {};
  if (tooMany(req.ip)) {
    return res.status(429).json({ error: 'too_many', message: 'That is a lot of tries. Please wait an hour and try again.' });
  }
  // Only automated sign ups fill in the hidden field. They are told it worked, and nothing is sent.
  if (website) return res.json({ ok: true, message: "You're on the list." });
  if (typeof email !== 'string' || email.length > 254) {
    return res.status(400).json({ error: 'invalid_email', message: 'Please enter a valid email address.' });
  }
  try {
    const answer = await fetch(`${API_URL}/api/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(15000),
    });
    res.status(answer.status).type('application/json').send(await answer.text());
  } catch (err) {
    console.error('Sign up error:', err.message);
    res.status(502).json({ error: 'upstream_error', message: 'Something went wrong. Please try again.' });
  }
});
app.all('/api/*', (req, res) => res.status(404).json({ error: 'not_found' }));

// NASA's exoplanet archive, fetched by our own server and kept for a day. Browsers cannot read
// the archive directly, so without this every visitor would depend on a public relay.
const EXO_COLS = [
  'pl_name', 'hostname', 'discoverymethod', 'disc_year',
  'pl_orbper', 'pl_rade', 'pl_bmasse', 'pl_eqt',
  'sy_dist', 'sy_pnum', 'sy_snum', 'st_spectype', 'ra', 'dec',
].join(',');
const EXO_URL =
  'https://exoplanetarchive.ipac.caltech.edu/TAP/sync' +
  `?QUERY=${encodeURIComponent(`select ${EXO_COLS} from pscomppars where pl_controv_flag=0`)}` +
  '&FORMAT=json';
const DAY = 24 * 60 * 60 * 1000;
let exo = { body: null, at: 0, pending: null, count: 0 };

async function loadExoplanets() {
  const res = await fetch(EXO_URL, { signal: AbortSignal.timeout(45000) });
  if (!res.ok) throw new Error(`Archive answered ${res.status}`);
  const body = await res.text();
  const rows = JSON.parse(body);
  if (!Array.isArray(rows) || rows.length < 1000) throw new Error('Archive returned too few planets');
  exo = { body, at: Date.now(), pending: null, count: rows.length };
  return body;
}

// The archive, refreshed at most once a day. If NASA cannot be reached, yesterday's copy is still
// far better than nothing.
async function exoplanetBody() {
  if (exo.body && Date.now() - exo.at <= DAY) return exo.body;
  // Only one request to NASA at a time; everyone else waits for the same answer.
  exo.pending = exo.pending || loadExoplanets().finally(() => { exo.pending = null; });
  try {
    return await exo.pending;
  } catch (err) {
    if (!exo.body) throw err;
    console.error('Exoplanet refresh failed, serving the saved copy:', err.message);
    return exo.body;
  }
}

app.get('/data/exoplanets', async (req, res) => {
  try {
    const body = await exoplanetBody();
    res.set('Cache-Control', 'public, max-age=3600');
    res.type('application/json').send(body);
  } catch (err) {
    console.error('Exoplanet archive error:', err.message);
    res.status(502).json({ error: 'The exoplanet archive could not be reached' });
  }
});

// Just the number of confirmed planets, for the Other worlds page.
app.get('/data/exoplanets/count', async (req, res) => {
  try {
    await exoplanetBody();
    res.set('Cache-Control', 'public, max-age=3600');
    res.json({ count: exo.count, at: new Date(exo.at).toISOString() });
  } catch (err) {
    console.error('Exoplanet archive error:', err.message);
    res.status(502).json({ error: 'The exoplanet archive could not be reached' });
  }
});

// The newest weekly picture, read by the Nouri app. Any app or page may read it, and it is
// checked again within the hour so a new week arrives promptly.
app.get('/this-week.json', (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Cache-Control', 'public, max-age=3600');
  res.sendFile(path.join(PUBLIC, 'this-week.json'));
});

// Each page's own title, line and picture, written into the page for apps that make link
// previews (they do not run the site's code). page-meta.json is made by the build.
let shell = '';
let meta = { site: null, pages: {}, retired: [] };
try {
  shell = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  meta = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'page-meta.json'), 'utf8'));
} catch (err) {
  console.error('Page previews unavailable:', err.message);
}

// The address previews point at, whichever host name a request came in on.
const ORIGIN = process.env.SITE_ORIGIN || 'https://stellaraspace.com';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function pageFor(req) {
  const p = req.path.replace(/\/+$/, '') || '/';
  const page = meta.pages[p] || meta.site;
  if (!shell || !page) return shell;
  const image = page.image || `${ORIGIN}/opengraph.jpg?v=2`;
  const set = (html, attr, name, value) =>
    html.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`), `$1${esc(value)}$2`);
  let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = set(html, 'name', 'description', page.description);
  html = set(html, 'property', 'og:title', page.title);
  html = set(html, 'property', 'og:description', page.description);
  html = set(html, 'property', 'og:image', image);
  html = set(html, 'property', 'og:image:alt', page.imageAlt || 'Nouri. A single white point of light among the stars, marked You are here.');
  html = set(html, 'name', 'twitter:title', page.title);
  html = set(html, 'name', 'twitter:description', page.description);
  html = set(html, 'name', 'twitter:image', image);
  if (page.image) {
    // A weekly picture has its own size, so leave the size hints out rather than give wrong ones.
    html = html.replace(/\s*<meta property="og:image:(width|height)" content="[^"]*" \/>/g, '');
  }
  return html.replace('</head>', `  <meta property="og:url" content="${esc(ORIGIN + (p === '/' ? '/' : p))}" />\n  </head>`);
}

// Old addresses go straight to where they live now.
function retiredTo(p) {
  const hit = (meta.retired ?? []).find(([from]) => (from.endsWith('/*') ? p.startsWith(from.slice(0, -1)) : p === from));
  return hit ? hit[1] : null;
}

// The list of pages for search engines, made from the same list as the previews.
app.get('/sitemap.xml', (req, res) => {
  const urls = Object.keys(meta.pages).map((p) => `  <url><loc>${esc(ORIGIN + p)}</loc></url>`).join('\n');
  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
});
app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
});

// Files with a fingerprint in their name never change, so browsers can keep them for a year.
// Everything else, including the page itself, is checked each time so updates arrive at once.
app.use('/assets', express.static(path.join(PUBLIC, 'assets'), { maxAge: '365d', immutable: true }));
app.use(express.static(PUBLIC, { maxAge: 0, index: false }));

// Every page is the same app, with that page's preview written in.
app.get('*', (req, res) => {
  const p = req.path.replace(/\/+$/, '') || '/';
  const moved = retiredTo(p);
  if (moved) return res.redirect(301, moved);
  res.set('Cache-Control', 'no-cache');
  // An address that is not a page says so, so search engines do not list it.
  if (meta.site && !meta.pages[p]) res.status(404);
  const html = pageFor(req);
  if (html) res.type('html').send(html);
  else res.sendFile(path.join(PUBLIC, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
