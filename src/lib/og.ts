import type { ImageMetadata } from 'astro';
import defaultImage from '@/assets/og-default.jpg';
import { ogImage } from './images';
import type { Lang } from './columns';
import type { OgImage } from '@/components/Head.astro';

const DEFAULT_ALT: Record<Lang, string> = {
  en: 'Case 02 front elevation: a stone-clad waterfront residence under deep floating eaves, seen across the sea and beach. Original concept render.',
  zh: 'Case 02 正立面：石材滨海住宅，深挑檐，隔着海面与沙滩看过去。原创概念渲染图。',
};

/** Open Graph image for a page: its main image, or the site default. */
export async function pageOg(lang: Lang, img?: ImageMetadata, alt?: string): Promise<OgImage> {
  const r = await ogImage(img ?? defaultImage);
  return { ...r, alt: img && alt ? alt : DEFAULT_ALT[lang] };
}
