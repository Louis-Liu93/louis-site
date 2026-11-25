// Static checks on the built site. Run after `npm run build`:
//   node scripts/check-dist.mjs [--excluded <file-or-folder>[,<file-or-folder>...]]
// --excluded lists restricted originals (e.g. the old site's employer-project
// images); dist is then also checked for byte copies and look-alikes of them.
// Exits with code 1 if anything fails. See README "Checks".
import { readFile, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const args = process.argv.slice(2);
const excludedArg = args.includes('--excluded') ? args[args.indexOf('--excluded') + 1] : null;
const excludedPaths = excludedArg ? excludedArg.split(',').map((p) => resolve(p)) : [];

// Names of employer projects that must never appear in the public build.
// Stored encoded so the repository text does not spell them out.
const DENY = ['c2FhZGl5YXQ=', 'Zm91cltcc18tXSpzZWFzb25z', 'ZnVzZmFydQ==', 'anVtZWlyYWg=', 'bWFsZGl2'].map(
  (b) => new RegExp(Buffer.from(b, 'base64').toString('utf8'), 'i'),
);
// Other old-site images that are excluded from v1 (matched by file name).
const EXCLUDED_NAMES = /(rhino-model|grasshopper|showreel-poster)/i; // plus the DENY patterns above, also applied to file names
const TEXT_EXT = new Set(['.html', '.xml', '.txt', '.css', '.js', '.json', '.svg', '.webmanifest', '']);
const RASTER_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

const failures = [];
const notes = [];
const fail = (msg) => failures.push(msg);
const count = {};
const inc = (k, n = 1) => (count[k] = (count[k] ?? 0) + n);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}
const toUrlPath = (file) => '/' + relative(DIST, file).split(sep).join('/');
function pageUrl(file) {
  const p = toUrlPath(file);
  return p.endsWith('/index.html') ? p.slice(0, -'index.html'.length) : p;
}

const files = await walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const fileSet = new Set(files.map(toUrlPath));
inc('files', files.length);

const index = parse(await readFile(join(DIST, 'index.html'), 'utf8'));
const ORIGIN = new URL(index.querySelector('link[rel=canonical]').getAttribute('href')).origin;

/** Resolve a URL found in `fromPath` to a dist file path, or null if external. */
function resolveInternal(raw, fromPath) {
  if (!raw || raw.startsWith('data:') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('#')) return null;
  const u = new URL(raw, ORIGIN + fromPath);
  if (u.origin !== ORIGIN) return null;
  let p = decodeURIComponent(u.pathname);
  if (p.endsWith('/')) p += 'index.html';
  return p;
}
function checkTarget(raw, fromPath, where) {
  const p = resolveInternal(raw, fromPath);
  if (p === null) return;
  inc('internal refs');
  if (!fileSet.has(p)) fail(`${where}: broken internal reference ${raw} (resolved ${p})`);
}

