import { site } from '@/site.config';
import { localePath } from '@/i18n/ui';
import { COLUMN_LIST, type Lang } from './columns';
import { counterpart, entriesFor, isoDate, slugOf, type Entry } from './content';

type Text = Record<Lang, string>;

export interface PublicPage {
  /** Path without the language prefix. */
  path: string;
  title: Text;
  description: Text;
  lastmod?: string;
  kind: 'home' | 'page' | 'column' | 'work' | 'note';
  entry?: Record<Lang, Entry>;
}

/**
 * Every public, indexable page pair (English and Chinese). The sitemap, RSS
 * and llms.txt are generated from this list. Drafts are never included,
 * even when SHOW_DRAFTS=1.
 */
export async function publicPages(): Promise<PublicPage[]> {
  const pages: PublicPage[] = [
    {
      path: '/',
      kind: 'home',
      title: { en: `${site.name}: index`, zh: `${site.nameZh}：首页` },
      description: {
        en: 'Selected work, the three lines of practice, latest entries and platforms.',
        zh: '精选作品、三条实践主线、最近更新和发布平台。',
      },
    },
    {
      path: '/about/',
      kind: 'page',
      title: { en: 'About', zh: '关于' },
      description: {
        en: 'Profile, experience at NBBJ Shanghai and Killa Design, credentials, ToolCat, platforms and contact.',
        zh: '简介，NBBJ 上海与 Killa Design 的经历，资格，ToolCat，平台与联系方式。',
      },
    },
    {
      path: '/architect/',
      kind: 'page',
      title: { en: 'For recruiters', zh: '招聘方入口' },
      description: {
        en: 'For recruiters in architectural design: positioning, design, computation and storytelling with links to public work, contact. Professional work on request.',
        zh: '面向建筑设计岗位招聘方：定位，设计、计算、叙事三个方向及公开作品链接，联系方式。职业项目资料可应要求提供。',
      },
    },
    ...COLUMN_LIST.map((c) => ({
      path: `/${c.id}/`,
      kind: 'column' as const,
      title: { en: `${c.n} ${c.name.en}`, zh: `${c.n} ${c.name.zh}` },
      description: { en: c.statement.en, zh: c.statement.zh },
    })),
  ];

  const ordered = (await entriesFor('en'))
    .filter((e) => !e.data.draft)
    .sort((a, b) => (a.data.featured ?? 999) - (b.data.featured ?? 999) || a.data.order - b.data.order);
  for (const en of ordered) {
    const zh = await counterpart(en);
    if (!zh) continue;
    pages.push({
      path: `/${en.data.column}/${slugOf(en)}/`,
      kind: en.collection === 'notes' ? 'note' : 'work',
      title: {
        en: en.data.originalTitle ? `${en.data.title} ${en.data.originalTitle}` : en.data.title,
        zh: zh.data.originalTitle ?? zh.data.title,
      },
      description: { en: en.data.description ?? en.data.summary, zh: zh.data.description ?? zh.data.summary },
      lastmod: isoDate(en.data.date),
      entry: { en, zh },
    });
  }
  return pages;
}

export function urlsFor(path: string): Record<Lang, string> {
  return {
    en: new URL(localePath('en', path), site.url).href,
    zh: new URL(localePath('zh', path), site.url).href,
  };
}
