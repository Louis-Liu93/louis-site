import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import type { Loader } from 'astro/loaders';
import type { SchemaContext } from 'astro/content/config';
import { z } from 'astro/zod';
import { COLUMN_IDS, LANGS } from './lib/columns';
import { readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Content lives in pairs: one folder per entry, one file per language.
 *
 *   src/content/works/<slug>/en.mdx
 *   src/content/works/<slug>/zh.mdx
 *   src/content/works/<slug>/images/...
 *
 * The folder name is the slug and the URL segment. The entry id is
 * "<slug>/<lang>". Files or folders starting with "_" are ignored.
 */
const PATTERN = '[^_]*/{en,zh}.{md,mdx}';

const schema = ({ image }: SchemaContext) =>
  z
    .object({
      /** Page title. For Chinese-titled works, the romanised or English title. */
      title: z.string().min(1),
      /** Original title in Chinese, e.g. 《双甲子》. Shown as the heading on cards. */
      originalTitle: z.string().optional(),
      subtitle: z.string().optional(),
      /** Short title for the title block and pager, e.g. "Case 02". */
      shortTitle: z.string().optional(),
      /**
       * One or two sentences. Used on cards, in the meta description,
       * RSS, llms.txt and JSON-LD. Keep it under about 160 characters.
       */
      summary: z.string().min(1).max(220),
      /** Meta description, if the summary is too short for search results. Under about 170 characters. */
      description: z.string().max(240).optional(),
      /** Extra card paragraphs. Supports [text](url) links only. */
      cardNotes: z.array(z.string()).default([]),
      /** Pull quote shown in the hero and on the home card. */
      quote: z.string().optional(),
      column: z.enum(COLUMN_IDS),
      lang: z.enum(LANGS),
      /** Publication date. Leave it out when it is not known; never guess. */
      date: z.coerce.date().optional(),
      /** Year of the work, if known (display only). */
      year: z.number().int().min(1990).max(2100).optional(),
      draft: z.boolean().default(false),
      /** wip = work in progress; excerpts = excerpts published (e.g. in the Showreel); released = complete. */
      status: z.enum(['wip', 'excerpts', 'released']).optional(),
      /** Short labels shown as flags, e.g. "Original concept". */
      flags: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      cover: z
        .object({
          /** Source for the Sheet (light) theme. */
          light: image(),
          /** Source for the Screening (dark) theme. Must share the light source's ratio. */
          dark: image().optional(),
          alt: z.string().min(1),
          altDark: z.string().optional(),
          /** Bold lead of the caption, e.g. "Front elevation." */
          title: z.string().optional(),
          titleDark: z.string().optional(),
          caption: z.string().optional(),
          captionDark: z.string().optional(),
          /** Label for the ratio strip, e.g. "render", "animation frame". */
          format: z.string().optional(),
        })
        .optional(),
      /** No cover yet: what the cover image should be (shown in a placeholder frame). */
      placeholder: z.string().optional(),
      /** Rows for the drawing title block on the work page. */
      facts: z.array(z.object({ k: z.string(), v: z.string() })).default([]),
      /** Credit line shown at the end of the page. */
      credit: z.string().optional(),
      /** Position on the home page "Selected work" list (1 = lead). Leave out to keep it off the home page. */
      featured: z.number().int().positive().optional(),
      /** Order within its column page (lower first). */
      order: z.number().default(50),
      /** The main video, only when a real address exists. */
      video: z
        .object({
          platform: z.enum(['vimeo', 'bilibili', 'youtube']),
          url: z.url(),
          embedUrl: z.url().optional(),
          title: z.string(),
          /** true when the video is the work itself; false when the work only appears as an excerpt. */
          isWork: z.boolean().default(false),
          /** true when this is the site Showreel: Chinese pages then follow site.showreel (Bilibili copy if set). */
          showreel: z.boolean().default(false),
        })
        .optional(),
    })
    .strict();

/**
 * The glob loader warns when a folder has no entries. Notes start empty,
 * so this wrapper skips the glob quietly until the first note is added.
 */
function pairedGlob(base: string): Loader {
  const inner = glob({ base, pattern: PATTERN });
  return {
    name: `paired-glob:${base}`,
    load: async (context) => {
      const dir = join(process.cwd(), base);
      const hasEntries =
        existsSync(dir) &&
        readdirSync(dir).some((name) => {
          if (name.startsWith('_')) return false;
          const sub = join(dir, name);
          return (
            statSync(sub).isDirectory() &&
            readdirSync(sub).some((f) => /^(en|zh)\.mdx?$/.test(f))
          );
        });
      if (!hasEntries) {
        context.store.clear();
        return;
      }
      return inner.load(context);
    },
  };
}

const works = defineCollection({ loader: pairedGlob('src/content/works'), schema });
const notes = defineCollection({ loader: pairedGlob('src/content/notes'), schema });

export const collections = { works, notes };
