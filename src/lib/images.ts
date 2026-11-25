import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/**
 * `sizes` presets matched to the sheet grid (max content width 1280px,
 * 12 columns, side margin clamp(16px, 4.4vw, 80px)).
 */
export const SIZES = {
  /** A to E, the full sheet width. */
  full: '(min-width: 1460px) 1280px, 92vw',
  /** Lead plate on a work list: bays A to D. */
  lead: '(min-width: 1460px) 950px, (min-width: 1100px) 66vw, 92vw',
  /** Secondary plate on a work list: bays B to D. */
  second: '(min-width: 1460px) 630px, (min-width: 1100px) 44vw, (min-width: 720px) 70vw, 92vw',
  /** Section body, bays B to E. */
  body: '(min-width: 1460px) 950px, (min-width: 1100px) 66vw, 92vw',
  /** Half of the section body (two-up grids). */
  half: '(min-width: 1460px) 470px, (min-width: 1100px) 33vw, (min-width: 720px) 46vw, 92vw',
  /** Figure in a feature row (figure beside text, inside the section body). */
  feature: '(min-width: 1460px) 560px, (min-width: 1100px) 39vw, (min-width: 720px) 58vw, 92vw',
} as const;
export type SizeKey = keyof typeof SIZES;

const STEPS = [480, 720, 960, 1280, 1600, 1920, 2400];

export function widthsFor(img: ImageMetadata, max = 2400): number[] {
  const limit = Math.min(img.width, max);
  const list = STEPS.filter((w) => w < limit);
  list.push(limit);
  return [...new Set(list)];
}

export interface PictureSet {
  width: number;
  height: number;
  sizes: string;
  avif: string;
  webp: string;
  fallback: string;
}

/** AVIF and WebP srcsets plus a JPEG fallback, all generated at build time. */
export async function pictureSet(img: ImageMetadata, sizes: string, max = 2400): Promise<PictureSet> {
  const widths = widthsFor(img, max);
  const [avif, webp, fallback] = await Promise.all([
    getImage({ src: img, widths, format: 'avif', quality: 62 }),
    getImage({ src: img, widths, format: 'webp', quality: 78 }),
    getImage({ src: img, width: Math.min(img.width, 1280), format: 'jpg', quality: 80 }),
  ]);
  return {
    width: img.width,
    height: img.height,
    sizes,
    avif: avif.srcSet.attribute,
    webp: webp.srcSet.attribute,
    fallback: fallback.src,
  };
}

/** Large single file for the enlarge dialog and for the no-JS link. */
export async function zoomSrc(img: ImageMetadata): Promise<string> {
  const r = await getImage({ src: img, width: Math.min(img.width, 2400), format: 'webp', quality: 82 });
  return r.src;
}

/** 1200px JPEG for Open Graph and Twitter cards. */
export async function ogImage(img: ImageMetadata): Promise<{ src: string; width: number; height: number }> {
  const width = Math.min(1200, img.width);
  const r = await getImage({ src: img, width, format: 'jpg', quality: 80 });
  return { src: r.src, width, height: Math.round((img.height * width) / img.width) };
}

/**
 * Both theme sources of one image slot must share a pixel ratio, so a theme
 * switch never moves the layout. Fails the build otherwise.
 */
export function assertSameRatio(light: ImageMetadata, dark: ImageMetadata | undefined, label: string): void {
  if (!dark) return;
  const a = light.width / light.height;
  const b = dark.width / dark.height;
  if (Math.abs(a - b) / a > 0.005) {
    throw new Error(
      `Image slot "${label}": light (${light.width}×${light.height}) and dark (${dark.width}×${dark.height}) sources have different ratios. Re-export them at the same ratio.`,
    );
  }
}

/** "1.80 : 1.00" for the dimension line; "16 : 9" when it is exactly that. */
export function ratioLabel(img: { width: number; height: number }): { sheet: string; screen: string } {
  const r = img.width / img.height;
  if (Math.abs(r - 16 / 9) < 0.01) return { sheet: '16 : 9', screen: '16:9' };
  return { sheet: `${r.toFixed(2)} : 1.00`, screen: `${r.toFixed(2)}:1` };
}
