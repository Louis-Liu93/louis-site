import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { COLUMNS, type ColumnId, type Lang } from './columns';
import { localePath } from '@/i18n/ui';
import { showreelFor } from './showreel';

/**
 * Drafts are left out of pages, lists, the sitemap, RSS and llms.txt.
 * Run with SHOW_DRAFTS=1 to preview them locally (never in production).
 */
export const SHOW_DRAFTS = process.env.SHOW_DRAFTS === '1';

export type Entry = CollectionEntry<'works'> | CollectionEntry<'notes'>;

export function slugOf(entry: Entry): string {
  return entry.id.split('/')[0];
}

export function entryPath(entry: Entry): string {
  return localePath(entry.data.lang, `/${entry.data.column}/${slugOf(entry)}/`);
}

let cache: Promise<Entry[]> | undefined;

/** Every entry that will be built, validated once per build. */
export function allEntries(): Promise<Entry[]> {
  cache ??= load();
  return cache;
}

/** True when the collection folder holds at least one entry (avoids Astro's empty-collection warning). */
function hasEntries(collection: string): boolean {
  const dir = join(process.cwd(), 'src/content', collection);
  if (!existsSync(dir)) return false;
  return readdirSync(dir, { withFileTypes: true }).some(
    (d) => d.isDirectory() && !d.name.startsWith('_') && readdirSync(join(dir, d.name)).some((f) => /^(en|zh)\.mdx?$/.test(f)),
  );
}

async function load(): Promise<Entry[]> {
  const works = await getCollection('works');
  const notes = hasEntries('notes') ? await getCollection('notes') : [];
  const errors: string[] = [];

  for (const e of works) {
    if (e.data.column === 'notes') errors.push(`works/${e.id}: column "notes" belongs in src/content/notes/`);
  }
  for (const e of notes) {
    if (e.data.column !== 'notes') errors.push(`notes/${e.id}: column must be "notes"`);
  }

  const all: Entry[] = [...works, ...notes];
  const bySlug = new Map<string, Entry[]>();
  for (const e of all) {
    const [slug, langFromFile] = e.id.split('/');
    if (langFromFile !== e.data.lang) {
      errors.push(`${e.collection}/${e.id}: file says "${langFromFile}" but frontmatter lang is "${e.data.lang}"`);
    }
    const key = `${e.collection}:${slug}`;
    bySlug.set(key, [...(bySlug.get(key) ?? []), e]);
  }
  for (const [key, list] of bySlug) {
    const langs = list.map((e) => e.data.lang).sort().join(',');
    if (langs !== 'en,zh') errors.push(`${key}: needs exactly one en and one zh file (found: ${langs || 'none'})`);
    if (list.length === 2) {
      const [a, b] = list;
      if (a.data.draft !== b.data.draft) errors.push(`${key}: en and zh must share the same draft value`);
      if (a.data.column !== b.data.column) errors.push(`${key}: en and zh must share the same column`);
      if (String(a.data.date ?? '') !== String(b.data.date ?? '')) errors.push(`${key}: en and zh must share the same date`);
    }
  }
  if (errors.length) throw new Error(`Content check failed:\n  - ${errors.join('\n  - ')}`);

  return all.filter((e) => SHOW_DRAFTS || !e.data.draft);
}

function byOrder(a: Entry, b: Entry): number {
  return a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);
}

export async function entriesFor(lang: Lang): Promise<Entry[]> {
  return (await allEntries()).filter((e) => e.data.lang === lang);
}

export async function columnEntries(lang: Lang, column: ColumnId): Promise<Entry[]> {
  return (await entriesFor(lang)).filter((e) => e.data.column === column).sort(byOrder);
}

export async function featuredEntries(lang: Lang): Promise<Entry[]> {
  return (await entriesFor(lang))
    .filter((e) => e.data.featured !== undefined)
    .sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0));
}

/** Newest first. Undated entries follow the dated ones: by year if known, then home-page order, then column. */
export async function latestEntries(lang: Lang, limit = 8): Promise<Entry[]> {
  const list = await entriesFor(lang);
  return list
    .sort((a, b) => {
      const da = a.data.date?.getTime();
      const db = b.data.date?.getTime();
      if (da !== undefined && db !== undefined) return db - da;
      if (da !== undefined) return -1;
      if (db !== undefined) return 1;
      const ya = a.data.year ?? 0;
      const yb = b.data.year ?? 0;
      if (ya !== yb) return yb - ya;
      const fa = a.data.featured ?? 999;
      const fb = b.data.featured ?? 999;
      if (fa !== fb) return fa - fb;
      return COLUMNS[a.data.column].n.localeCompare(COLUMNS[b.data.column].n) || byOrder(a, b);
    })
    .slice(0, limit);
}

export async function counterpart(entry: Entry): Promise<Entry | undefined> {
  const slug = slugOf(entry);
  return (await allEntries()).find(
    (e) => e.collection === entry.collection && slugOf(e) === slug && e.data.lang !== entry.data.lang,
  );
}

/** Drawing number, e.g. "03.1" for the first entry in Storytelling. */
export async function sheetNumber(entry: Entry): Promise<string> {
  const list = await columnEntries(entry.data.lang, entry.data.column);
  const i = list.findIndex((e) => e.id === entry.id);
  return `${COLUMNS[entry.data.column].n}.${i + 1}`;
}

/**
 * Typographic tidy-up for display titles: keep a dash with the word before it
 * and keep a short last word (e.g. "Case 02") with its neighbour, so titles do
 * not break as "Case / 02".
 */
export function displayTitle(title: string): string {
  return title.replace(/ — /g, '\u00a0— ').replace(/ (\S{1,3})$/, '\u00a0$1');
}

/**
 * Minimal inline formatter for card notes: escapes HTML, then turns [text](url)
 * into links. The URL `showreel:` points to the Showreel for the page language
 * (Bilibili copy on Chinese pages when configured).
 */
export function inlineLinks(text: string, lang: Lang = 'en'): string {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return esc.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) =>
    `<a href="${href === 'showreel:' ? showreelFor(lang).url : href}">${label}</a>`);
}

/** True when the text links to the Showreel (see inlineLinks). */
export function mentionsShowreel(text: string): boolean {
  return /\]\((showreel:|https:\/\/vimeo\.com\/)/.test(text);
}

/** Strip [text](url) to text, for plain-text outputs. */
export function plainLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1');
}

/**
 * "Platform" column in Latest: where the work itself can be watched. Entries
 * that live on this site only show nothing here; entries whose video only
 * contains excerpts say so ("Excerpts on Vimeo").
 */
export function platformLabel(entry: Entry, lang: Lang): string {
  const v = entry.data.video;
  if (!v) return '';
  const platform = v.showreel ? showreelFor(lang).platform : v.platform;
  const name = { vimeo: 'Vimeo', bilibili: lang === 'zh' ? '哔哩哔哩' : 'Bilibili', youtube: 'YouTube' }[platform];
  if (v.isWork) return name;
  return lang === 'zh' ? `节选见 ${name}` : `Excerpts on ${name}`;
}

export function isoDate(d?: Date): string | undefined {
  return d ? d.toISOString().slice(0, 10) : undefined;
}
