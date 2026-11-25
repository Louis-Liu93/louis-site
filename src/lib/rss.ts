import rss from '@astrojs/rss';
import { site } from '@/site.config';
import { HTML_LANG, localePath } from '@/i18n/ui';
import { COLUMNS, type Lang } from './columns';
import { entryPath, latestEntries } from './content';

/** RSS for one language: works and notes, newest first (undated entries last). */
export async function feed(lang: Lang) {
  const entries = (await latestEntries(lang, 50)).filter((e) => !e.data.draft);
  return rss({
    title: lang === 'zh' ? `${site.nameZh} ${site.name}` : site.name,
    description:
      lang === 'zh'
        ? '刘奕舟的作品和笔记：设计、计算、叙事。'
        : 'Works and notes by Yizhou Liu (刘奕舟): design, computation, storytelling.',
    site: new URL(localePath(lang, '/'), site.url).href,
    trailingSlash: true,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      `<language>${HTML_LANG[lang]}</language>`,
      `<atom:link href="${new URL(localePath(lang, '/rss.xml'), site.url).href}" rel="self" type="application/rss+xml"/>`,
    ].join(''),
    items: entries.map((e) => ({
      title: e.data.originalTitle ? `${e.data.originalTitle} ${lang === 'en' ? e.data.title : ''}`.trim() : e.data.title,
      link: entryPath(e),
      description: e.data.description ?? e.data.summary,
      pubDate: e.data.date,
      categories: [COLUMNS[e.data.column].name[lang], ...e.data.tags],
    })),
  });
}
