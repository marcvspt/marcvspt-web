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
- `pnpm` disponible en el entorno.

Ejecuta los comandos desde la raíz del repositorio:

```sh
pnpm install
pnpm run dev
```

El servidor de desarrollo usa normalmente `http://localhost:4321`; consulta la dirección que muestre la terminal.

### Comandos

| Comando | Propósito |
| --- | --- |
| `pnpm install` | Instalar las dependencias del proyecto |
| `pnpm run dev` | Iniciar el servidor de desarrollo |
| `pnpm run check` | Comprobar tipos y diagnósticos de archivos Astro y TypeScript |
| `pnpm run build` | Generar la salida de producción en `dist/` |
| `pnpm run preview` | Revisar localmente el último build; requiere generarlo primero |
| `pnpm run astro --help` | Consultar los comandos de la CLI de Astro |

**Trabajo con agentes:** el propietario ejecuta todos los comandos de pnpm y las instalaciones. Los agentes indican qué ejecutar y para qué, sin usar otras herramientas para eludir esa regla. Las instrucciones completas están en [AGENTS.md](AGENTS.md).

Si la copia todavía no incluye las dependencias de `check`, el propietario las añade desde la raíz con `pnpm add -D -E @astrojs/check@0.9.12 typescript@5.9.2`. Esto actualiza el manifiesto y el lockfile.

## Estructura del proyecto

