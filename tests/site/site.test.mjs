import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';

const files = new Set((await readdir('dist', { recursive: true })).map(path => path.replaceAll('\\', '/')));
const read = path => readFile('dist/' + path, 'utf8');
const pages = new Map();
const site = new URL((await read('index.html')).match(/<link rel="canonical" href="([^"]+)"/)[1]);
const articles = [];

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = await read(file);
  const markup = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  pages.set(file, { html, markup, ids });
  if (/^blog\/[^/]+\/index\.html$/.test(file)) articles.push('/' + file.slice(0, -10));
}

test('La canónica de inicio usa SITE_URL cuando se configura', { skip: !process.env.SITE_URL?.trim() }, () => {
  assert.equal(site.href, new URL(process.env.SITE_URL).href);
});

test('Accesibilidad básica y referencias internas de cada página', async t => {
  assert.ok(pages.has('404.html'));
  for (const [file, { markup, ids }] of pages) {
    await t.test(file, () => {
      assert.match(markup, /<html\b[^>]* lang="es"/);
      assert.equal([...markup.matchAll(/<h1\b/g)].length, 1);
      assert.match(markup, /<a\b[^>]* href="#main-content"/);
      assert.match(markup, /<main\b[^>]* id="main-content"[^>]* tabindex="-1"/);
      assert.equal(ids.length, new Set(ids).size, 'Hay identificadores repetidos');
      if (markup.includes('href="#article-contents"')) {
        assert.match(markup, /<summary\b[^>]* id="article-contents"/);
      }
      for (const [, names] of markup.matchAll(/\saria-(?:controls|labelledby|describedby)="([^"]+)"/g)) {
        for (const id of names.split(/\s+/)) assert.ok(ids.includes(id), id);
      }
      for (const [img] of markup.matchAll(/<img\b[^>]*>/g)) {
        assert.match(img, /\salt(?:=|\s|>)/, img);
      }
      for (const [, href] of markup.matchAll(/<(?:a|img|link)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
        const url = new URL(href.replaceAll('&amp;', '&'), new URL(file.replace(/index\.html$/, ''), site));
        if (url.origin !== site.origin) continue;
        const path = decodeURIComponent(url.pathname.slice(1));
        const target = pages.has(path) || /\.[^/]+$/.test(path) ? path : path.replace(/\/?$/, '/') + 'index.html';
        const key = path ? target : 'index.html';
        assert.ok(files.has(key), href);
        if (url.hash && pages.has(key)) {
          assert.ok(pages.get(key).ids.includes(decodeURIComponent(url.hash.slice(1))), href);
        }
      }
    });
  }
});

const legalSections = [
  ['terms', 'Términos y condiciones', ['Objeto y alcance', 'Condiciones de uso',
    'Contenidos y propiedad intelectual', 'Disponibilidad y responsabilidad', 'Cambios y contacto']],
  ['privacy', 'Aviso de privacidad', ['Responsable y contacto', 'Datos, finalidades y bases jurídicas',
    'Destinatarios y transferencias', 'Conservación', 'Derechos y reclamaciones', 'Decisiones automatizadas']],
  ['cookies', 'Cookies y almacenamiento local', ['Qué utilizamos', 'Inventario', 'Cómo gestionar tus preferencias']],
];

function checkLegalLinks(nav, file) {
  assert.ok(nav, file);
  const links = [...nav.matchAll(/<a\b[^>]* href="([^"]+)"[^>]*>([^<]*)<\/a>/g)];
  assert.deepEqual(links.map(([, href, label]) => [href, label.trim()]),
    legalSections.map(([id, label]) => ['/legal/#' + id, label]), file);
}

test('El pie de cada ruta conserva la página completa y los tres enlaces directos', () => {
  assert.ok(pages.has('about/index.html') && pages.has('blog/index.html') && articles.length);
  for (const [file, { markup }] of pages) {
    const footer = markup.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/g)?.at(-1);
    assert.ok(footer?.includes('href="/legal/"'), file);
    checkLegalLinks(footer.match(/<nav\b[^>]*aria-label="Información legal"[^>]*>[\s\S]*?<\/nav>/)?.[0], file);
    assert.match(footer, /href="\/legal\/#privacy"[\s\S]*?href="mailto:/, file);
  }
  assert.match(pages.get('blog/index.html').markup,
    /id="search-privacy"[^>]*>[\s\S]*?href="\/legal\/#privacy"[\s\S]*?<input[^>]*aria-describedby="search-privacy"/);
  assert.match(pages.get('about/index.html').markup, /<main\b[^>]*>[\s\S]*?href="\/legal\/#privacy"[\s\S]*?href="mailto:[^"]+"[\s\S]*?<\/main>/);
});

