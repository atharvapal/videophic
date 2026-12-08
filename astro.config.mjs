// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.videophic.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('llms.txt') && !page.includes('video-sitemap') && !page.includes('/404') })],
  devToolbar: { enabled: false },
});
