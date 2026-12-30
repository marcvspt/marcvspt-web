# Marcvspt Web

Sitio personal y blog técnico de **Marcvs Pt**, dedicado a ciberseguridad, redes, Linux, análisis forense e infraestructura. Construido con Astro y publicado como sitio estático.

**Sitio:** [www.marcvspt.tech](https://www.marcvspt.tech) · **Licencia:** [GPL-3.0-only](LICENSE)

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| Astro 7 | Páginas, componentes, colecciones de contenido y generación estática |
| TypeScript | Tipos de datos y lógica del sitio |
| Tailwind CSS 4 | Estilos, utilidades y animaciones compartidas |
| `@tailwindcss/typography` | Presentación del contenido Markdown con `prose` y `prose-invert` |
| `@tailwindcss/vite` | Integración de Tailwind con Vite |
| `@astrojs/rss` | Feed de artículos publicados |
| `@astrojs/sitemap` | Sitemap generado durante el build |
| `@astrojs/netlify` | Adaptador para el destino de despliegue configurado: Netlify |

Las versiones concretas están en [package.json](package.json). La configuración de Astro usa `output: 'static'`.

## Desarrollo local

### Requisitos

- Node.js **24 o superior**.
- pnpm **12.30.1**, fijado en `packageManager` de [package.json](package.json) para desarrollo y ambos flujos de CI.

Ejecuta los comandos desde la raíz del repositorio:

```sh
pnpm install
pnpm run dev
```

El servidor de desarrollo usa normalmente `http://localhost:4321`; consulta la dirección que muestre la terminal.

### Variables de entorno

[.env.example](.env.example) documenta las opciones sin activarlas. El sitio público funciona sin un archivo `.env`. El esquema de [Astro](astro.config.mjs) siempre incluye `NODE_ENV` con `production` como respaldo. Cada función de desarrollo requiere `NODE_ENV=development` explícito y una bandera propia con prefijo `DEV_`, desactivada por defecto.

En Astro se declaran las variables con `envField` en `env.schema` y se leen desde `astro:env/server`. Los scripts independientes pueden usar las API nativas de Node. Por ejemplo, la [función de Netlify](#reconstrucción-diaria-opcional) lee el secreto opcional `BLOG_DAILY_BUILD_HOOK` con `process.env`.

### Vista local de borradores y artículos programados

Tanto la terminal como el iniciador de VS Code usan `pnpm run dev`. Node carga primero el archivo opcional `.env`, después [la precarga editorial](scripts/dev/astro-dev.mjs) y por último la CLI de Astro. La precarga calcula `ASTRO_EXPLICIT_DEVELOPMENT` internamente.

Para ver los borradores y programados en inicio, catálogo, categorías y sus rutas habituales, añade estas dos líneas al archivo `.env` de la raíz y reinicia `pnpm run dev`.

```dotenv
NODE_ENV=development
DEV_BLOG_PREVIEW=true
```

En PowerShell también se pueden definir `$env:NODE_ENV = 'development'` y `$env:DEV_BLOG_PREVIEW = 'true'` antes de iniciar el servidor. La terminal tiene prioridad sobre `.env`. La precarga comprueba `NODE_ENV` antes de que Astro le asigne un valor automático. Evita exponer el servidor de desarrollo a otras personas.

Las tarjetas y los artículos llevan la etiqueta «Borrador» o «Programado». Estas páginas usan `noindex` y omiten las acciones de compartir. El RSS, el build y `pnpm run preview` conservan el filtro público. Para volver a la vista pública, establece `DEV_BLOG_PREVIEW=false` donde la activaste y reinicia el servidor.

### Comandos

| Comando | Propósito |
| --- | --- |
| `pnpm install` | Instalar las dependencias del proyecto |
| `pnpm run dev` | Iniciar el servidor de desarrollo |
| `pnpm run check` | Comprobar tipos y diagnósticos de archivos Astro y TypeScript |
| `pnpm run test` | Probar la precarga de desarrollo, el filtro de publicación y la vista editorial sin depender de `dist/` |
| `pnpm run build` | Generar la salida de producción en `dist/` |
| `pnpm run test:site` | Revisar el HTML de `dist/`, enlaces internos y de compartir, accesibilidad básica, RSS, sitemap, JSON-LD e imágenes sociales |
| `pnpm audit --audit-level high` | Revisar las dependencias con el mismo umbral de gravedad que la integración continua |
| `pnpm run preview` | Revisar localmente el último build; requiere generarlo primero |
| `pnpm run astro --help` | Consultar los comandos de la CLI de Astro |

### Validación de cambios

Desde la raíz, ejecuta los comandos en este orden. Si falla un paso, corrígelo antes de continuar para evitar revisar una compilación anterior.

```sh
pnpm run test
pnpm run build
pnpm run test:site
```

Las pruebas de `tests/unit/` usan datos ficticios y se ejecutan antes del build. Las de `tests/site/` leen `dist/` y `public/_redirects` desde la raíz. Cada comando descubre los archivos `*.test.mjs` de su carpeta y subcarpetas.

Por separado, `pnpm run check` ejecuta `astro check` localmente para diagnosticar Astro y TypeScript. Su compatibilidad con TypeScript 7 está pendiente.

En cada push y pull request se ejecutan dos flujos independientes de GitHub Actions. Netlify gestiona el despliegue.

- [Integridad del sitio](.github/workflows/ci.yml) ejecuta la secuencia anterior con Node.js 24, pnpm 12.30.1 y el lockfile congelado. El paso `pnpm run check` queda comentado hasta que `astro check` sea compatible con TypeScript 7. El build no sustituye el diagnóstico de tipos.
- [Seguridad](.github/workflows/security.yml) ejecuta tres trabajos en paralelo. `pnpm audit --audit-level high` falla ante vulnerabilidades conocidas altas o críticas. Bearer CLI analiza el código sin clave de API y omite los fragmentos de código en el informe. TruffleHog busca posibles secretos en los commits nuevos o en todo el historial alcanzable si falta una base válida. Se ejecuta sin red y muestra solo el detector, el archivo y el commit de cada hallazgo. Ambos analizadores fallan si encuentran coincidencias, que requieren revisión.

Las comprobaciones de HTML detectan errores en los patrones de marcado del proyecto. Se complementan con revisión manual de teclado, contraste, zoom, visor y lectura en móvil. Las pruebas de enlaces se limitan al sitio y a los destinos históricos incluidos en el build. La respuesta HTTP de las redirecciones se comprueba en Netlify.

La [revisión del blog](docs/revision-blog.md) recoge criterios de vigencia, temas de búsqueda y comprobaciones de producción.

**Trabajo con agentes:** el propietario ejecuta todos los comandos de pnpm y las instalaciones. Los agentes indican qué ejecutar y para qué, sin usar otras herramientas para eludir esa regla. Las instrucciones completas están en [AGENTS.md](AGENTS.md).

Si `check` indica que falta `@astrojs/check` o `typescript`, comprueba que ambas figuren en las `devDependencies` de [package.json](package.json) y ejecuta `pnpm install --frozen-lockfile` desde la raíz para restaurar las versiones del proyecto.

## Estructura del proyecto

```text
.
├── .env.example             # Opciones comentadas, sin secretos
├── .github/workflows/       # Integridad y seguridad
├── docs/revision-blog.md    # Revisión editorial y técnica
├── netlify/functions/publish-scheduled.mjs # Reconstrucción diaria opcional
├── public/                  # Archivos públicos servidos sin transformación
│   ├── favicon.svg
│   ├── _headers             # Caché de recursos en Netlify
│   ├── _redirects           # Miniaturas históricas en Netlify
│   ├── fonts/               # Inter y su licencia
│   └── img/                 # Recursos con URL pública fija
├── scripts/
│   ├── dev/astro-dev.mjs    # NODE_ENV explícito antes de iniciar Astro
│   └── astro/
│       ├── blog-build.mjs   # Avisos del HTML y fechas del sitemap
│       ├── image-service.mjs # Optimización local con Sharp
│       └── legacy-blog-images.mjs # Compatibilidad con URL históricas
├── src/
│   ├── assets/              # SVG e iconos importados por los componentes
│   ├── components/          # Componentes reutilizables
│   │   ├── BlogPosts.astro  # Recientes y destacados de la portada
│   │   └── PostCard.astro   # Tarjetas de recientes, destacados y catálogo
│   ├── data/blog/
│   │   └── <slug>/          # index.md e imágenes del artículo
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── BlogPostLayout.astro
│   ├── pages/               # Rutas del sitio
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   ├── blog/
│   │   │   ├── category/[category].astro
│   │   │   ├── index.astro
│   │   │   └── [...slug].astro
│   │   ├── robots.txt.ts
│   │   └── rss.xml.ts
│   ├── lib/
│   │   ├── site.ts          # Marca y configuración regional
│   │   ├── navigation.ts    # Páginas y orden de navegación
│   │   ├── links.ts         # Redes, recursos externos y licencia
│   │   ├── profile.ts       # Habilidades y experiencia
│   │   ├── texts.ts         # Textos generales, fuera del Markdown
│   │   ├── types/           # Contratos de sitio, perfil y blog
│   │   ├── blog/
│   │   │   ├── content.ts   # Artículos publicados y datos de tarjetas
│   │   │   ├── publication.ts # Estados, fecha de corte y vista editorial
│   │   │   ├── presentation.ts # URL y formato de fechas y lectura
│   │   │   └── sort.ts      # Opciones y comparadores del catálogo
│   │   └── ui/               # blog-search.ts y article.ts para las interacciones
│   ├── styles/global.css    # Tailwind, Typography y estilos compartidos
│   └── content.config.ts   # Colección y esquema del blog
├── tests/
│   ├── unit/                # Precarga y filtros de publicación
│   └── site/site.test.mjs   # Comprobaciones sobre dist/
├── astro.config.mjs
├── astro.preview.config.mjs # Vista previa estática
├── tsconfig.json
├── package.json
├── pnpm-workspace.yaml
├── AGENTS.md
├── CONTRIBUTING.md
└── README.md
```

El árbol resume los archivos principales. `dist/`, `.astro/`, `.netlify/` y `node_modules/` son directorios generados y no deben editarse manualmente.

## Textos del sitio

Los textos ajenos al Markdown se centralizan en `src/lib/texts.ts`, dentro de `TEXTS_GENERAL`, agrupados por sección. Incluye textos de interfaz, accesibilidad, metadatos, datos personales y mensajes del navegador. Para cambiarlos o añadirlos, edita ese catálogo e impórtalo mediante `@/lib/texts.ts`. Los textos con parámetros usan funciones, como `TEXTS_GENERAL.post.readTime(minutes)`.

Las URL e identificadores viven en `src/lib/navigation.ts` y `src/lib/links.ts`; las habilidades y experiencia, en `src/lib/profile.ts`. Los enlaces usan el contrato `id`, `label`, `href`; los metadatos de página usan `title`, `description`. Los iconos sociales se seleccionan mediante un `id` estable, independiente de su etiqueta. Las habilidades se muestran por nombre. `EXPERIENCE_START` fija el mes de inicio de la experiencia continua para calcular los años completos en UTC. En la experiencia, usa `occupation` y añade `href` si hay un sitio que enlazar.

`SITE_LOCALE` en `src/lib/site.ts` reúne el idioma del HTML y RSS y la configuración regional de fechas y búsqueda. Las fechas editoriales se muestran en UTC para conservar su día. Todavía no hay selección de idioma ni rutas por idioma. El contenido y frontmatter de los artículos siguen en Markdown y quedan fuera del catálogo. Los tipos del blog derivan de la colección, según el patrón de [colecciones de Astro](https://docs.astro.build/en/guides/content-collections/).

## Crear y publicar un artículo

Los artículos se redactan en tercera persona o con construcciones impersonales con «se». La misma convención se aplica al título, la descripción, los subtítulos, los pasos y los textos alternativos. Conserva intactos los comandos, el código, las salidas de consola y las citas literales.

### Preparar el borrador

1. Crea `src/data/blog/configurar-firewall-linux/index.md` y guarda las imágenes del artículo en esa carpeta.
2. Usa un nombre de carpeta descriptivo en minúsculas y con guiones. El ejemplo se publica en `/blog/configurar-firewall-linux/`. Conserva el nombre de la carpeta si cambia el título para mantener la URL.
3. Adapta la plantilla a los datos del artículo. El ejemplo usa dos archivos locales, `portada.webp` y `reglas.webp`.

```markdown
---
title: 'Cómo identificar la regla del firewall que permite el acceso por SSH'
description: 'Antes de modificar el firewall de un servidor Linux, se revisa qué regla permite la conexión de administración.'
publishedAt: '2026-10-01'
readTimeMinutes: 5
category: 'Configuración'
tags: ['Linux', 'Redes', 'Seguridad']
image: './portada.webp'
draft: true
---

Una sesión SSH puede seguir activa aunque el firewall ya bloquee las conexiones nuevas.
El problema aparece cuando se intenta abrir una segunda sesión.

## Identificar el puerto de destino

Se compara el puerto del servicio SSH con los puertos de destino de las reglas de entrada.

![Regla de entrada con el puerto de SSH resaltado](./reglas.webp)
```

### Redactar el contenido

[BlogPostLayout.astro](src/layouts/BlogPostLayout.astro) ya muestra el título como `h1`, la descripción, los datos del artículo y la portada. Abre el cuerpo con el problema, una situación concreta o un dato relevante. Usa `##` para las secciones y `###` para los apartados.

- **Guías técnicas.** Indica el entorno y los requisitos, explica el propósito de cada paso y muestra cómo comprobar el resultado. Identifica el lenguaje en los bloques de código.
- **Análisis.** Enlaza la fuente junto al dato. Aclara qué mide cada cifra, a qué periodo corresponde y qué limitaciones tiene la comparación. Distingue los hechos documentados de las hipótesis y predicciones.
- **Enlaces internos.** Usa texto descriptivo y la ruta publicada, por ejemplo `[reglas del firewall](/blog/configurar-firewall-linux/)`. Comprueba que el destino también esté publicado.

Como ejemplos de redacción, consulta el [análisis de cifras de CVE](src/data/blog/casi-un-ano-de-cve-en-30-dias-que-esta-pasando/index.md) y la [guía para desplegar Astro en Dokploy](src/data/blog/desplegar-proyecto-astro-dokploy/index.md).

### Frontmatter

El esquema se define en [src/content.config.ts](src/content.config.ts).

| Campo | Tipo | Obligatorio | Uso o valor predeterminado |
| --- | --- | --- | --- |
| `title` | Texto | Sí | Título del artículo |
| `description` | Texto | Sí | Descripción breve para el encabezado del artículo, tarjetas, metadatos y RSS |
| `publishedAt` | Fecha | Sí | Fecha de publicación; usa `YYYY-MM-DD` entre comillas |
| `updatedAt` | Fecha | No | Fecha de actualización mostrada en el artículo |
| `readTimeMinutes` | Entero positivo | Sí | Tiempo de lectura manual en minutos, por ejemplo `5` |
| `category` | Texto | Sí | Categoría usada en tarjetas y filtros |
| `tags` | Lista de textos | No | Etiquetas; por defecto `[]` |
| `image` | Imagen local | Sí | Ruta relativa a la portada del artículo |
| `mobileImage` | SVG local | No | Versión de una portada SVG para pantallas de hasta 639 px |
| `imageAlt` | Texto | No | Describe la información de la portada, por ejemplo los valores de una gráfica. Omítelo si es decorativa |
| `obsolete` | Booleano | No | Muestra un aviso y marca el título en la pestaña, el RSS y las tarjetas sociales |
| `thumbnail` | Imagen local | No | Usa otra composición en las tarjetas. Por defecto se usa la portada |
| `featured` | Booleano | No | Destacar en la portada; por defecto `false` |
| `draft` | Booleano | No | Excluir de la publicación; por defecto `false` |

Cada valor distinto de `category` crea un filtro. Revisa las categorías existentes y respeta su ortografía. Ordena las etiquetas por relevancia. El catálogo muestra hasta dos distintas de la categoría y busca en todas.

### Portada e imágenes del cuerpo

Respeta las mayúsculas en las rutas relativas. Para las capturas con texto pequeño conviene partir de PNG o WebP sin pérdida. Si la portada es una gráfica o un diagrama, describe su mensaje en `imageAlt`. Este ejemplo usa un SVG local.

```yaml
image: './flujo-ssh.svg'
mobileImage: './flujo-ssh-movil.svg'
imageAlt: 'El firewall permite el acceso SSH desde la red de administración y bloquea las demás redes.'
```

Usa `mobileImage` para reorganizar diagramas y gráficas sin perder datos en pantallas pequeñas. Conserva los mismos valores y fuentes en ambos SVG y comprueba que `imageAlt` sea válido para las dos versiones. Con una portada rasterizada se usan las variantes de `Picture`. La imagen social se genera independientemente de la versión móvil.

En los bloques de código indica un lenguaje que Shiki reconozca. Por ejemplo, usa `apache`, `nginx` o `ini` según el formato y `text` para texto sin resaltado. Evita la etiqueta genérica `conf`.

Cada imagen del cuerpo lleva su propio texto alternativo en Markdown. Si se cita una figura externa, enlaza la fuente y comprueba que la imagen siga accesible.

Astro valida las imágenes del frontmatter con `image()` y genera las variantes durante el build con Sharp. El adaptador usa `netlify({ imageCDN: false })` para que también estén disponibles en la vista previa local. Las portadas WebP se sirven en WebP adaptable. Las demás portadas rasterizadas usan AVIF con respaldo WebP. Se prioriza la carga de la portada y se omiten tamaños intermedios a menos del 10 % del ancho máximo. Los metadatos sociales usan un JPEG de hasta 1200 px de ancho sin recorte. En la web se conservan los SVG. Para redes sociales se rasterizan durante el build mediante `image.dangerouslyProcessSVG`. Solo se deben importar SVG locales de confianza tras revisar su contenido. No se han autorizado dominios de imágenes remotas.

Para las tarjetas, crea una composición 16:9 con un motivo reconocible, buen contraste y poco texto. Comprueba su legibilidad a 300 px. Si sirve también de portada decorativa, usa un único SVG de 1200 × 675 en `image` y omite `thumbnail`. Si la portada contiene una gráfica detallada, conserva las cifras y fuentes en el artículo y resume el tema en `thumbnail`. Las portadas decorativas de menos de 600 px usan la miniatura para redes si existe. Las páginas generales usan las imágenes `src/assets/social-*.svg` de 1200 × 630.

El [servicio de imágenes](scripts/astro/image-service.mjs) conserva el WebP simple original si la recodificación pesa más, las dimensiones coinciden y no se solicitó posición ni fondo. Esta comparación excluye los WebP extendidos, los cambios de tamaño y las conversiones de formato. Para evaluar el peso, compara las variantes del mismo ancho en `dist/_astro/` y revisa qué archivo descarga el navegador.

Reserva `public/` para URL fijas y `src/assets/` para recursos compartidos. Al terminar el build, [legacy-blog-images.mjs](scripts/astro/legacy-blog-images.mjs) copia los originales de su lista a las rutas históricas sin consultar `draft`. Si cambias un archivo de esa lista, revisa su ruta de origen y las redirecciones de miniaturas en [public/_redirects](public/_redirects). Deja los artículos nuevos fuera de ambos archivos.

### Lectura y navegación

El índice aparece a partir de tres encabezados de nivel 2. Desde 1536 px se muestra en un lateral y resalta la sección activa. En pantallas más estrechas se usa un desplegable con un enlace «Volver al índice» al final del texto. Con JavaScript se pueden copiar bloques de código y ampliar imágenes con texto alternativo que no estén dentro de un enlace o botón.

La categoría enlaza a su archivo cuando reúne tres publicaciones. En los demás casos abre el catálogo filtrado. Los enlaces al artículo anterior, al siguiente y a los tres relacionados como máximo solo apuntan a publicaciones públicas. Las recomendaciones consideran la categoría y dan más peso a las etiquetas menos frecuentes.

### Borradores y publicación

- Usa `draft: true` mientras preparas el artículo. Para revisarlo sin cambiar su estado ni su fecha, usa la [vista local de borradores y artículos programados](#vista-local-de-borradores-y-artículos-programados).
- Para publicar, cambia a `draft: false` u omite el campo. El artículo se incluye en el primer build iniciado a partir de las 00:00 UTC de `publishedAt`. Hasta entonces queda fuera del inicio, las rutas, el catálogo, el RSS y el sitemap. Una web estática requiere un nuevo despliegue para reflejar el cambio. La fecha de corte se fija al cargar el módulo, por lo que puede hacer falta reiniciar el servidor local al cambiar el día.
- Los archivos cuyo nombre empieza por `_` quedan fuera de la colección por el patrón del loader.
- Usa `featured: true` para marcar un artículo como destacado. La portada muestra hasta tres recientes por fecha de publicación y hasta tres destacados adicionales que no aparezcan entre los recientes.
- Durante el build, la línea `[blog]` muestra cuántos artículos están publicados, programados y en borrador, además de la próxima fecha programada si existe. Un borrador con fecha futura solo cuenta como borrador. El resumen no confirma el despliegue en Netlify.
- Para una actualización, puedes añadir `updatedAt: '2026-10-02'`. El orden del blog y la fecha de publicación del RSS siguen usando `publishedAt`. Ambas fechas deben ser fechas válidas entre comillas en formato `YYYY-MM-DD`, sin hora ni zona horaria.

Publicar o actualizar contenido requiere generar y desplegar de nuevo el sitio.

## Configuración y convenciones

### Datos y dominio

- En `TEXTS_GENERAL.pages`, usa `label` para el menú y `title` para el título descriptivo de la página. En `src/lib/profile.ts`, el orden de `PROFESSIONAL_EXPERIENCE` determina el orden de la trayectoria en la página personal.
- En Netlify, conserva `NODE_ENV` y añade `SITE_URL=https://www.marcvspt.tech/` en el ámbito **Builds** de producción, con **Contains secret** desmarcado para `SITE_URL`. Vuelve a desplegar para aplicar el cambio.
- `astro.config.mjs` lee `SITE_URL` del entorno del proceso y valida que sea un origen HTTP o HTTPS sin ruta, credenciales, consulta ni fragmento. Si se omite, usa `https://www.marcvspt.tech/`. La propiedad `site` resultante alimenta las canónicas, Open Graph, los enlaces para compartir, el RSS, robots y el sitemap.
- En desarrollo, `pnpm run dev` precarga `.env` con `NODE_ENV=development`. Para producción local, `pnpm run build` y `pnpm run test:site` precargan `.env.production` si existe. Define allí `NODE_ENV=production` y `SITE_URL=https://www.marcvspt.tech/`. Las variables de la terminal tienen prioridad. Ambos archivos locales quedan fuera de Git.
- `src/lib/blog/content.ts` centraliza el filtro de borradores y fechas futuras, el orden por fecha de publicación y los datos de tarjetas. `src/lib/blog/presentation.ts` construye URL y formatea fechas y tiempos de lectura; las fechas visibles se muestran en español de México usando UTC. El catálogo ordena y calcula promedios directamente desde `readTimeMinutes`, sin extraer números de textos.

### Imports, estilos y navegación

Usa los alias definidos en `tsconfig.json`: `@/pages/`, `@/components/`, `@/layouts/`, `@/lib/`, `@/assets/` y `@/styles/`. Incluye la extensión real (`.ts`, `.astro`, `.svg`, `.css`) e importa el archivo concreto, sin barrels ni reexportaciones de conveniencia. Solo existen los patrones configurados; `@/` no es un alias genérico para cualquier archivo. `astro.config.mjs` usa rutas relativas compatibles con Node.

Los estilos globales se definen en `src/styles/global.css` mediante Tailwind CSS 4 (`@import`, `@theme` y `@plugin`). El contenido de los artículos utiliza Tailwind Typography. Las tarjetas muestran hasta tres líneas de descripción en cuadrícula y dos en lista.

La fuente `font-sans` usa el subconjunto latino de Inter servido desde `public/fonts/`, con respaldo de la tipografía del sistema. La licencia de la fuente se incluye en [OFL-Inter.txt](public/fonts/OFL-Inter.txt).

El logo completo está en `src/assets/marcvspt.svg` y el icono independiente en `src/assets/marcvspt-icon.svg`. `BaseLayout.astro` importa el icono con `?url&no-inline` para usarlo como favicon: el build genera un archivo SVG con una URL que cambia al modificar su contenido, evitando reutilizar un favicon anterior en caché. `public/favicon.svg` conserva una copia para la ruta antigua; el HTML nuevo utiliza el icono importado. Los cambios requieren un nuevo build y despliegue.

El layout incluye `ClientRouter` y un enlace de teclado al contenido principal de cada página. El menú móvil se abre con `details` y `summary`. El cierre con Escape, el buscador y el botón para copiar enlaces de artículos se inicializan con `astro:page-load` y limpian sus eventos antes de reemplazar la página. El buscador consulta título, descripción, categoría y etiquetas sin exigir tildes. Los parámetros `category`, `q`, `sort`, `view` y `page` permiten compartir el estado del catálogo y recuperarlo al volver con el navegador. Con JavaScript se muestran lotes de 18 resultados. Sin JavaScript se ve el catálogo completo. Las categorías con tres o más artículos publicados tienen archivo estático en `/blog/category/<slug>/`. Las opciones de orden se definen en `src/lib/blog/sort.ts`.

## RSS, sitemap y SEO

Antes de generar el sitemap, [blog-build.mjs](scripts/astro/blog-build.mjs) revisa el HTML de inicio, perfil y blog. Avisa si faltan títulos o descripciones, si se repiten entre páginas, si hay más o menos de un `h1` o si faltan la imagen social absoluta, la fecha del artículo o el atributo `alt`. También comprueba las rutas relativas que empiezan por `/blog/` y compara la canónica con la URL del JSON-LD y la última miga de pan de cada artículo. Estas comprobaciones locales no evalúan los enlaces externos, la calidad del texto alternativo ni la elegibilidad para resultados enriquecidos.

El sitemap toma `lastmod` de la fecha de actualización del artículo y, si no existe, de su fecha de publicación. Al cambiar sustancialmente el contenido, actualiza `updatedAt`. Las páginas generales no reciben una fecha artificial de compilación.

| Ruta | Origen | Comportamiento |
| --- | --- | --- |
| `/rss.xml` | `src/pages/rss.xml.ts` | Feed en español de México con artículos publicados, ordenados por fecha |
| `/sitemap-index.xml` | Integración `@astrojs/sitemap` | Índice de los archivos de sitemap generados durante el build |
| `/robots.txt` | `src/pages/robots.txt.ts` | Permite el rastreo y anuncia la URL del índice del sitemap |

El índice referencia archivos como `/sitemap-0.xml`. Las rutas de los artículos se generan con `getStaticPaths()` y excluyen borradores, por lo que estos tampoco se incluyen en el sitemap.

`BaseLayout.astro` anuncia el sitemap y el RSS en el HTML para que los lectores de feeds puedan descubrir `/rss.xml`. Genera por defecto una URL canónica para cada página, incluidos los artículos, a partir del dominio y la ruta, sin parámetros de búsqueda. También permite indicar una canónica explícita mediante la prop `canonical`.

La página 404 usa `noindex` y omite la canónica. Inicio y perfil usan `WebSite` y `ProfilePage`. El catálogo y las categorías usan `CollectionPage` con un `ItemList` en el orden inicial de las tarjetas. Si incluyen inéditos en la vista editorial, llevan `noindex` y omiten el JSON-LD. Los artículos públicos incluyen `BlogPosting` con autor, categoría, etiquetas, imagen y fechas, además de `BreadcrumbList` para las migas de pan.

Para modificar estas salidas, cambia los archivos de origen o la configuración y vuelve a generar el sitio. No edites los XML ni `robots.txt` dentro de `dist/`.

### Open Graph y botones para compartir

[BaseLayout.astro](src/layouts/BaseLayout.astro) genera los metadatos Open Graph y la tarjeta de X (`summary_large_image`). Ambos usan el mismo título, descripción y JPEG con URL absoluta. Open Graph incluye las dimensiones y el tipo de imagen. Si el artículo tiene `imageAlt`, se publica en `og:image:alt` y `twitter:image:alt`.

Al final de cada artículo publicado, [BlogPostLayout.astro](src/layouts/BlogPostLayout.astro) muestra tres enlaces que funcionan sin JavaScript. Cada enlace abre el formulario de la red en otra pestaña y deja la publicación en manos del lector.

| Acción | Datos enviados al abrir el enlace |
| --- | --- |
| X | Título del artículo y URL canónica |
| Facebook | URL canónica en el parámetro `u` |
| LinkedIn | URL canónica en el parámetro `url` |

Los destinos se definen en `getArticleShareLinks` de [links.ts](src/lib/links.ts) y las etiquetas en [texts.ts](src/lib/texts.ts). [article.ts](src/lib/ui/article.ts) activa «Copiar enlace» y, si el navegador admite `navigator.share`, el menú nativo de compartir. Los borradores y artículos programados omiten el panel completo.

Incluso desde `localhost`, los botones apuntan al dominio público configurado en `astro.config.mjs`. Para revisar una portada nueva antes del despliegue, busca la ruta de `og:image` en el HTML y abre esa ruta en el servidor de vista previa. Las redes solo podrán consultar la nueva versión cuando la página y el JPEG estén disponibles públicamente.

## Build y despliegue

El destino configurado es **Netlify**, con `@astrojs/netlify` y salida estática. Para generar y revisar la versión de producción:

```sh
pnpm run build
pnpm run preview
```

En la configuración del proyecto en Netlify, usa:

| Ajuste | Valor |
| --- | --- |
| Comando de build | `pnpm run build` |
| Directorio de publicación | `dist` |
| Node.js | Compatible con `engines.node` de `package.json` |

`pnpm run preview` usa [astro.preview.config.mjs](astro.preview.config.mjs) para servir los archivos estáticos de `dist/` con Astro. El adaptador de Netlify no admite `astro preview` directamente. Esta vista local no ejecuta funciones de Netlify ni reproduce sus reglas de cabeceras y redirecciones. El build y el despliegue conservan `astro.config.mjs` con el adaptador de Netlify.

### Reconstrucción diaria opcional

La función [publish-scheduled.mjs](netlify/functions/publish-scheduled.mjs) está programada a las 00:10 UTC. Sin `BLOG_DAILY_BUILD_HOOK` termina sin pedir un build. Para activarla se crea un [build hook de Netlify](https://docs.netlify.com/build/configure-builds/build-hooks/) de la rama de producción y se guarda su URL como variable privada `BLOG_DAILY_BUILD_HOOK` de Functions en producción. No se incluye la URL en el repositorio. Se debe desplegar de nuevo después de configurar o retirar la variable.

Al activarla se solicita una compilación diaria, incluso sin novedades. Consume cuota y puede publicar otros cambios de la rama seleccionada. Revisa el historial de [funciones programadas](https://docs.netlify.com/build/functions/scheduled-functions/) y de despliegues. Sin automatización se puede hacer un despliegue normal al llegar la fecha.

`public/_headers` establece caché prolongada para `/_astro/` y la fuente versionada. Al sustituir la fuente, cambia el nombre del archivo y actualiza la regla de caché, la URL de `@font-face` en `src/styles/global.css` y la precarga de `src/layouts/BaseLayout.astro`.

### Validación manual

Después del build, comprueba en el preview:

- Inicio, página personal, catálogo y artículos publicados.
- Menú móvil al navegar entre páginas, apertura con y sin JavaScript, cierre con Escape y devolución del foco al control de apertura.
- Búsqueda con y sin tildes, filtros combinados, orden, lista y cuadrícula, regreso al catálogo desde un artículo y estado sin resultados.
- Fechas, etiquetas, destacados, avisos de obsolescencia y exclusión de borradores y publicaciones futuras.
- Miniaturas en cuadrícula y lista, visor con teclado y Escape, índice, enlaces de sección, copia de código y navegación entre artículos.
- Contraste, zoom, movimiento reducido, tablas en móvil, archivo por tema y restauración de filtros desde la URL.
- `/rss.xml`, `/robots.txt`, `/sitemap-index.xml` y los XML referenciados por el índice.
- URL canónicas, etiquetas Open Graph y de X, y JSON-LD de artículos y listados.
- Botones de X, Facebook y LinkedIn con y sin JavaScript. Comprueba el destino sin publicar y verifica que «Copiar enlace» omita parámetros y fragmentos.

Tras el despliegue, comprueba la URL pública en la [prueba de resultados enriquecidos de Google](https://search.google.com/test/rich-results) y revisa las vistas previas sociales. `pnpm run test:site` compara los enlaces de las tres redes con la canónica y `og:url`. La indexación y el rendimiento de búsqueda se consultan por separado en Search Console.

Estas comprobaciones las ejecuta el propietario. Generar el build no sustituye la revisión de las interacciones en el navegador.

## Colaboración y mantenimiento

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para preparar contribuciones al sitio o al blog y seguir la convención de mensajes de commit.

Consulta [AGENTS.md](AGENTS.md) antes de trabajar con un agente. Mantén este README y las instrucciones de agentes coherentes con el código. Cuando cambien de forma importante la arquitectura, tecnologías, alias, despliegue o flujo de trabajo, actualiza también `AGENTS.md` en la misma tarea.

## Licencia

Este proyecto se distribuye bajo [GNU General Public License v3.0](LICENSE), con identificador `GPL-3.0-only`.