test('El aviso en español tiene índice, jerarquía y destinos enfocables sin JavaScript', () => {
  const { markup } = pages.get('legal/index.html');
  assert.equal(markup.match(/<main\b/g)?.length, 1);
  const main = markup.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.match(main, /<h1\b[^>]*>\s*Información legal\s*<\/h1>/);
  assert.match(main, /<address\b[^>]*>[\s\S]*?href="mailto:[^"]+"[\s\S]*?<\/address>/);
  checkLegalLinks(main.match(/<nav\b[^>]*id="legal-index"[^>]*tabindex="-1"[^>]*>[\s\S]*?<\/nav>/)?.[0], 'índice');
  const headings = [...main.matchAll(/<h([23])\b([^>]*)>([^<]+)<\/h\1>/g)];
  assert.deepEqual(headings.map(([, level, , title]) => [level, title.trim()]),
    legalSections.flatMap(([, title, subtitles]) => [['2', title], ...subtitles.map(text => ['3', text])]));
  assert.deepEqual(headings.filter(([, level]) => level === '2').map(([, , attributes]) => {
    assert.match(attributes, /tabindex="-1"/);
    return attributes.match(/\bid="([^"]+)"/)[1];
  }), legalSections.map(([id]) => id));
  assert.equal(main.match(/href="#legal-index"/g)?.length, legalSections.length);
  assert.match(main, /<dl\b[^>]*>[\s\S]*?<dt>[^<]+<\/dt>\s*<dd>[^<]+<\/dd>/);
  assert.doesNotMatch(main, /<form\b|<input\b/);
});

test('La página legal es indexable, coincide con WebPage y queda fuera del feed', async () => {
  const { html, markup } = pages.get('legal/index.html');
  const url = new URL('/legal/', site).href;
  assert.ok(markup.includes('rel="canonical" href="' + url + '"'));
  assert.ok(markup.includes('property="og:url" content="' + url + '"'));
  assert.ok(markup.includes('rel="alternate" type="application/rss+xml"') && markup.includes('href="' + new URL('/rss.xml', site).href + '"'));
  assert.doesNotMatch(markup, /noindex|hreflang=/i);
  const [page] = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(page['@type'], 'WebPage');
  assert.equal(page.url, url);
  assert.equal(page.inLanguage, 'es');
  const date = markup.match(/<time datetime="(\d{4}-\d{2}-\d{2})"/)[1];
  assert.equal(page.dateModified, date);
  assert.equal(new Date(date).toISOString().slice(0, 10), date);
  const maps = await Promise.all([...files].filter(file => /^sitemap-\d+\.xml$/.test(file)).map(read));
  assert.ok(maps.some(xml => xml.includes('<loc>' + url + '</loc>')));
  assert.ok(!(await read('rss.xml')).includes('<link>' + url + '</link>'));
  assert.match(await read('robots.txt'), /^Allow: \/$/m);
});

test('La salida estática evita recursos remotos automáticos y almacenamiento del router', async () => {
  const storageAccess = /\b(?:localStorage|sessionStorage)\s*(?:\.\w+|\[)|document\.cookie\b|navigator\.sendBeacon\b/;
  for (const [file, { html }] of pages) {
    const tags = html.replace(/<!--[\s\S]*?-->/g, '');
    for (const [, code] of tags.matchAll(/<script\b(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi)) {
      assert.doesNotMatch(code, storageAccess, file);
    }
    assert.match(tags, /name="referrer" content="no-referrer"/, file);
    assert.doesNotMatch(tags, /astro-view-transitions-enabled|<iframe\b|<embed\b|<object\b/i, file);
    assert.doesNotMatch(tags, /<(?:img|script|source|video|audio|track|image)\b[^>]*\s(?:src|srcset|poster|href)="(?:[^"]*,\s*)?(?:https?:)?\/\/[a-z0-9]/i, file);
    assert.doesNotMatch(tags, /<link\b(?=[^>]*rel="(?:preload|modulepreload|prefetch|preconnect|dns-prefetch|stylesheet|icon)")(?=[^>]*href="(?:https?:)?\/\/)/i, file);
  }
  for (const file of files) {
    if (!file.startsWith('_astro/') || !file.endsWith('.js')) continue;
    assert.doesNotMatch(await read(file), storageAccess, file);
  }
  const headers = await read('_headers');
  assert.match(headers, /Content-Security-Policy: .*connect-src 'none'/);
  assert.match(headers, /\/legal\/\*\s+Cache-Control: [^\n]*no-transform/);
});

test('Inicio y robots anuncian los recursos de rastreo del sitio', async () => {
  const { markup } = pages.get('index.html');
  const index = new URL('/sitemap-index.xml', site);
  const feed = new URL('/rss.xml', site);
  const links = markup.match(/<link\b[^>]*>/g) ?? [];
  assert.ok(links.some(tag => tag.includes('rel="sitemap"') && tag.includes('href="/sitemap-index.xml"')));
  assert.ok(links.some(tag => tag.includes('rel="alternate"') && tag.includes('type="application/rss+xml"')
    && tag.includes('href="' + feed.href + '"')));
  const robots = await read('robots.txt');
  assert.deepEqual(robots.match(/^Sitemap: .+$/gm), ['Sitemap: ' + index.href]);
});

test('El índice del sitemap referencia todos los mapas generados', async () => {
  const index = await read('sitemap-index.xml');
  assert.match(index, /<sitemapindex\b/);
  const maps = [...files].filter(file => /^sitemap-\d+\.xml$/.test(file));
  assert.ok(maps.length);
  const locations = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(locations.sort(), maps.map(file => new URL(file, site).href).sort());
});

test('El mapa, el RSS y las rutas de artículos coinciden', async () => {
  assert.ok(articles.length);
  const sitemap = (await Promise.all([...files].filter(file => /^sitemap-\d+\.xml$/.test(file)).map(read))).join('');
  const feed = await read('rss.xml');
  assert.match(feed, /<rss\b/);
  const articlePaths = matches => [...matches].map(([, href]) => {
    const url = new URL(href);
    assert.equal(url.origin, site.origin, href);
    return url.pathname.replace(/\/?$/, '/');
  })
    .filter(path => /^\/blog\/[^/]+\/$/.test(path)).sort();
  const expected = articles.toSorted();
  assert.deepEqual(articlePaths(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)), expected);
  assert.deepEqual(articlePaths(feed.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)), expected);
  assert.match(pages.get('404.html').markup, /name="robots" content="noindex"/);
});

