// Screenshots of the built site (dist/) for review.
// Usage: npm run build && node scripts/shoot.mjs [name-filter ...]
// Needs a local Chrome/Chromium: set CHROME=/path/to/chrome (default /usr/bin/google-chrome).
// Output: shots/<page>-<device>-<theme>[-zh].png
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4400;
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME ?? '/usr/bin/google-chrome';

const PAGES = [
  ['home', '/'],
  ['about', '/about/'],
  ['case-02', '/storytelling/case-02/'],
  ['analysis', '/computation/analysis-in-motion/'],
  ['architect', '/architect/'],
  ['storytelling', '/storytelling/'],
];
const SHOTS = [];
for (const [name, path] of PAGES) {
  SHOTS.push([`${name}-desktop-light`, path, 1440, 'light']);
  SHOTS.push([`${name}-desktop-dark`, path, 1440, 'dark']);
  SHOTS.push([`${name}-mobile-light`, path, 390, 'light']);
}
SHOTS.push(['home-desktop-light-zh', '/zh/', 1440, 'light']);
SHOTS.push(['case-02-desktop-light-zh', '/zh/storytelling/case-02/', 1440, 'light']);
SHOTS.push(['about-desktop-light-zh', '/zh/about/', 1440, 'light']);
SHOTS.push(['architect-desktop-light-zh', '/zh/architect/', 1440, 'light']);
SHOTS.push(['analysis-desktop-light-zh', '/zh/computation/analysis-in-motion/', 1440, 'light']);
SHOTS.push(['design-desktop-light', '/design/', 1440, 'light']);
SHOTS.push(['design-mobile-light', '/design/', 390, 'light']);
SHOTS.push(['notes-desktop-dark-zh', '/zh/notes/', 1440, 'dark']);

// After `SHOW_DRAFTS=1 npm run build`, run with DRAFT_SHOTS=1 to review drafts
// (e.g. the home page with three selected works). Not for production.
if (process.env.DRAFT_SHOTS === '1') {
  SHOTS.length = 0;
  SHOTS.push(['drafts-home-desktop-light', '/', 1440, 'light']);
  SHOTS.push(['drafts-home-desktop-dark', '/', 1440, 'dark']);
  SHOTS.push(['drafts-shuang-jiazi-desktop-light', '/storytelling/shuang-jiazi/', 1440, 'light']);
  SHOTS.push(['drafts-shuang-jiazi-desktop-dark', '/storytelling/shuang-jiazi/', 1440, 'dark']);
  SHOTS.push(['drafts-shuang-jiazi-mobile-light-zh', '/zh/storytelling/shuang-jiazi/', 390, 'light']);
}

// Vimeo is not reachable from the screenshot sandbox. The player frame is
// answered with a labelled stub so the layout can be reviewed; the real page
// embeds the real player.
const VIMEO_STUB = `<!doctype html><html><body style="margin:0;height:100vh;display:grid;place-items:center;background:#111;color:#bbb;font:14px/1.4 monospace">Vimeo player (not loaded in offline screenshot)</body></html>`;

const filters = process.argv.slice(2);
const server = await serve(join(ROOT, 'dist'), PORT);
await mkdir(join(ROOT, 'shots'), { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
try {
  for (const [name, path, width, theme] of SHOTS) {
    if (filters.length && !filters.some((f) => name.includes(f))) continue;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    await ctx.addInitScript((t) => localStorage.setItem('yl-theme', t), theme);
    await ctx.route('https://player.vimeo.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: VIMEO_STUB }));
    const page = await ctx.newPage();
    const logs = [];
    page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && logs.push(`${m.type()}: ${m.text()}`));
    page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(async () => {
      const step = innerHeight * 0.8;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      scrollTo(0, 0);
      const shown = [...document.images].filter((i) => i.getClientRects().length);
      await Promise.all(shown.map((i) => (i.complete ? 1 : new Promise((r) => (i.onload = i.onerror = r)))));
    });
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const info = await page.evaluate(() => {
      const de = document.documentElement;
      const broken = [...document.images].filter((i) => i.getClientRects().length && !(i.complete && i.naturalWidth)).map((i) => i.currentSrc || i.src);
      return { sw: de.scrollWidth, cw: de.clientWidth, h: de.scrollHeight, broken };
    });
    await page.screenshot({ path: join(ROOT, 'shots', `${name}.png`), fullPage: true });
    console.log(`${name}: ${info.cw}px wide, page ${info.h}px${info.sw > info.cw ? ` OVERFLOW ${info.sw}` : ''}${info.broken.length ? ` BROKEN ${info.broken.join(', ')}` : ''}`);
    for (const l of logs) console.log(`  ${l}`);
    await ctx.close();
  }
  // The enlarge dialog in the Screening theme (viewport only).
  if (!filters.length || filters.some((f) => 'case-02-zoom-dark'.includes(f))) {
    if (process.env.DRAFT_SHOTS !== '1') {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      await ctx.addInitScript(() => localStorage.setItem('yl-theme', 'dark'));
      const page = await ctx.newPage();
      await page.goto(`${BASE}/storytelling/case-02/`, { waitUntil: 'networkidle' });
      await page.click('.cover a[data-zoom]');
      await page.waitForFunction(() => document.querySelector('#zoom img')?.complete);
      await page.waitForTimeout(300);
      await page.screenshot({ path: join(ROOT, 'shots', 'case-02-zoom-dark.png') });
      console.log('case-02-zoom-dark: enlarge dialog, Screening theme');
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
