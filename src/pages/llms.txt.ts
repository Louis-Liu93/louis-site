import type { APIRoute } from 'astro';
import { site } from '@/site.config';
import { publicPages, urlsFor } from '@/lib/routes';
import { plainLinks } from '@/lib/content';

/** llms.txt (https://llmstxt.org): a short, plain description of the site and its pages. */
export const GET: APIRoute = async () => {
  const pages = await publicPages();
  const line = (p: (typeof pages)[number]) => {
    const u = urlsFor(p.path);
    return `- [${p.title.en}](${u.en}): ${plainLinks(p.description.en)} Chinese: [${p.title.zh}](${u.zh})`;
  };
  const known = site.platforms.filter((p) => p.url);
  const body = `# ${site.name} (${site.nameZh})

> Personal site of ${site.name} (Louis Yizhou Liu, ${site.nameZh}), a PRC Class 1 Registered Architect practising in Dubai, with experience at NBBJ Shanghai and Killa Design. As ToolCat (工具猫) he makes architectural films, parametric animations and design content.

The site has four sections: 01 Design, 02 Computation, 03 Storytelling and 04 Notes. Every page exists in English (at /) and Simplified Chinese (at /zh/). Recruiters in architectural design start at /architect/. Projects made for employers are not published here; selected professional work is available on request. Contact: via LinkedIn (${site.linkedin})${site.email ? ` or ${site.email}` : ''}.

## Pages

${pages.filter((p) => p.kind === 'home' || p.kind === 'page').map(line).join('\n')}

## Sections

${pages.filter((p) => p.kind === 'column').map(line).join('\n')}

## Works and notes

${pages.filter((p) => p.kind === 'work' || p.kind === 'note').map(line).join('\n') || '- None published yet.'}

## Elsewhere

${known.map((p) => `- [${p.name}${p.what ? `: ${p.what.en}` : typeof p.handle === 'string' ? ` (account ${p.handle})` : ''}](${p.url})`).join('\n')}
${site.platforms.filter((p) => !p.url && p.handle).map((p) => `- ${p.name} (no web profile): ${typeof p.handle === 'string' ? `account ${p.handle}` : p.handle!.en}`).join('\n')}

## Machine-readable

- [Sitemap](${new URL('/sitemap.xml', site.url).href})
- [RSS, English](${new URL('/rss.xml', site.url).href})
- [RSS, Chinese](${new URL('/zh/rss.xml', site.url).href})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
