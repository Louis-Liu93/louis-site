import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import type { AstroIntegration } from 'astro';
import { existsSync, renameSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { site } from './src/site.config';

/**
 * Fontsource ships every weight with woff2 and woff, and Latin fonts with
 * Cyrillic, Greek and Vietnamese subsets. Every browser this site targets reads
 * woff2, and the site is English and Chinese only, so this PostCSS step drops
 * the woff fallbacks and the unused subsets before Vite copies font files into
 * dist/. Chinese fonts keep all their unicode-range slices: a browser downloads
 * only the slices a page actually uses.
 */
const fontsourceTrim = {
  postcssPlugin: 'fontsource-trim',
  AtRule: {
    'font-face': (rule: any) => {
      const comment = rule.prev();
      const label = comment && comment.type === 'comment' ? String(comment.text) : '';
      if (/-(cyrillic-ext|cyrillic|greek-ext|greek|vietnamese)-/.test(label)) {
        rule.remove();
        return;
      }
      rule.walkDecls('src', (decl: any) => {
        decl.value = decl.value.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '');
      });
    },
  },
};

/**
 * Cloudflare Pages serves the nearest 404.html up the directory tree, so the
 * Chinese 404 must sit at /zh/404.html. Astro writes nested 404 pages as
 * /zh/404/index.html; this moves it after the build.
 */
function nestedNotFound(): AstroIntegration {
  return {
    name: 'nested-404',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const from = fileURLToPath(new URL('zh/404/index.html', dir));
        if (!existsSync(from)) return;
        renameSync(from, fileURLToPath(new URL('zh/404.html', dir)));
        rmSync(fileURLToPath(new URL('zh/404/', dir)), { recursive: true, force: true });
      },
    },
  };
}

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [mdx(), nestedNotFound()],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        avif: { effort: 4 },
        webp: { effort: 5 },
      },
    },
  },
  devToolbar: { enabled: false },
  vite: {
    css: { postcss: { plugins: [fontsourceTrim] } },
    build: {
      // Never inline font files as data: URIs; they are cached as separate files.
      assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
      rollupOptions: {
        output: {
          // The shared page stylesheet is named site.[hash].css (otherwise it takes the name of whichever module comes first).
          assetFileNames: (info: { names?: string[] }) =>
            info.names?.some((n) => n.endsWith('.css') && !n.includes('fonts-cjk')) ? '_astro/site.[hash][extname]' : '_astro/[name].[hash][extname]',
        },
      },
    },
  },
});
