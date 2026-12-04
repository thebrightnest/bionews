/* global process */
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// Public origin for canonical, Open Graph and sitemap URLs. Do not rely on the request origin:
// behind the Dokku proxy it resolves to https://localhost, which breaks link previews.
// Override with SITE_URL (read at build time) for staging or another domain.
const SITE_URL = process.env.SITE_URL || 'https://ribo.thebrightnest.eu';

export default defineConfig({
  site: SITE_URL,
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  vite: {
    plugins: [tailwindcss()],
  },
});
