// Browser checks on the built site (dist/), with a local Chrome.
//   npm run build && node scripts/check-browser.mjs
// For every page at 380, 390, 768, 1024 and 1440 px wide, in both themes:
//   no horizontal overflow, no text under 12px, no JavaScript errors.
// Plus: pages read complete with JavaScript disabled, one image per plate per
// theme, the enlarge dialog opens and closes with the keyboard, and no request
// leaves for Google Fonts. Set CHROME=/path/to/chrome if not /usr/bin/google-chrome.
import { chromium } from 'playwright-core';
import { readdir } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const PORT = 4401;
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME ?? '/usr/bin/google-chrome';
const WIDTHS = [380, 390, 768, 1024, 1440];
const THEMES = ['light', 'dark'];
const VIMEO_STUB = '<!doctype html><title>stub</title><body style="margin:0;background:#111"></body>';

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const pages = (await walk(DIST))
  .filter((f) => f.endsWith('index.html'))
  .map((f) => '/' + relative(DIST, f).split(sep).join('/').replace(/index\.html$/, ''))
  .sort();
pages.push('/this-page-does-not-exist/', '/zh/this-page-does-not-exist/');

const failures = [];
const fail = (m) => failures.push(m);
let loads = 0;
const heights = new Map(); // `${path}@${width}` -> { light, dark }

const server = await serve(DIST, PORT);
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });

async function newContext(opts, theme) {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', ...opts });
  if (theme) await ctx.addInitScript((t) => localStorage.setItem('yl-theme', t), theme);
  await ctx.route('https://player.vimeo.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: VIMEO_STUB }));
  return ctx;
}

const MEASURE = () => {
  const de = document.documentElement;
  const vw = de.clientWidth;
  const over = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (!r.width || el.closest('.skip, dialog:not([open])')) continue;
    if (r.right > vw + 0.5 || r.left < -0.5) {
      const cs = getComputedStyle(el);
      if (cs.display !== 'none' && cs.visibility !== 'hidden' && cs.position !== 'fixed') over.push(`${el.tagName.toLowerCase()}.${el.className} [${Math.round(r.left)}, ${Math.round(r.right)}]`);
    }
  }
  const small = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.nodeValue.trim()) continue;
    const el = n.parentElement;
    if (!el || el.closest('script, style, noscript, .vh, dialog:not([open])')) continue;
    if (!el.getClientRects().length) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 12) small.add(`${fs}px "${n.nodeValue.trim().slice(0, 30)}" in ${el.tagName.toLowerCase()}.${el.className}`);
  }
  return { sw: de.scrollWidth, vw, h: de.scrollHeight, over: over.slice(0, 5), small: [...small].slice(0, 5), theme: de.getAttribute('data-theme') };
};