// ---------- 1. pages ----------
const pages = new Map(); // url -> info
for (const file of htmlFiles) {
  const url = pageUrl(file);
  const html = await readFile(file, 'utf8');
  const root = parse(html, { comment: true });
  const where = url;
  inc('html pages');

  // links, images, scripts, styles
  for (const a of root.querySelectorAll('a[href]')) checkTarget(a.getAttribute('href'), url, where);
  for (const l of root.querySelectorAll('link[href]')) checkTarget(l.getAttribute('href'), url, where);
  for (const s of root.querySelectorAll('script[src]')) checkTarget(s.getAttribute('src'), url, where);
  for (const f of root.querySelectorAll('iframe[src]')) checkTarget(f.getAttribute('src'), url, where);
  for (const el of root.querySelectorAll('img[src], source[srcset], img[srcset]')) {
    if (el.getAttribute('src')) checkTarget(el.getAttribute('src'), url, where);
    for (const part of (el.getAttribute('srcset') ?? '').split(',')) {
      const u = part.trim().split(/\s+/)[0];
      if (u) checkTarget(u, url, where);
    }
  }
  for (const a of root.querySelectorAll('[data-zoom-light], [data-zoom-dark]')) {
    for (const k of ['data-zoom-light', 'data-zoom-dark']) if (a.getAttribute(k)) checkTarget(a.getAttribute(k), url, where);
  }
  for (const m of root.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')) {
    const c = m.getAttribute('content');
    if (!c?.startsWith(ORIGIN)) fail(`${where}: ${m.getAttribute('property') ?? m.getAttribute('name')} is not an absolute URL on ${ORIGIN}`);
    checkTarget(c, url, where);
  }

  // loading: at most one eager image per page (the first image, with high
  // priority); every other image is lazy.
  const imgs = root.querySelectorAll('main img');
  const eager = imgs.filter((i) => i.getAttribute('loading') === 'eager');
  if (eager.length > 1) fail(`${where}: ${eager.length} eager images (only the first image may be eager)`);
  if (eager.length === 1) {
    inc('pages with an eager priority image');
    if (eager[0] !== imgs[0]) fail(`${where}: the eager image is not the first image on the page`);
    if (eager[0].getAttribute('fetchpriority') !== 'high') fail(`${where}: the eager image lacks fetchpriority="high"`);
  }
  for (const i of imgs) if (i !== eager[0] && i.getAttribute('loading') !== 'lazy') fail(`${where}: image ${i.getAttribute('src')} is not lazy`);
  inc('lazy images', imgs.length - eager.length);

  // images: alt and dimensions
  for (const img of root.querySelectorAll('img')) {
    inc('img elements');
    const alt = img.getAttribute('alt');
    if (alt === undefined || alt.trim() === '') fail(`${where}: <img> without meaningful alt (${img.getAttribute('src')})`);
    if (!img.getAttribute('width') || !img.getAttribute('height')) fail(`${where}: <img> without width/height (${img.getAttribute('src')})`);
    if (!img.closest('figure')) fail(`${where}: <img> outside <figure> (${img.getAttribute('src')})`);
  }
  for (const fig of root.querySelectorAll('figure')) {
    inc('figures');
    if (!fig.querySelector('figcaption') && !fig.closest('.feature')) notes.push(`${where}: figure without figcaption (allowed in feature rows)`);
  }

  // head
  const htmlLang = root.querySelector('html')?.getAttribute('lang');
  const title = root.querySelector('title')?.text.trim();
  const desc = root.querySelector('meta[name=description]')?.getAttribute('content');
  const canonical = root.querySelector('link[rel=canonical]')?.getAttribute('href');
  const noindex = /noindex/.test(root.querySelector('meta[name=robots]')?.getAttribute('content') ?? '');
  const alt = {};
  for (const l of root.querySelectorAll('link[rel=alternate][hreflang]')) alt[l.getAttribute('hreflang')] = l.getAttribute('href');
  const h1s = root.querySelectorAll('h1');
  const jsonld = root.querySelectorAll('script[type="application/ld+json"]');

  if (!title) fail(`${where}: missing <title>`);
  if (!desc) fail(`${where}: missing meta description`);
  if (h1s.length !== 1) fail(`${where}: expected exactly one <h1>, found ${h1s.length}`);
  const expectLang = url.startsWith('/zh/') ? 'zh-Hans' : 'en';
  if (htmlLang !== expectLang) fail(`${where}: <html lang="${htmlLang}"> should be "${expectLang}"`);
  if (!jsonld.length) fail(`${where}: no JSON-LD`);
  for (const s of jsonld) {
    try {
      const data = JSON.parse(s.text);
      const types = JSON.stringify(data).match(/"@type":"[^"]+"/g) ?? [];
      for (const t of types) inc(`jsonld ${t.slice(9, -1)}`);
      const person = (data['@graph'] ?? []).find((n) => n['@type'] === 'Person');
      if (!person) fail(`${where}: JSON-LD has no Person`);
      else {
        for (const n of ['Louis Liu', '刘奕舟', 'ToolCat', '工具猫研']) if (!person.alternateName?.includes(n)) fail(`${where}: Person.alternateName lacks ${n}`);
        if (!person.sameAs?.length) fail(`${where}: Person.sameAs empty`);
      }
      if (!(data['@graph'] ?? []).some((n) => n['@type'] === 'WebSite')) fail(`${where}: JSON-LD has no WebSite`);
    } catch (e) {
      fail(`${where}: JSON-LD does not parse (${e.message})`);
    }
  }
  // heading order: no skipped levels going down
  let prev = 0;
  for (const h of root.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
    const lvl = Number(h.tagName[1]);
    if (prev && lvl > prev + 1) fail(`${where}: heading level jumps from h${prev} to h${lvl} ("${h.text.trim().slice(0, 40)}")`);
    prev = lvl;
  }
  if (/googleapis|gstatic/i.test(html)) fail(`${where}: references googleapis/gstatic`);

  pages.set(url, { file, title, desc, canonical, alt, noindex, htmlLang });
}

