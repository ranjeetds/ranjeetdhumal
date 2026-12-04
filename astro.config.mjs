// @ts-check
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import rehypeMermaid from 'rehype-mermaid';
import remarkMath from 'remark-math';
import { rehypeDiagramFrame } from './src/lib/rehype-diagram.ts';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://ranjeetdhumal.com',
  output: 'static',

  // Clean, extensionless URLs (/knowledge, not /knowledge/). Pages are emitted as
  // `knowledge.html`, which Cloudflare static assets serve at `/knowledge` without a redirect.
  trailingSlash: 'never',
  build: { format: 'file' },

  integrations: [react(), mdx(), sitemap()],

  // Prefetch internal links on hover/focus so cross-document view transitions feel instant.
  prefetch: { prefetchAll: true },

  markdown: {
    // Shiki runs before user rehype plugins. Mermaid fences must stay as
    // `language-mermaid` so rehype-mermaid can replace them. `math` is excluded
    // by Astro as well; listed here so a future override does not highlight it.
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['math', 'mermaid'],
    },
    shikiConfig: {
      // Dual themes are emitted as CSS variables; `global.css` picks one per colour scheme.
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
      defaultColor: false,
    },
    // Sätteri does not run remark or rehype plugins. `unified()` does, and MDX inherits it.
    processor: unified({
      remarkPlugins: [
        // Single `$` is currency in the research notes. `$$` is the formula.
        [remarkMath, { singleDollarTextMath: false }],
      ],
      rehypePlugins: [
        [rehypeKatex, { output: 'html', trust: false, strict: 'ignore' }],
        [
          rehypeMermaid,
          {
            strategy: 'inline-svg',
            mermaidConfig: {
              securityLevel: 'strict',
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              theme: 'neutral',
            },
          },
        ],
        rehypeDiagramFrame,
      ],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