try {
  // ---------- 1. every page × width × theme ----------
  for (const width of WIDTHS) {
    for (const theme of THEMES) {
      const ctx = await newContext({ viewport: { width, height: 900 } }, theme);
      const page = await ctx.newPage();
      let errors = [];
      page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
      page.on('console', (m) => m.type() === 'error' && !/404 \(Not Found\)/.test(m.text()) && errors.push(`console: ${m.text()}`));
      page.on('request', (r) => /googleapis|gstatic/.test(r.url()) && errors.push(`request to ${r.url()}`));
      for (const path of pages) {
        errors = [];
        await page.goto(BASE + path, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        loads++;
        const m = await page.evaluate(MEASURE);
        const tag = `${path} @${width} ${theme}`;
        const hk = `${path}@${width}`;
        heights.set(hk, { ...(heights.get(hk) ?? {}), [theme]: m.h });
        if (m.theme !== theme) fail(`${tag}: theme not applied (${m.theme})`);
        if (m.sw > m.vw) fail(`${tag}: horizontal overflow ${m.sw} > ${m.vw}: ${m.over.join('; ')}`);
        if (m.small.length) fail(`${tag}: text under 12px: ${m.small.join('; ')}`);
        for (const e of errors) fail(`${tag}: ${e}`);
      }
      await ctx.close();
    }
  }
  console.log(`layout: ${pages.length} pages × ${WIDTHS.length} widths × ${THEMES.length} themes = ${loads} page loads`);
  let same = 0;
  for (const [k, v] of heights) {
    if (v.light === v.dark) same++;
    else fail(`${k}: page height differs by theme (light ${v.light}px, dark ${v.dark}px)`);
  }
  console.log(`page height identical in both themes: ${same} of ${heights.size} page × width pairs`);

  // ---------- 2. one visible image per plate, correct source per theme ----------
  for (const scheme of ['light', 'dark']) {
    for (const stored of [null, scheme === 'light' ? 'dark' : 'light']) {
      const ctx = await newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme }, stored);
      const page = await ctx.newPage();
      const requested = new Set();
      page.on('request', (r) => /\/_astro\/.*\.(avif|webp|jpg|png)$/.test(r.url()) && requested.add(r.url().split('/').pop()));
      await page.goto(`${BASE}/storytelling/case-02/`, { waitUntil: 'load' });
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
      });
      await page.waitForLoadState('networkidle');
      const want = stored ?? scheme;
      const other = want === 'dark' ? 'light' : 'dark';
      const r = await page.evaluate(() => ({
        plates: [...document.querySelectorAll('.plate--img')].map((p) => [...p.querySelectorAll('picture')].filter((x) => getComputedStyle(x).display !== 'none').length),
        cover: (() => {
          const img = document.querySelector('.cover picture[data-auto-theme] img');
          return img ? { src: img.currentSrc.split('/').pop(), alt: img.alt, loading: img.getAttribute('loading'), fp: img.getAttribute('fetchpriority') } : null;
        })(),
      }));
      const bad = r.plates.filter((n) => n !== 1);
      if (bad.length) fail(`case-02 (OS ${scheme}, stored ${stored}): ${bad.length} plates show ${bad.join(',')} images`);
      if (!r.cover) fail('case-02: priority cover picture not found');
      else {
        if (!r.cover.src.startsWith(`front-elevation-${want}`)) fail(`case-02 (OS ${scheme}, stored ${stored}): cover shows ${r.cover.src}, expected the ${want} source`);
        if (r.cover.loading !== 'eager' || r.cover.fp !== 'high') fail('case-02: cover is not eager + fetchpriority=high');
        if (want === 'dark' && !/night/.test(r.cover.alt)) fail(`case-02 (OS ${scheme}, stored ${stored}): cover alt not switched to the dark text`);
      }
      const hidden = [...requested].filter((f) => f.startsWith(`front-elevation-${other}`));
      // Only when the stored choice overrides the system theme may the browser
      // have started the system-theme source before the page script corrects it.
      if (hidden.length && stored === null) fail(`case-02 (OS ${scheme}): downloaded the hidden cover source: ${hidden.join(', ')}`);
      console.log(`theme sources: OS ${scheme}, stored ${stored ?? 'none'} -> ${want}; ${r.plates.length} plates each show one image; cover ${r.cover?.src}; hidden-source downloads: ${hidden.length}${stored ? ' (override case)' : ''}`);
      await ctx.close();
    }
  }
  // switching theme at runtime swaps the cover source and alt
  {
    const ctx = await newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light' }, null);
    const page = await ctx.newPage();
    await page.goto(`${BASE}/storytelling/case-02/`, { waitUntil: 'networkidle' });
    await page.click('[data-set-theme="dark"]');
    await page.waitForFunction(() => /front-elevation-dark/.test(document.querySelector('.cover img').currentSrc), null, { timeout: 5000 }).catch(() => {});
    const after = await page.evaluate(() => {
      const img = document.querySelector('.cover img');
      return { src: img.currentSrc.split('/').pop(), alt: img.alt, h: document.documentElement.scrollHeight };
    });
    if (!after.src.startsWith('front-elevation-dark') || !/night/.test(after.alt)) fail(`theme switch: cover did not switch to the dark source (${after.src})`);
    console.log(`theme switch at runtime: cover -> ${after.src}; alt -> "${after.alt.slice(0, 40)}…"`);
    await ctx.close();
  }

  // ---------- 3. JavaScript disabled ----------
  for (const path of ['/', '/zh/', '/storytelling/case-02/', '/zh/storytelling/case-02/']) {
    const read = async (js) => {
      const ctx = await newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: js }, null);
      const page = await ctx.newPage();
      await page.goto(BASE + path, { waitUntil: 'load' });
      if (js) {
        await page.evaluate(async () => {
          for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
            scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 30));
          }
        });
      }
      await page.waitForLoadState('networkidle');
      const out = await page.evaluate(() => {
        const main = document.querySelector('main');
        const imgs = [...main.querySelectorAll('img')].filter((i) => i.getClientRects().length);
        return {
          text: main.innerText.replace(/\s+/g, ' ').trim(),
          headings: [...main.querySelectorAll('h1,h2,h3')].map((h) => h.innerText.trim()),
          imgs: imgs.length,
          loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
        };
      });
      await ctx.close();
      return out;
    };
    const on = await read(true);
    const off = await read(false);
    const same = on.text === off.text;
    if (!same) fail(`${path}: main text differs with JS disabled (${on.text.length} vs ${off.text.length} chars)`);
    if (on.headings.join('|') !== off.headings.join('|')) fail(`${path}: headings differ with JS disabled`);
    if (off.loaded !== off.imgs) fail(`${path}: ${off.imgs - off.loaded} images not loaded with JS disabled`);
    console.log(`no-JS ${path}: ${off.text.length} chars of main text (same as with JS: ${same}), ${off.headings.length} headings, ${off.loaded}/${off.imgs} images loaded`);
  }

  // ---------- 4. enlarge dialog ----------
  {
    const ctx = await newContext({ viewport: { width: 1440, height: 900 } }, 'light');
    const page = await ctx.newPage();
    await page.goto(`${BASE}/storytelling/case-02/`, { waitUntil: 'load' });
    const trigger = page.locator('a[data-zoom]').nth(1);
    await trigger.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    const open = await page.evaluate(() => {
      const d = document.getElementById('zoom');
      const img = d.querySelector('img');
      return { open: d.open, src: img?.getAttribute('src'), alt: img?.alt, title: d.querySelector('.zoom__title').textContent };
    });
    if (!open.open || !open.src || !open.alt) fail(`zoom: dialog did not open with an image and alt (${JSON.stringify(open)})`);
    await page.waitForFunction(() => document.querySelector('#zoom img')?.complete);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    const after = await page.evaluate(() => ({ open: document.getElementById('zoom').open, focus: document.activeElement?.hasAttribute('data-zoom') }));
    if (after.open) fail('zoom: Escape did not close the dialog');
    if (!after.focus) fail('zoom: focus did not return to the plate');
    // close button and backdrop
    await trigger.click();
    await page.click('.zoom__close');
    const closed = await page.evaluate(() => !document.getElementById('zoom').open);
    if (!closed) fail('zoom: Close button did not close the dialog');
    console.log(`zoom dialog: opens on Enter (${open.title}), Escape closes it: ${!after.open}, focus returns: ${after.focus}, Close button works: ${closed}`);
    await ctx.close();
  }
  {
    const ctx = await newContext({ viewport: { width: 1440, height: 900 } }, 'dark');
    const page = await ctx.newPage();
    await page.goto(`${BASE}/storytelling/case-02/`, { waitUntil: 'load' });
    await page.locator('.cover a[data-zoom]').click();
    await page.waitForTimeout(200);
    const d = await page.evaluate(() => ({
      title: document.querySelector('.zoom__title').textContent,
      cap: document.querySelector('.zoom__cap').textContent,
      src: document.querySelector('#zoom img').getAttribute('src'),
    }));
    if (!/^Shot 01 · Front elevation at night\./.test(d.title)) fail(`zoom (dark): title is "${d.title}"`);
    if (!/front-elevation-dark/.test(d.src)) fail(`zoom (dark): opened ${d.src}`);
    console.log(`zoom dialog in Screening theme: "${d.title}" / "${d.cap}" / ${d.src.split('/').pop()}`);
    await ctx.close();
  }

  // ---------- 5. fonts ----------
  for (const [path, wants] of [
    ['/', ['IBM Plex Sans', 'IBM Plex Mono', 'Source Serif 4 Variable', 'Noto Serif SC']],
    ['/zh/', ['Noto Sans SC', 'Noto Serif SC', 'IBM Plex Mono', 'Source Serif 4 Variable']],
  ]) {
    const ctx = await newContext({ viewport: { width: 1440, height: 900 } }, 'light');
    const page = await ctx.newPage();
    const fontReqs = [];
    page.on('request', (r) => r.resourceType() === 'font' && fontReqs.push(r.url()));
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const fams = await page.evaluate(() => [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`))]);
    const external = fontReqs.filter((u) => !u.startsWith(BASE));
    if (external.length) fail(`fonts ${path}: external font requests: ${external.join(', ')}`);
    for (const want of wants) if (!fams.some((f) => f.startsWith(want))) fail(`fonts: ${want} not loaded on ${path}`);
    console.log(`fonts on ${path}: ${fontReqs.length} font files, all local; loaded: ${fams.join(', ')}`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.log(`\nFAILED: ${failures.length} problem(s)`);
  for (const f of failures.slice(0, 80)) console.log(`  - ${f}`);
  process.exit(1);
}
console.log('\nAll browser checks passed.');
