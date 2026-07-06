// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://shreeanna.life',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap(), mdx()],
  image: {
    formats: ['avif', 'webp'],
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hi', 'te', 'kn'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});