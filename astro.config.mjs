/* global process */
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// Public origin for canonical, Open Graph and sitemap URLs (e.g. https://ribo.example).
// Unset: pages fall back to the request origin.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  vite: {
    plugins: [tailwindcss()],
  },
});
