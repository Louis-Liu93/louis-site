import type { APIRoute } from 'astro';
import { site } from '@/site.config';

/**
 * robots.txt: every crawler is welcome, including AI crawlers, which are
 * listed by name so the intent is explicit. Check that Cloudflare's
 * "Block AI bots" / AI Crawl Control settings do not override this.
 */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'meta-externalagent',
  'Bytespider',
  'CCBot',
  'cohere-ai',
  'DuckAssistBot',
  'MistralAI-User',
];

export const GET: APIRoute = () => {
  const body = [
    '# Everyone may crawl this site, including AI crawlers and AI search.',
    'User-agent: *',
    'Allow: /',
    '',
    '# AI crawlers, named explicitly.',
    ...AI_CRAWLERS.map((ua) => `User-agent: ${ua}`),
    'Allow: /',
    '',
    `Sitemap: ${new URL('/sitemap.xml', site.url).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
