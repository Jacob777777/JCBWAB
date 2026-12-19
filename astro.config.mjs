import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import rehypeAdSlots from './src/plugins/rehype-ad-slots.mjs';
import rehypeExternalLinks from './src/plugins/rehype-external-links.mjs';
import rehypeImagePlaceholder from './src/plugins/rehype-image-placeholder.mjs';

export default defineConfig({
  site: 'https://nian-gao.idv.tw',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [
      rehypeImagePlaceholder,
      [rehypeExternalLinks, { hosts: ['nian-gao.idv.tw'], infoSuffixes: ['.gov.tw'] }],
      [rehypeAdSlots, { every: 3 }],
    ],
  },
  vite: { plugins: [tailwindcss()] },
});
