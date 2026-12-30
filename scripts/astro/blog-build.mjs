// @ts-check
import { readFile } from 'node:fs/promises';

// Solo se inspecciona el HTML estático de las rutas que Astro acaba de generar.
/** @type {Map<string, string>} */
const dates = new Map();

/** @param {string} head @param {string | undefined} canonical @param {boolean} article */
function hasMatchingGraph(head, canonical, article) {
  const json = head.match(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)?.[1];
  if (!json || !canonical) return false;
  try {
    const data = JSON.parse(json);
    const graph = data['@graph'];
    if (data['@context'] !== 'https://schema.org' || !Array.isArray(graph)) return false;
    if (!article) return graph.some(node => node.url === canonical && node['@type']);
    const post = graph.find(node => node['@type'] === 'BlogPosting');
    const trail = graph.find(node => node['@type'] === 'BreadcrumbList');
    return post?.url === canonical && post.mainEntityOfPage === canonical &&
      trail?.itemListElement?.at(-1)?.item === canonical;
  } catch {
    return false;
  }
}

/** @param {import('@astrojs/sitemap').SitemapItem} item */
export function withArticleDate(item) {
  const date = dates.get(new URL(item.url).pathname);
  return date ? { ...item, lastmod: date } : item;
}

/** @type {import('astro').AstroIntegration} */
export const blogBuild = {
  name: 'blog-build',
  hooks: {
    'astro:build:done': async ({ dir, pages, logger }) => {
      dates.clear();
      const titles = new Map();
      const descriptions = new Map();
      const paths = new Set(pages.map(({ pathname }) => '/' + pathname.replace(/^\/+|\/+$/g, '')));
      for (const path of paths) {
        if (path !== '/' && path !== '/about' && path !== '/legal' && !/^\/blog(?:\/|$)/.test(path)) continue;
        const url = new URL(path.slice(1) + (path === '/' ? '' : '/') + 'index.html', dir);
        if (!url.href.startsWith(dir.href)) continue;
        let html;
        try {
          html = await readFile(url, 'utf8');
        } catch {
          logger.warn(`No se pudo revisar el HTML de ${path}`);
          continue;
        }

        const head = html.split('</head>', 1)[0];
        const canonical = head.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
        if (!canonical || !URL.canParse(canonical) || new URL(canonical).pathname !== (path === '/' ? '/' : path + '/')) {
          logger.warn(`${path} tiene una URL canónica ausente o distinta de su ruta`);
        }
        const title = head.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
        const description = head.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim();
        if (!title) logger.warn(`${path} no incluye título`);
        else if (titles.has(title)) logger.warn(`${path} repite el título de ${titles.get(title)}`);
        else titles.set(title, path);
        if (!description) logger.warn(`${path} no incluye descripción`);
        else if (descriptions.has(description)) logger.warn(`${path} repite la descripción de ${descriptions.get(description)}`);
        else descriptions.set(description, path);
        if (!/<meta\s+property="og:image"\s+content="https?:\/\/[^"]+"/i.test(head)) {
          logger.warn(`${path} no incluye una imagen social absoluta`);
        }
        if (html.match(/<h1\b/gi)?.length !== 1) logger.warn(`${path} debe tener un único h1`);
        const article = /<meta\s+property="og:type"\s+content="article"/i.test(head);
        if (!hasMatchingGraph(head, canonical, article)) {
          logger.warn(`${path} tiene JSON-LD ausente, inválido o distinto de su URL canónica`);
        }
        if (article) {
          const modified = head.match(/property="article:modified_time"\s+content="([^"]+)"/i)?.[1];
          const published = head.match(/property="article:published_time"\s+content="([^"]+)"/i)?.[1];
          const date = modified ?? published;
          if (date && Number.isFinite(Date.parse(date))) dates.set(path + '/', date);
          else logger.warn(`${path} no incluye una fecha editorial válida`);
        }
        for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(\/blog\/[^"?#]*)/gi)) {
          if (!paths.has(href.replace(/\/+$/, ''))) logger.warn(`${path} enlaza a una ruta no publicada: ${href}`);
        }
        for (const [image] of html.matchAll(/<img\b[^>]*>/gi)) {
          // Astro puede serializar alt="" como un atributo sin valor explícito.
          if (!/\salt(?=[\s=/>])/i.test(image)) logger.warn(`${path} contiene una imagen sin atributo alt`);
        }
      }
    },
  },
};