// ---------- 2. canonical, hreflang, pairing ----------
for (const [url, p] of pages) {
  if (p.noindex) {
    inc('noindex pages (404)');
    if (p.canonical) fail(`${url}: noindex page should not declare a canonical`);
    continue;
  }
  inc('indexable pages');
  const self = ORIGIN + url;
  if (p.canonical !== self) fail(`${url}: canonical ${p.canonical} should be ${self}`);
  for (const k of ['en', 'zh-Hans', 'x-default']) if (!p.alt[k]) fail(`${url}: missing hreflang ${k}`);
  const isZh = url.startsWith('/zh/');
  const mine = isZh ? 'zh-Hans' : 'en';
  if (p.alt[mine] !== self) fail(`${url}: hreflang ${mine} should point to itself`);
  const other = isZh ? p.alt.en : p.alt['zh-Hans'];
  const otherPath = other ? new URL(other).pathname : null;
  const twin = otherPath && pages.get(otherPath);
  if (!twin) fail(`${url}: counterpart ${other} does not exist`);
  else {
    const back = isZh ? twin.alt['zh-Hans'] : twin.alt.en;
    if (back !== self) fail(`${url}: counterpart ${otherPath} does not point back (it says ${back})`);
    if (twin.alt['x-default'] !== p.alt['x-default']) fail(`${url}: x-default differs from counterpart`);
    inc('hreflang pairs verified', 0.5);
  }
  if (p.alt['x-default'] !== (isZh ? p.alt.en : self)) fail(`${url}: x-default should be the English URL`);
  if (!isZh && !pages.has(url === '/' ? '/zh/' : `/zh${url}`)) fail(`${url}: no Chinese page at /zh${url}`);
  if (isZh && !pages.has(url.slice(3))) fail(`${url}: no English page at ${url.slice(3)}`);
}
for (const nf of ['/404.html', '/zh/404.html']) if (!fileSet.has(nf)) fail(`missing ${nf}`);

