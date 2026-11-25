import type { Lang } from './columns';

/** Language of the page being rendered, from its URL (/zh/... is Chinese). */
export function langFromUrl(url: URL): Lang {
  return url.pathname === '/zh' || url.pathname.startsWith('/zh/') ? 'zh' : 'en';
}