test('La tarjeta social enlaza un JPEG local y los artículos incluyen datos estructurados', () => {
  for (const [file, { html }] of pages) {
    if (file === '404.html') continue;
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(image && new URL(image).origin === site.origin, file);
    assert.equal(html.match(/name="twitter:image" content="([^"]+)"/)?.[1], image, file);
    const path = new URL(image).pathname.slice(1);
    assert.ok(files.has(path) && /\.jpe?g$/i.test(path), path);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'];
    if (file === 'blog/index.html' || file.startsWith('blog/category/')) {
      const list = graph.find(node => node['@type'] === 'CollectionPage')?.mainEntity;
      assert.equal(list?.['@type'], 'ItemList', file);
      const cards = [...html.matchAll(/<article\b[^>]*>[\s\S]*?<a\b[^>]* href="([^"]+)"/g)]
        .map(match => new URL(match[1], site).href);
      assert.equal(list.numberOfItems, cards.length, file);
      assert.deepEqual(list.itemListElement.map(item => item.url), cards, file);
      if (file === 'blog/index.html') {
        assert.deepEqual(cards.map(url => new URL(url).pathname).sort(), articles.slice().sort());
      }
    }
    if (articles.includes('/' + file.slice(0, -10))) {
      for (const type of ['BlogPosting', 'BreadcrumbList']) assert.ok(graph.some(item => item['@type'] === type), file);
    }
  }
});

test('Cada red comparte la misma URL pública que Open Graph y la canónica', () => {
  const networks = new Map([
    ['twitter', ['https://twitter.com/intent/tweet', 'url']],
    ['facebook', ['https://www.facebook.com/sharer/sharer.php', 'u']],
    ['linkedin', ['https://www.linkedin.com/sharing/share-offsite/', 'url']],
  ]);
  for (const path of articles) {
    const { markup } = pages.get(path.slice(1) + 'index.html');
    const canonical = new URL(path, site).href;
    assert.ok(markup.includes('rel="canonical" href="' + canonical + '"'), path);
    assert.ok(markup.includes('property="og:url" content="' + canonical + '"'), path);
    const links = [...markup.matchAll(/<a\b[^>]* data-network="([^"]+)"[^>]*>/g)];
    assert.equal(links.length, networks.size, path);
    for (const [id, [endpoint, key]] of networks) {
      const tag = links.find(match => match[1] === id)?.[0];
      assert.ok(tag, path + ' ' + id);
      const href = new URL(tag.match(/ href="([^"]+)"/)[1].replaceAll('&amp;', '&'));
      assert.equal(href.origin + href.pathname, endpoint);
      assert.equal(href.searchParams.get(key), canonical);
      if (id === 'twitter') assert.ok(href.searchParams.get('text'));
    }
  }
});

test('Los destinos históricos existen en el build', async () => {
  for (const line of (await readFile('public/_redirects', 'utf8')).split(/\r?\n/)) {
    const [, target, code] = line.trim().split(/\s+/);
    if (code === '301') assert.ok(files.has(target.slice(1)), target);
  }
});