// ---------- 3. sitemap, robots, feeds, llms.txt ----------
const sitemap = await readFile(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
inc('sitemap urls', locs.length);
for (const loc of locs) {
  const path = new URL(loc).pathname;
  if (!pages.has(path)) fail(`sitemap: ${loc} has no page`);
  else if (pages.get(path).noindex) fail(`sitemap: ${loc} is noindex`);
}
for (const [url, p] of pages) if (!p.noindex && !locs.includes(ORIGIN + url)) fail(`sitemap: missing ${url}`);
if ((sitemap.match(/hreflang="x-default"/g) ?? []).length !== locs.length) fail('sitemap: every <url> needs an x-default alternate');

const robots = await readFile(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail('robots.txt: missing Sitemap line');
for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) if (!robots.includes(`User-agent: ${bot}`)) fail(`robots.txt: ${bot} not listed`);
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt: contains Disallow: /');

for (const feed of ['/rss.xml', '/zh/rss.xml']) {
  if (!fileSet.has(feed)) {
    fail(`missing ${feed}`);
    continue;
  }
  const xml = await readFile(join(DIST, feed), 'utf8');
  if (!xml.startsWith('<?xml') || !xml.includes('<rss')) fail(`${feed}: not an RSS document`);
  const links = [...xml.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map((m) => m[1]);
  inc('rss items', links.length);
  for (const l of links) if (!pages.has(new URL(l).pathname)) fail(`${feed}: item link ${l} has no page`);
}
const llms = await readFile(join(DIST, 'llms.txt'), 'utf8');
const llmsLinks = [...llms.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]).filter((u) => u.startsWith(ORIGIN));
inc('llms.txt internal links', llmsLinks.length);
for (const l of llmsLinks) checkTarget(l, '/', 'llms.txt');

// ---------- 4. CSS url() references ----------
for (const css of files.filter((f) => f.endsWith('.css'))) {
  const text = await readFile(css, 'utf8');
  for (const m of text.matchAll(/url\(([^)]+)\)/g)) {
    const raw = m[1].replace(/^['"]|['"]$/g, '');
    if (raw.startsWith('data:')) fail(`${toUrlPath(css)}: inlined data: URL (fonts must stay separate files)`);
    else checkTarget(raw, toUrlPath(css), toUrlPath(css));
  }
}

// ---------- 5. restricted content ----------
for (const file of files) {
  const rel = toUrlPath(file);
  for (const re of DENY) if (re.test(rel)) fail(`restricted name in file name: ${rel}`);
  if (EXCLUDED_NAMES.test(rel)) fail(`excluded image name in dist: ${rel}`);
  if (TEXT_EXT.has(extname(file))) {
    const text = await readFile(file, 'utf8');
    inc('text files scanned');
    for (const re of DENY) if (re.test(text)) fail(`restricted name found in ${rel} (pattern #${DENY.indexOf(re) + 1})`);
    if (/googleapis|gstatic/i.test(text)) fail(`${rel}: references googleapis/gstatic`);
  }
}

// Drafts must not leak: their slugs and titles are absent from dist.
const contentRoot = join(ROOT, 'src', 'content');
for (const coll of await readdir(contentRoot)) {
  for (const slug of await readdir(join(contentRoot, coll)).catch(() => [])) {
    for (const lang of ['en', 'zh']) {
      for (const ext of ['md', 'mdx']) {
        const f = join(contentRoot, coll, slug, `${lang}.${ext}`);
        if (!(await exists(f))) continue;
        const src = await readFile(f, 'utf8');
        if (!/^draft:\s*true\s*$/m.test(src)) continue;
        inc('draft files checked');
        const titles = [...src.matchAll(/^(?:title|originalTitle):\s*"?([^"\n]+)"?\s*$/gm)].map((m) => m[1].trim());
        if ([...fileSet].some((p) => p.includes(`/${slug}/`))) fail(`draft ${coll}/${slug} has pages in dist`);
        for (const file of files.filter((x) => TEXT_EXT.has(extname(x)))) {
          const text = await readFile(file, 'utf8');
          if (text.includes(`/${slug}/`)) fail(`draft slug ${slug} referenced in ${toUrlPath(file)}`);
          for (const t of titles) if (t.length > 3 && text.includes(t)) fail(`draft title "${t}" found in ${toUrlPath(file)}`);
        }
      }
    }
  }
}

// Excluded originals: no byte-identical or visually identical copy in dist.
async function ahash(file) {
  const { data } = await sharp(file).greyscale().resize(16, 16, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  return [...data].map((v) => (v > mean ? 1 : 0));
}
if (excludedPaths.length) {
  const excluded = [];
  for (const p of excludedPaths) {
    if ((await stat(p)).isDirectory()) excluded.push(...(await walk(p)));
    else excluded.push(p);
  }
  excluded.splice(0, excluded.length, ...excluded.filter((f) => RASTER_EXT.has(extname(f).toLowerCase())));
  const md5 = async (f) => createHash('md5').update(await readFile(f)).digest('hex');
  const exHashes = [];
  for (const f of excluded) exHashes.push({ f, md5: await md5(f), ah: await ahash(f) });
  inc('excluded originals compared', excluded.length);
  for (const file of files.filter((f) => RASTER_EXT.has(extname(f).toLowerCase()))) {
    inc('dist images compared');
    const m = await md5(file);
    const ah = await ahash(file);
    for (const ex of exHashes) {
      if (ex.md5 === m) fail(`${toUrlPath(file)} is a byte copy of excluded ${ex.f}`);
      const dist = ah.reduce((n, v, i) => n + (v !== ex.ah[i] ? 1 : 0), 0);
      if (dist <= 20) fail(`${toUrlPath(file)} looks like excluded ${ex.f} (hash distance ${dist}/256)`);
      const key = 'nearest look-alike distance (of 256; 20 or less fails)';
      count[key] = Math.min(count[key] ?? 256, dist);
    }
  }
} else {
  notes.push('excluded-image hash comparison skipped (pass --excluded <folder> to run it)');
}

// ---------- report ----------
console.log('Counts:');
for (const [k, v] of Object.entries(count)) console.log(`  ${k}: ${v}`);
for (const n of [...new Set(notes)]) console.log(`note: ${n}`);
if (failures.length) {
  console.log(`\nFAILED: ${failures.length} problem(s)`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exit(1);
}
console.log('\nAll dist checks passed.');
