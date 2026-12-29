// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import netlify from '@astrojs/netlify';

import sitemap from '@astrojs/sitemap';
import { blogBuild, withArticleDate } from './scripts/astro/blog-build.mjs';
import legacyBlogImages from './scripts/astro/legacy-blog-images.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.marcvspt.tech/',
  output: 'static',
  env: {
    schema: {
      NODE_ENV: envField.string({ context: 'server', access: 'public', default: 'production' }),
      ASTRO_EXPLICIT_DEVELOPMENT: envField.boolean({ context: 'server', access: 'public', default: false }),
      DEV_BLOG_PREVIEW: envField.boolean({ context: 'server', access: 'public', default: false }),
    },
  },
  // Solo se rasterizan recursos locales revisados. No se autorizan orígenes remotos.
  image: {
    dangerouslyProcessSVG: true,
    service: { entrypoint: './scripts/astro/image-service.mjs' },
  },

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: netlify({ imageCDN: false }),
  integrations: [blogBuild, sitemap({ serialize: withArticleDate }), legacyBlogImages]
});
