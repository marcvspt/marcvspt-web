// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import netlify from '@astrojs/netlify';

import sitemap from '@astrojs/sitemap';
import legacyBlogImages from './legacy-blog-images.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.marcvspt.tech/',
  output: 'static',

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: netlify({ imageCDN: false }),
  integrations: [sitemap(), legacyBlogImages]
});
