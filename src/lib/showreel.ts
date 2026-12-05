import { site } from '@/site.config';
import type { Lang } from './columns';

/** The China notice shown on Chinese pages while the Showreel is only on Vimeo. */
export const CHINA_NOTICE = '视频托管在 Vimeo，中国大陆网络可能无法播放。';

export interface ShowreelTarget {
  platform: 'vimeo' | 'bilibili';
  /** Display name, e.g. "Vimeo", "哔哩哔哩". */
  name: string;
  url: string;
  embedUrl: string | null;
  /** Text for the China notice, or null when none is needed. */
  notice: string | null;
}

/**
 * Where the Showreel is watched on a page in this language. Chinese pages use
 * the Bilibili copy when site.showreel.bilibiliUrl is set; otherwise Vimeo plus
 * the China notice. English pages always use Vimeo.
 */
export function showreelFor(lang: Lang): ShowreelTarget {
  const s = site.showreel;
  if (lang === 'zh' && s.bilibiliUrl) {
    return { platform: 'bilibili', name: '哔哩哔哩', url: s.bilibiliUrl, embedUrl: s.bilibiliEmbedUrl, notice: null };
  }
  return { platform: 'vimeo', name: 'Vimeo', url: s.url, embedUrl: s.embedUrl, notice: lang === 'zh' ? CHINA_NOTICE : null };
}
