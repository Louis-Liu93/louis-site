import type { APIRoute } from 'astro';
import { publicPages, urlsFor } from '@/lib/routes';

/** sitemap.xml with hreflang alternates (en, zh-Hans, x-default) for every page pair. */
export const GET: APIRoute = async () => {
  const pages = await publicPages();
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rows: string[] = [];
  for (const p of pages) {
    const u = urlsFor(p.path);
    const alts = [
      `<xhtml:link rel="alternate" hreflang="en" href="${esc(u.en)}"/>`,
      `<xhtml:link rel="alternate" hreflang="zh-Hans" href="${esc(u.zh)}"/>`,
      `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(u.en)}"/>`,
    ].join('');
    for (const loc of [u.en, u.zh]) {
      rows.push(`<url><loc>${esc(loc)}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}${alts}</url>`);
    }
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${rows.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
