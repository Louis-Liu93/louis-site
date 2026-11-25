/**
 * Progressive enhancement only. Every page is complete without this script:
 * it adds the theme switch, the scroll readout and the enlarge dialog.
 */
const root = document.documentElement;
const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
const zh = root.lang === 'zh-Hans';

function store(k: string, v: string) {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* storage may be unavailable */
  }
}
function theme(): 'light' | 'dark' {
  const t = root.getAttribute('data-theme');
  if (t === 'light' || t === 'dark') return t;
  return mq && mq.matches ? 'dark' : 'light';
}

/* ---------- theme switch ---------- */
const themeBtns = document.querySelectorAll<HTMLButtonElement>('[data-set-theme]');
type YlWindow = Window & { ylPic?: (p: Element) => void };
function syncControls() {
  const t = theme();
  themeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === t)));
  // The priority picture switches its own source (see Plate.astro / Head.astro).
  document.querySelectorAll('picture[data-auto-theme]').forEach((p) => (window as YlWindow).ylPic?.(p));
  readout();
}
themeBtns.forEach((b) =>
  b.addEventListener('click', () => {
    const t = b.dataset.setTheme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', t);
    store('yl-theme', t);
    syncControls();
  }),
);
if (mq) mq.addEventListener('change', syncControls);

/* ---------- readout: depth in metres (sheet) or a timecode (screening) ---------- */
const rk = document.querySelector<HTMLElement>('.readout__k');
const rv = document.querySelector<HTMLElement>('.readout__v');
const pad = (n: number) => (n < 10 ? '0' : '') + n;
function readout() {
  if (!rk || !rv) return;
  const y = Math.max(0, window.scrollY || 0);
  if (theme() === 'dark') {
    const f = Math.floor(y / 4);
    rk.textContent = zh ? '时码' : 'TC';
    rv.textContent = `${pad(Math.floor(f / 90000))}:${pad(Math.floor(f / 1500) % 60)}:${pad(Math.floor(f / 25) % 60)}:${pad(f % 25)}`;
  } else {
    rk.textContent = zh ? '深度' : 'Depth';
    rv.textContent = `${(y / 100).toFixed(2)} m`;
  }
}
let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      readout();
      ticking = false;
    });
  },
  { passive: true },
);

/* ---------- enlarge dialog ----------
   Each zoomable plate is a link to its large image, so it works without JS.
   With JS, the link opens the native dialog instead (Escape and the Close
   button close it; focus returns to the plate). */
const dlg = document.getElementById('zoom') as HTMLDialogElement | null;
const dBody = dlg?.querySelector<HTMLElement>('.zoom__body') ?? null;
const dImg = dBody ? document.createElement('img') : null;
if (dBody && dImg) {
  dImg.decoding = 'async';
  dImg.alt = '';
  dBody.append(dImg);
}
const dTitle = dlg?.querySelector<HTMLElement>('.zoom__title') ?? null;
const dCap = dlg?.querySelector<HTMLElement>('.zoom__cap') ?? null;
const dFile = dlg?.querySelector<HTMLAnchorElement>('.zoom__file') ?? null;
let trigger: HTMLElement | null = null;

if (dlg && dImg && typeof dlg.showModal === 'function') {
  document.addEventListener('click', (e) => {
    const me = e as MouseEvent;
    if (me.button !== 0 || me.metaKey || me.ctrlKey || me.shiftKey || me.altKey) return;
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-zoom]');
    if (!a) return;
    e.preventDefault();
    const dark = theme() === 'dark';
    const src = (dark && a.dataset.zoomDark) || a.dataset.zoomLight || a.href;
    const w = (dark && a.dataset.zoomDarkW) || a.dataset.zoomW;
    const h = (dark && a.dataset.zoomDarkH) || a.dataset.zoomH;
    const shown = Array.from(a.querySelectorAll('img')).find((i) => i.getClientRects().length > 0);
    dImg.src = src;
    dImg.alt = shown?.alt ?? '';
    if (w && h) {
      dImg.width = Number(w);
      dImg.height = Number(h);
    }
    if (dTitle) dTitle.textContent = (dark && a.dataset.zoomTitleDark) || a.dataset.zoomTitle || '';
    if (dCap) dCap.textContent = (dark ? a.dataset.zoomCaptionDark : a.dataset.zoomCaption) ?? a.dataset.zoomCaption ?? '';
    if (dFile) dFile.href = src;
    trigger = a;
    dlg.showModal();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.querySelector('[data-zoom-close]')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => {
    trigger?.focus({ preventScroll: true });
    trigger = null;
  });
}

syncControls();