```text
.
├── public/                  # Archivos públicos servidos sin transformación
│   ├── favicon.svg
│   ├── _redirects           # Miniaturas históricas en Netlify
│   ├── fonts/               # Inter y su licencia
│   └── img/                 # Recursos con URL pública fija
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
│   │   ├── blog/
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
│   │   │   ├── presentation.ts # URL y formato de fechas y lectura
│   │   │   └── sort.ts      # Opciones y comparadores del catálogo
│   │   └── ui/blog-search.ts # Búsqueda, filtros, orden y vista del catálogo
│   ├── styles/global.css    # Tailwind, Typography y estilos compartidos
│   └── content.config.ts   # Colección y esquema del blog
├── astro.config.mjs
├── legacy-blog-images.mjs   # Compatibilidad con URL históricas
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

Las URL e identificadores viven en `src/lib/navigation.ts` y `src/lib/links.ts`; las habilidades y experiencia, en `src/lib/profile.ts`. Los enlaces usan el contrato `id`, `label`, `href`; los metadatos de página usan `title`, `description`. Los iconos sociales se seleccionan mediante un `id` estable, independiente de su etiqueta. Los porcentajes son números (`percentage`), y el símbolo `%` se añade al renderizar. En la experiencia, usa `occupation` y añade `href` si hay un sitio que enlazar.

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

Como ejemplos de redacción, consulta el [análisis de cifras de CVE](src/data/blog/casi-un-ano-de-cve-en-30-dias-que-pasa-en-el-mundo-y-en-mexico/index.md) y el [caso de una sucursal con un solo firewall](src/data/blog/el-parche-salio-el-lunes-el-firewall-no-puede-esperar-al-domingo/index.md).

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
| `imageAlt` | Texto | No | Describe la información de la portada, por ejemplo los valores de una gráfica. Omítelo si es decorativa |
| `thumbnail` | Imagen local | No | Usa otra composición en las tarjetas. Por defecto se usa la portada |
| `featured` | Booleano | No | Destacar en la portada; por defecto `false` |
| `draft` | Booleano | No | Excluir de la publicación; por defecto `false` |

Cada valor distinto de `category` crea un filtro. Revisa las categorías existentes y respeta su ortografía. Ordena las etiquetas por relevancia. El catálogo muestra las dos primeras y busca en todas.

### Portada e imágenes del cuerpo

Respeta las mayúsculas en las rutas relativas. Para las capturas con texto pequeño conviene partir de PNG o WebP sin pérdida. Si la portada es una gráfica o un diagrama, describe su mensaje en `imageAlt`. Este ejemplo usa un SVG local.

```yaml
image: './flujo-ssh.svg'
imageAlt: 'El firewall permite el acceso SSH desde la red de administración y bloquea las demás redes.'
```

Cada imagen del cuerpo lleva su propio texto alternativo en Markdown. Si se cita una figura externa, enlaza la fuente y comprueba que la imagen siga accesible.

Astro valida las imágenes del frontmatter con `image()` y genera las variantes durante el build con Sharp. El adaptador usa `netlify({ imageCDN: false })` para que también estén disponibles en la vista previa local. Las tarjetas usan WebP y las portadas usan AVIF con respaldo WebP y carga prioritaria. Los metadatos sociales usan un JPEG de hasta 1200 px de ancho sin recorte. Los SVG conservan su formato en los tres casos. No hace falta exportar miniaturas por tamaño.

Reserva `public/` para URL fijas y `src/assets/` para recursos compartidos. Al terminar el build, [legacy-blog-images.mjs](legacy-blog-images.mjs) copia los originales de su lista a las rutas históricas sin consultar `draft`. Si cambias un archivo de esa lista, revisa su ruta de origen y las redirecciones de miniaturas en [public/_redirects](public/_redirects). Deja los artículos nuevos fuera de ambos archivos.

### Borradores y publicación

- Usa `draft: true` mientras preparas el artículo. Los borradores no aparecen en la portada, el catálogo, las rutas de artículos, el RSS ni el sitemap; tampoco tienen una página de previsualización en desarrollo.
- Para revisar la página localmente con `pnpm run dev`, cambia temporalmente a `draft: false`. Restablece `draft: true` antes de compartir el cambio si el artículo sigue en preparación.
- Para publicar, cambia a `draft: false` u omite el campo. **Una fecha futura en `publishedAt` no programa la publicación.** El siguiente build incluirá el artículo.
- Los archivos cuyo nombre empieza por `_` quedan fuera de la colección por el patrón del loader.
- Usa `featured: true` para marcar un artículo como destacado. La portada muestra hasta tres recientes por fecha de publicación y hasta tres destacados adicionales que no aparezcan entre los recientes.
- Para una actualización, puedes añadir `updatedAt: '2026-10-02'`. El orden del blog y la fecha de publicación del RSS siguen usando `publishedAt`.

Publicar o actualizar contenido requiere generar y desplegar de nuevo el sitio.

## Configuración y convenciones

### Datos y dominio

- En `TEXTS_GENERAL.pages`, usa `label` para el menú y `title` para el título descriptivo de la página. En `src/lib/profile.ts`, el orden de `PROFESSIONAL_EXPERIENCE` determina el orden de la trayectoria en la página personal.
- Cambia el dominio únicamente en la propiedad `site` de `astro.config.mjs`. Las canónicas usan `Astro.site`, y los endpoints de RSS y robots obtienen el dominio del contexto de Astro. Mantén esta propiedad configurada para generar también el sitemap; `SITE_DATA` contiene el nombre y la descripción, sin duplicar el dominio.
- `src/lib/blog/content.ts` centraliza el filtro de borradores, el orden por fecha de publicación y los datos de tarjetas. `src/lib/blog/presentation.ts` construye URL y formatea fechas y tiempos de lectura; las fechas visibles se muestran en español de México usando UTC. El catálogo ordena y calcula promedios directamente desde `readTimeMinutes`, sin extraer números de textos.

### Imports, estilos y navegación

Usa los alias definidos en `tsconfig.json`: `@/pages/`, `@/components/`, `@/layouts/`, `@/lib/`, `@/assets/` y `@/styles/`. Incluye la extensión real (`.ts`, `.astro`, `.svg`, `.css`) e importa el archivo concreto, sin barrels ni reexportaciones de conveniencia. Solo existen los patrones configurados; `@/` no es un alias genérico para cualquier archivo. `astro.config.mjs` usa rutas relativas compatibles con Node.

Los estilos globales se definen en `src/styles/global.css` mediante Tailwind CSS 4 (`@import`, `@theme` y `@plugin`). El contenido de los artículos utiliza Tailwind Typography. Las tarjetas muestran hasta tres líneas de descripción en cuadrícula y dos en lista.

La fuente `font-sans` usa el subconjunto latino de Inter servido desde `public/fonts/`, con respaldo de la tipografía del sistema. La licencia de la fuente se incluye en [OFL-Inter.txt](public/fonts/OFL-Inter.txt).

El logo completo está en `src/assets/marcvspt.svg` y el icono independiente en `src/assets/marcvspt-icon.svg`. `BaseLayout.astro` importa el icono con `?url&no-inline` para usarlo como favicon: el build genera un archivo SVG con una URL que cambia al modificar su contenido, evitando reutilizar un favicon anterior en caché. `public/favicon.svg` conserva una copia para la ruta antigua; el HTML nuevo utiliza el icono importado. Los cambios requieren un nuevo build y despliegue.

El layout incluye `ClientRouter` y un enlace de teclado al contenido principal de cada página. El menú móvil se abre con `details` y `summary`. El cierre con Escape, el buscador y el botón para copiar enlaces de artículos se inicializan con `astro:page-load` y limpian sus eventos antes de reemplazar la página. El buscador consulta título, descripción, categoría y etiquetas sin exigir tildes. Conserva categoría, búsqueda, orden y vista durante la navegación dentro de la sesión de la página. Las opciones de orden se definen en `src/lib/blog/sort.ts`.

## RSS, sitemap y SEO

| Ruta | Origen | Comportamiento |
| --- | --- | --- |
| `/rss.xml` | `src/pages/rss.xml.ts` | Feed en español de México con artículos publicados, ordenados por fecha |
| `/sitemap-index.xml` | Integración `@astrojs/sitemap` | Índice de los archivos de sitemap generados durante el build |
| `/robots.txt` | `src/pages/robots.txt.ts` | Permite el rastreo y anuncia la URL del índice del sitemap |

El índice referencia archivos como `/sitemap-0.xml`. Las rutas de los artículos se generan con `getStaticPaths()` y excluyen borradores, por lo que estos tampoco se incluyen en el sitemap.

`BaseLayout.astro` anuncia el sitemap y el RSS en el HTML para que los lectores de feeds puedan descubrir `/rss.xml`. Genera por defecto una URL canónica para cada página, incluidos los artículos, a partir del dominio y la ruta, sin parámetros de búsqueda. También permite indicar una canónica explícita mediante la prop `canonical`.

El layout publica metadatos Open Graph para compartir enlaces. Los artículos usan su portada y añaden datos estructurados `BlogPosting` con autor, categoría y fechas. Si se proporciona `imageAlt`, se usa en la portada y en `og:image:alt`. Las miniaturas de las tarjetas son decorativas.

Para modificar estas salidas, cambia los archivos de origen o la configuración y vuelve a generar el sitio. No edites los XML ni `robots.txt` dentro de `dist/`.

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

El preview sirve para revisar el build local; el despliegue se realiza desde el flujo configurado en Netlify.

### Validación manual

Después del build, comprueba en el preview:

- Inicio, página personal, catálogo y artículos publicados.
- Menú móvil al navegar entre páginas, apertura con y sin JavaScript, cierre con Escape y devolución del foco al control de apertura.
- Búsqueda con y sin tildes, filtros combinados, orden, lista y cuadrícula, regreso al catálogo desde un artículo y estado sin resultados.
- Fechas, etiquetas, destacados y exclusión de borradores.
- `/rss.xml`, `/robots.txt`, `/sitemap-index.xml` y los XML referenciados por el índice.
- URL canónicas, etiquetas Open Graph y JSON-LD `BlogPosting` en el HTML correspondiente.

Estas comprobaciones las ejecuta el propietario. Generar el build no sustituye la revisión de las interacciones en el navegador.

## Colaboración y mantenimiento

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para preparar contribuciones al sitio o al blog y seguir la convención de mensajes de commit.

Consulta [AGENTS.md](AGENTS.md) antes de trabajar con un agente. Mantén este README y las instrucciones de agentes coherentes con el código. Cuando cambien de forma importante la arquitectura, tecnologías, alias, despliegue o flujo de trabajo, actualiza también `AGENTS.md` en la misma tarea.

## Licencia

Este proyecto se distribuye bajo [GNU General Public License v3.0](LICENSE), con identificador `GPL-3.0-only`.
