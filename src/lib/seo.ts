import { site } from '@/site.config';
import { HTML_LANG, type Lang } from '@/i18n/ui';
import { isoDate, type Entry } from './content';
import { showreelFor } from './showreel';

export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

export function absolute(path: string): string {
  return new URL(path, site.url).href;
}

const PERSON_DESCRIPTION: Record<Lang, string> = {
  en: 'PRC Class 1 Registered Architect practising in Dubai. Experience at NBBJ Shanghai and Killa Design. As ToolCat (工具猫) he makes architectural films, parametric animations and design content.',
  zh: '在迪拜执业的中国一级注册建筑师，有 NBBJ 上海和 Killa Design 的工作经历。以 ToolCat（工具猫）的身份创作建筑影片、参数化动画和设计内容。',
};

export function personNode(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.name,
    alternateName: [...site.alternateNames],
    jobTitle: site.jobTitle,
    description: PERSON_DESCRIPTION[lang],
    url: absolute(lang === 'zh' ? '/zh/about/' : '/about/'),
    address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: site.countryCode },
    knowsAbout: ['Architectural design', 'Computational design', 'Parametric design', 'Architectural film', 'Architectural visualisation'],
    sameAs: site.platforms.filter((p) => p.profile && p.url).map((p) => p.url as string),
  };
}

export function websiteNode(lang: Lang) {
  const name = lang === 'zh' ? site.nameZh : site.name;
  const other = lang === 'zh' ? site.name : site.nameZh;
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: absolute('/'),
    name,
    alternateName: [other, ...site.alternateNames.filter((n) => n !== name && n !== other)],
    inLanguage: [HTML_LANG.en, HTML_LANG.zh],
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    description:
      lang === 'zh'
        ? '刘奕舟的个人网站：设计、计算、叙事与笔记，中英双语。'
        : 'Personal site of Yizhou Liu (刘奕舟): design, computation, storytelling and notes, in English and Chinese.',
  };
}

export function breadcrumbNode(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

export function creativeWorkNode(entry: Entry, url: string, imageUrl: string | undefined) {
  const d = entry.data;
  const node: Record<string, unknown> = {
    '@type': entry.collection === 'notes' ? 'Article' : 'CreativeWork',
    '@id': `${absolute(url)}#work`,
    name: d.originalTitle ? `${d.originalTitle} ${d.title}` : d.title,
    headline: d.title,
    description: d.summary,
    url: absolute(url),
    inLanguage: HTML_LANG[d.lang],
    author: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
  if (d.subtitle) node.alternativeHeadline = d.subtitle;
  if (imageUrl) node.image = imageUrl;
  const published = isoDate(d.date);
  if (published) node.datePublished = published;
  if (d.tags.length) node.keywords = d.tags.join(', ');
  if (d.status === 'wip') node.creativeWorkStatus = 'Work in progress';
  if (d.video) {
    const sr = d.video.showreel ? showreelFor(d.lang) : null;
    const videoUrl = sr ? sr.url : d.video.url;
    // A VideoObject needs a real thumbnail and upload date. Only a video that is
    // the work itself, with a known date and a cover frame, gets one; otherwise
    // the video page is linked as a related work.
    if (d.video.isWork && published && imageUrl) {
      node.video = {
        '@type': 'VideoObject',
        name: d.video.title,
        description: d.summary,
        url: d.video.url,
        ...(d.video.embedUrl ? { embedUrl: d.video.embedUrl } : {}),
        thumbnailUrl: imageUrl,
        uploadDate: published,
      };
    } else {
      node.subjectOf = { '@type': 'CreativeWork', name: d.video.title, url: videoUrl };
    }
  }
  return node;
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
