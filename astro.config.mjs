// @ts-check
import { defineConfig, envField } from 'astro/config';
import { getEnv, validateEnvVariable } from 'astro/env/runtime';

import tailwindcss from '@tailwindcss/vite';

import netlify from '@astrojs/netlify';

import sitemap from '@astrojs/sitemap';
import { blogBuild, withArticleDate } from './scripts/astro/blog-build.mjs';
import legacyBlogImages from './scripts/astro/legacy-blog-images.mjs';

const schema = {
  NODE_ENV: envField.string({ context: 'server', access: 'public', default: 'production' }),
  SITE_URL: envField.string({ context: 'server', access: 'public', optional: true, url: true }),
  ASTRO_EXPLICIT_DEVELOPMENT: envField.boolean({ context: 'server', access: 'public', default: false }),
  DEV_BLOG_PREVIEW: envField.boolean({ context: 'server', access: 'public', default: false }),
};

// Astro configura site antes de cargar astro:env/server. El RSS requiere un origen.
const site = getEnv('SITE_URL')?.trim() || 'https://www.marcvspt.tech/';
if (!validateEnvVariable(site, schema.SITE_URL).ok) {
  throw new Error('SITE_URL debe ser una URL válida.');
}
if (!/^https?:\/\//.test(site) || new URL(site).origin !== site.replace(/\/$/, '')) {
  throw new Error('SITE_URL debe ser un origen HTTP o HTTPS sin rutas.');
}

// https://astro.build/config
export default defineConfig({
  site,
  output: 'static',
  env: { schema },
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
