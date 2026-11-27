import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jamesgerhard.com',
  output: 'static',
  build: { format: 'file' },
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      serialize: (item) => ({
        ...item,
        url: item.url.replace(/([^/])\/$/, '$1'),
      }),
    }),
  ],
});
