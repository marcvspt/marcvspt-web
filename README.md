# marcvspt-web

Sitio personal y blog técnico de **Marcvs Pt**, dedicado a ciberseguridad, redes, Linux, análisis forense e infraestructura. Construido con Astro y publicado como sitio estático.

**Sitio:** [www.marcvspt.tech](https://www.marcvspt.tech) · **Licencia:** [GPL-3.0-only](LICENSE)

## Qué puedes hacer

- Consultar la trayectoria profesional, las habilidades y las formas de contacto de Marcvs Pt desde el [perfil](https://www.marcvspt.tech/about/).
- Buscar guías y análisis por tema o etiqueta, ordenar por fecha y compartir la URL del catálogo con los filtros aplicados.
- Consultar la [información legal](src/pages/legal.astro) desde el pie de cada página en `/legal/`. El aviso cubre el alojamiento en Netlify, la protección de Cloudflare, el contacto por correo y las condiciones de uso.
- Seguir las publicaciones con un lector de [RSS](https://www.marcvspt.tech/rss.xml) o [preparar un artículo](#crear-y-publicar-un-artículo) en Markdown.

## Cómo empezar

Abre el [blog](https://www.marcvspt.tech/blog/), busca «Linux» y elige una categoría. Cambia entre lista y cuadrícula, abre un artículo y vuelve con el navegador para recuperar la búsqueda. En las guías antiguas, revisa el aviso de obsolescencia y el entorno descrito antes de aplicar los pasos.

<a id="tecnologías"></a>

## Tecnologías y arquitectura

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

Astro valida los artículos de la colección, selecciona los publicados y genera páginas, imágenes y fuentes de sindicación durante el build. El navegador añade búsqueda, visor y acciones de lectura. La función programada de Netlify puede solicitar otro build al cambiar el día.

## Desarrollo local

### Requisitos

Usa Node.js **>=26.0.0** y **pnpm 12.31.0**, según `engines.node` y `packageManager` de [package.json](package.json). Para reproducir la versión principal de CI y Netlify, consulta [.nvmrc](.nvmrc).

1. Desde la raíz del repositorio, ejecuta `pnpm install`.
2. Para trabajar con el catálogo público puedes dejar el entorno sin configurar. Para revisar inéditos, prepara primero las [dos variables de desarrollo](#vista-local-de-borradores-y-artículos-programados).
3. Ejecuta `pnpm run dev` y abre la URL que imprime la terminal. El puerto habitual es `4321`, pero la URL anunciada indica el puerto efectivo.

## Variables de entorno

Consulta [.env.example](.env.example). Las opciones están comentadas. Configura solo las que necesites para cada entorno. Las variables del proceso tienen prioridad sobre los archivos que carga Node.

| Variable | Finalidad | Obligatoria | Alcance | Entorno |
| --- | --- | --- | --- | --- |
| `NODE_ENV` | Identifica el entorno. El esquema usa `production` como respaldo | Explícita para funciones de desarrollo | Servidor | `development` en desarrollo, `production` en producción |
| `DEV_BLOG_PREVIEW` | Incluye inéditos en la vista editorial. Por defecto `false` | Solo para esa vista | Servidor | Desarrollo |
| `ASTRO_EXPLICIT_DEVELOPMENT` | Registra si se indicó `development` antes de arrancar Astro | Interna, se calcula automáticamente | Servidor | Precarga de desarrollo |
| `SITE_URL` | Origen público para canónicas, redes, RSS, robots y sitemap | Opcional | Servidor, valor público | Desarrollo, build y pruebas del sitio |
| `BLOG_DAILY_BUILD_HOOK` | Autoriza la [reconstrucción diaria](#reconstrucción-diaria-opcional) | Solo para activarla | Secreto de Functions | Producción |

[Astro](astro.config.mjs) declara los campos de servidor con `envField` en `env.schema`. El blog los consume desde `astro:env/server`. La configuración resuelve `site` antes, desde el entorno del proceso. La función independiente usa `process.env`.

Para simular producción localmente, puedes guardar `NODE_ENV=production` y `SITE_URL=https://marcvspt.example/` en `.env.production`. El archivo es opcional para `build` y obligatorio para `test:site`. Usa un origen HTTP o HTTPS sin ruta, credenciales, consulta ni fragmento. Si se omite `SITE_URL`, se usa [el dominio del sitio](https://www.marcvspt.tech/).

Los scripts personalizados usan `node --env-file=<ruta>`. Node exige que el archivo exista, aunque esté vacío. `test` carga `.env.test`, `test:site` carga `.env.production`, `security` carga `.env.security` y `ci` carga `.env.ci` y requiere también los archivos de ambas suites. GitHub Actions prepara los archivos en cada trabajo. En PowerShell, desde la raíz, este bloque crea solo los que faltan.

```powershell
foreach ($file in '.env.test', '.env.production', '.env.ci', '.env.security') {
  if (-not (Test-Path -LiteralPath $file)) { New-Item -ItemType File -Path $file }
}
```

### Vista local de borradores y artículos programados

Tanto la terminal como el iniciador de VS Code usan `pnpm run dev`. Node carga primero el archivo opcional `.env`, después [la precarga editorial](scripts/dev/astro-dev.mjs) y por último la CLI de Astro. La precarga calcula `ASTRO_EXPLICIT_DEVELOPMENT` internamente.

Para ver los borradores y programados en inicio, catálogo, categorías y sus rutas habituales, añade estas dos líneas al archivo `.env` de la raíz y reinicia `pnpm run dev`.

```dotenv
NODE_ENV=development
DEV_BLOG_PREVIEW=true
```

En PowerShell también se pueden definir `$env:NODE_ENV = 'development'` y `$env:DEV_BLOG_PREVIEW = 'true'` antes de iniciar el servidor. La terminal tiene prioridad sobre `.env`. La precarga comprueba `NODE_ENV` antes de que Astro le asigne un valor automático. Evita exponer el servidor de desarrollo a otras personas.

Las tarjetas y los artículos llevan la etiqueta «Borrador» o «Programado». Estas páginas usan `noindex` y omiten las acciones de compartir. Si falta cualquiera de las dos condiciones se aplica el filtro público, igual que en el RSS, el build, el sitemap y `pnpm run preview`. Para volver a la vista pública, establece `DEV_BLOG_PREVIEW=false` donde la activaste y reinicia el servidor.

## Comandos

Desde la raíz, usa los siguientes comandos. Las rutas de los archivos de entorno ya están en [package.json](package.json). Ninguno de estos comandos despliega el sitio.

| Comando | Finalidad | Requisitos y efectos |
| --- | --- | --- |
| `pnpm install` | Preparar el entorno local | Instala dependencias y puede actualizar el lockfile |
| `pnpm install --frozen-lockfile` | Reproducir la instalación de CI | Requiere un lockfile coherente y lo conserva |
| `pnpm run dev` | Desarrollar y revisar borradores | Carga `.env` si existe, ejecuta la precarga e inicia Astro |
| `pnpm run build` | Generar la versión de producción | Actualiza `dist/` con el entorno de producción |
| `pnpm run preview` | Servir el sitio estático localmente | Requiere un build previo. Usa [astro.preview.config.mjs](astro.preview.config.mjs) |
| `pnpm run check` | Diagnosticar Astro y TypeScript | Requiere las dependencias de desarrollo. Compatibilidad pendiente con TypeScript 7 |
| `pnpm run test` | Probar precarga, publicación, vista editorial, ciclo de página y función diaria | Requiere `.env.test` y usa datos ficticios sin red ni `dist/` |
| `pnpm run test:site` | Revisar HTML, enlaces, accesibilidad básica, RSS, robots, sitemap, JSON-LD e imágenes sociales | Lee el build reciente y `public/_redirects` con el mismo entorno del build |
| `pnpm run ci` | Reproducir la integración continua | Instala con el lockfile congelado, ejecuta las pruebas y regenera `dist/` |
| `pnpm run security` | Revisar dependencias, código y secretos | Requiere Git, Docker en ejecución con contenedores Linux y acceso al registro de paquetes |
| `pnpm run astro --help` | Consultar la CLI de Astro | Requiere Astro instalado |
| `pnpm audit --audit-level high` | Consultar avisos de dependencias | Requiere red y falla ante avisos altos o críticos |

<a id="estructura-del-proyecto"></a>

## Organización del proyecto

```text
.
├── .github/workflows/       # Integridad y seguridad
├── .nvmrc                   # Versión principal de Node para CI y Netlify
├── docs/revision-blog.md    # Revisión editorial y técnica
├── netlify/functions/       # Reconstrucción diaria opcional
├── public/                  # URL fijas, fuentes, _headers y _redirects
├── scripts/
│   ├── ci/                  # Integridad y seguridad en local y GitHub Actions
│   ├── dev/                 # Precarga de desarrollo
│   └── astro/               # HTML, sitemap, Sharp e imágenes históricas
├── src/
│   ├── assets/              # Imágenes compartidas
│   ├── components/          # Tarjetas y otros componentes reutilizables
│   ├── data/blog/<slug>/    # index.md e imágenes de cada artículo
│   ├── layouts/             # BaseLayout y BlogPostLayout
│   ├── lib/                 # Datos, tipos, lógica del blog y navegador en ui/
│   ├── pages/               # Rutas, RSS y robots
│   ├── styles/global.css    # Tailwind y Typography
│   └── content.config.ts    # Colección y esquema del blog
├── tests/                   # unit/ y site/
├── astro.config.mjs         # Desarrollo y producción
└── astro.preview.config.mjs # Vista previa estática
```

El árbol resume los archivos principales. `dist/`, `.astro/`, `.netlify/` y `node_modules/` son directorios generados y no deben editarse manualmente.

### Textos del sitio

Los textos ajenos al Markdown se centralizan en `src/lib/texts.ts`, dentro de `TEXTS_GENERAL`, agrupados por sección. Incluye textos de interfaz, accesibilidad, metadatos, datos personales y mensajes del navegador. Para cambiarlos o añadirlos, edita ese catálogo e impórtalo mediante `@/lib/texts.ts`. Los textos con parámetros usan funciones, como `TEXTS_GENERAL.post.readTime(minutes)`.

Las URL e identificadores viven en `src/lib/navigation.ts` y `src/lib/links.ts`; las habilidades y experiencia, en `src/lib/profile.ts`. Los enlaces usan el contrato `id`, `label`, `href`; los metadatos de página usan `title`, `description`. Los iconos sociales se seleccionan mediante un `id` estable, independiente de su etiqueta. Las habilidades se muestran por nombre. `EXPERIENCE_START` fija el mes de inicio de la experiencia continua para calcular los años completos en UTC. En la experiencia, usa `occupation` y añade `href` si hay un sitio que enlazar.

`SITE_LOCALE` en `src/lib/site.ts` reúne el idioma del HTML y RSS y la configuración regional de fechas y búsqueda. Las fechas editoriales se muestran en UTC para conservar su día. Todavía no hay selección de idioma ni rutas por idioma. El contenido y frontmatter de los artículos siguen en Markdown y quedan fuera del catálogo. Los tipos del blog derivan de la colección, según el patrón de [colecciones de Astro](https://docs.astro.build/en/guides/content-collections/).

### Crear y publicar un artículo

Los artículos se redactan en tercera persona o con construcciones impersonales con «se». La misma convención se aplica al título, la descripción, los subtítulos, los pasos y los textos alternativos. Conserva intactos los comandos, el código, las salidas de consola y las citas literales.

#### Preparar el borrador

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

#### Redactar el contenido

[BlogPostLayout.astro](src/layouts/BlogPostLayout.astro) ya muestra el título como `h1`, la descripción, los datos del artículo y la portada. Abre el cuerpo con el problema, una situación concreta o un dato relevante. Usa `##` para las secciones y `###` para los apartados.

- **Guías técnicas.** Indica el entorno y los requisitos, explica el propósito de cada paso y muestra cómo comprobar el resultado. Identifica el lenguaje en los bloques de código.
- **Análisis.** Enlaza la fuente junto al dato. Aclara qué mide cada cifra, a qué periodo corresponde y qué limitaciones tiene la comparación. Distingue los hechos documentados de las hipótesis y predicciones.
- **Enlaces internos.** Usa texto descriptivo y la ruta publicada, por ejemplo `[reglas del firewall](/blog/configurar-firewall-linux/)`. Comprueba que el destino también esté publicado.

Como ejemplos de redacción, consulta el [análisis de cifras de CVE](src/data/blog/casi-un-ano-de-cve-en-30-dias-que-esta-pasando/index.md) y la [guía para desplegar Astro en Dokploy](src/data/blog/desplegar-proyecto-astro-dokploy/index.md).

#### Frontmatter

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

#### Portada e imágenes del cuerpo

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

#### Lectura y navegación

El índice aparece a partir de tres encabezados de nivel 2. Desde 1536 px se muestra en un lateral y resalta la sección activa. En pantallas más estrechas se usa un desplegable con un enlace «Volver al índice» al final del texto. Con JavaScript se pueden copiar bloques de código y ampliar imágenes con texto alternativo que no estén dentro de un enlace o botón.

La categoría enlaza a su archivo cuando reúne tres publicaciones. En los demás casos abre el catálogo filtrado. Los enlaces al artículo anterior, al siguiente y a los tres relacionados como máximo solo apuntan a publicaciones públicas. Las recomendaciones consideran la categoría y dan más peso a las etiquetas menos frecuentes.

#### Borradores y publicación

- Usa `draft: true` mientras preparas el artículo. Para revisarlo sin cambiar su estado ni su fecha, usa la [vista local de borradores y artículos programados](#vista-local-de-borradores-y-artículos-programados).
- Para publicar, cambia a `draft: false` u omite el campo. El artículo se incluye en el primer build iniciado a partir de las 00:00 UTC de `publishedAt`. Hasta entonces queda fuera del inicio, las rutas, el catálogo, el RSS y el sitemap. Una web estática requiere un nuevo despliegue para reflejar el cambio. La fecha de corte se fija al cargar el módulo, por lo que puede hacer falta reiniciar el servidor local al cambiar el día.
- Los archivos cuyo nombre empieza por `_` quedan fuera de la colección por el patrón del loader.
- Usa `featured: true` para marcar un artículo como destacado. La portada muestra hasta tres recientes por fecha de publicación y hasta tres destacados adicionales que no aparezcan entre los recientes.
- Durante el build, la línea `[blog]` muestra cuántos artículos están publicados, programados y en borrador, además de la próxima fecha programada si existe. Un borrador con fecha futura solo cuenta como borrador. El resumen no confirma el despliegue en Netlify.
- Para una actualización, puedes añadir `updatedAt: '2026-10-02'`. El orden del blog y la fecha de publicación del RSS siguen usando `publishedAt`. Ambas fechas deben ser fechas válidas entre comillas en formato `YYYY-MM-DD`, sin hora ni zona horaria.

Publicar o actualizar contenido requiere generar y desplegar de nuevo el sitio.

### Configuración y convenciones

#### Datos y dominio

- En `TEXTS_GENERAL.pages`, usa `label` para el menú y `title` para el título descriptivo de la página. En `src/lib/profile.ts`, el orden de `PROFESSIONAL_EXPERIENCE` determina el orden de la trayectoria en la página personal.
- `src/lib/blog/content.ts` centraliza el filtro de borradores y fechas futuras, el orden por fecha de publicación y los datos de tarjetas. `src/lib/blog/presentation.ts` construye URL y formatea fechas y tiempos de lectura; las fechas visibles se muestran en español de México usando UTC. El catálogo ordena y calcula promedios directamente desde `readTimeMinutes`, sin extraer números de textos.

#### Imports, estilos y navegación

Usa los alias definidos en `tsconfig.json`: `@/pages/`, `@/components/`, `@/layouts/`, `@/lib/`, `@/assets/` y `@/styles/`. Incluye la extensión real (`.ts`, `.astro`, `.svg`, `.css`) e importa el archivo concreto, sin barrels ni reexportaciones de conveniencia. Solo existen los patrones configurados; `@/` no es un alias genérico para cualquier archivo. `astro.config.mjs` usa rutas relativas compatibles con Node.

Los estilos globales se definen en `src/styles/global.css` mediante Tailwind CSS 4 (`@import`, `@theme` y `@plugin`). El contenido de los artículos utiliza Tailwind Typography. Las tarjetas muestran hasta tres líneas de descripción en cuadrícula y dos en lista.

La fuente `font-sans` usa el subconjunto latino de Inter servido desde `public/fonts/`, con respaldo de la tipografía del sistema. La licencia de la fuente se incluye en [OFL-Inter.txt](public/fonts/OFL-Inter.txt).

El logo completo está en `src/assets/marcvspt.svg` y el icono independiente en `src/assets/marcvspt-icon.svg`. `BaseLayout.astro` importa el icono con `?url&no-inline` para usarlo como favicon: el build genera un archivo SVG con una URL que cambia al modificar su contenido, evitando reutilizar un favicon anterior en caché. `public/favicon.svg` conserva una copia para la ruta antigua; el HTML nuevo utiliza el icono importado. Los cambios requieren un nuevo build y despliegue.

El layout usa navegación nativa, transiciones CSS si se admite movimiento y un enlace de teclado al contenido principal. El menú móvil se abre con `details` y `summary`. El cierre con Escape, el buscador y el botón para copiar enlaces de artículos se inicializan al cargar sus módulos. `pageSignal()` limpia eventos al descartar el documento y los conserva si vuelve desde la caché de navegación. Así se evita que `ClientRouter` guarde posiciones en `sessionStorage`. El buscador consulta título, descripción, categoría y etiquetas sin exigir tildes. Los parámetros `category`, `q`, `sort`, `view` y `page` permiten compartir el estado del catálogo y recuperarlo al volver con el navegador. Con JavaScript se muestran lotes de 18 resultados. Sin JavaScript se ve el catálogo completo. Las categorías con tres o más artículos publicados tienen archivo estático en `/blog/category/<slug>/`. Las opciones de orden se definen en `src/lib/blog/sort.ts`.

## API e integraciones

Los [documentos públicos de sindicación y rastreo](#seo-y-rastreo) se consultan sin autenticación. Los [enlaces sociales](#open-graph-y-botones-para-compartir) abren el formulario de cada red.

La [función programada](netlify/functions/publish-scheduled.mjs) termina sin hacer solicitudes si falta el secreto. Solo acepta un hook de `https://api.netlify.com` con ruta `/build_hooks/<id>` y sin credenciales de usuario en la URL. Envía un `POST` con `{}` y rechaza redirecciones. Una URL inválida, un fallo de conexión o una respuesta fuera de 2xx producen un error sin revelar el hook.

## Seguridad y privacidad

La [página legal](src/pages/legal.astro) se genera en español en `/legal/`, con canónica propia y datos `WebPage`. El índice y todos los pies comparten [LegalLinks](src/components/LegalLinks.astro) y `LEGAL_LINKS` de [navigation.ts](src/lib/navigation.ts). Los enlaces son `/legal/#terms`, `/legal/#privacy` y `/legal/#cookies`. El pie conserva un enlace a la página completa. El nuevo fragmento de privacidad evita depender de la primera sección.

Mantén los textos e inventario en `TEXTS_GENERAL.legal` y el contacto, revisión editorial y recursos oficiales en [links.ts](src/lib/links.ts). La fecha se actualiza al revisar el aviso y alimenta también el JSON-LD. El [aviso breve](src/components/PrivacyNote.astro) precede al buscador y al correo del perfil y del pie. El filtro modifica la URL, el correo se envía desde otra aplicación y el RSS no registra suscriptores. No hay un panel de preferencias ni variables nuevas.

Antes de publicar, resuelve los [pendientes de titularidad, proveedores y medición](docs/legal.md). Netlify aplica en [public/_headers](public/_headers) restricciones de recursos y conexiones, supresión del referente y `no-transform` en rutas HTML para evitar inyecciones del proxy. La vista previa estática no reproduce estas cabeceras ni las reglas de Cloudflare. Verifica por separado el correo sin JavaScript, la ausencia de medición automática y las políticas de informes del navegador en el borde.

Mantén `.env` y `.env.*` fuera de Git salvo el ejemplo comentado. Guarda el hook exclusivamente en Functions. Evita incluir credenciales en capturas, registros o contenido público. El filtro editorial controla qué páginas se generan. Los archivos de `public/` y los originales de la lista histórica se publican independientemente de `draft`.

<a id="rss-sitemap-y-seo"></a>

## SEO y rastreo

Antes de generar el sitemap, [blog-build.mjs](scripts/astro/blog-build.mjs) revisa el HTML de inicio, perfil, información legal y blog. Avisa si faltan títulos o descripciones, si se repiten entre páginas, si hay más o menos de un `h1` o si faltan la imagen social absoluta, la fecha del artículo o el atributo `alt`. También comprueba las rutas relativas que empiezan por `/blog/` y compara la canónica con la URL del JSON-LD y la última miga de pan de cada artículo. Estas comprobaciones locales no evalúan los enlaces externos, la calidad del texto alternativo ni la elegibilidad para resultados enriquecidos.

El sitemap toma `lastmod` de la fecha de actualización del artículo y, si no existe, de su fecha de publicación. Al cambiar sustancialmente el contenido, actualiza `updatedAt`. Las páginas generales no reciben una fecha artificial de compilación.

| Ruta | Origen | Comportamiento |
| --- | --- | --- |
| `/rss.xml` | `src/pages/rss.xml.ts` | Feed en español de México con artículos publicados, ordenados por fecha |
| `/sitemap-index.xml` | Integración `@astrojs/sitemap` | Índice de los archivos de sitemap generados durante el build |
| `/robots.txt` | `src/pages/robots.txt.ts` | Permite el rastreo y anuncia la URL del índice del sitemap |

El índice referencia archivos como `/sitemap-0.xml`. Las rutas de los artículos se generan con `getStaticPaths()` y excluyen borradores y artículos futuros en el build, por lo que estos tampoco se incluyen en el sitemap.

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

<a id="validación-de-cambios"></a>

## Verificación

### Pruebas locales

Prepara los [archivos de entorno](#variables-de-entorno) y ejecuta los comandos desde la raíz en este orden. Si falla un paso, corrígelo antes de continuar para evitar revisar una compilación anterior.

```sh
pnpm run test
pnpm run build
pnpm run test:site
```

Cada comando de pruebas descubre los archivos `*.test.mjs` de su carpeta y subcarpetas mediante `node:test`.

- En `tests/unit/`, la [prueba de la función diaria](tests/unit/publish-scheduled.test.mjs) simula el entorno y las solicitudes HTTP. Comprueba el horario, la ausencia de configuración, los destinos inválidos y los errores sin solicitar un build real.
- En `tests/site/`, las [pruebas del sitio](tests/site/site.test.mjs) leen `dist/` y `public/_redirects` desde la raíz. Comprueban que el inicio anuncie el RSS y el sitemap, que `robots.txt` apunte al índice y que este incluya todos los mapas generados. También comparan los dominios y las rutas con el HTML.

Por separado, `pnpm run check` ejecuta `astro check` localmente para diagnosticar Astro y TypeScript. Su compatibilidad con TypeScript 7 está pendiente.

### Antes de enviar cambios

Desde la raíz, ejecuta ambos comandos por separado. Cada uno devuelve un código distinto de cero si falla alguna comprobación.

```sh
pnpm run ci
pnpm run security
```

`pnpm run ci` ejecuta `pnpm install --frozen-lockfile`, `test`, `build` y `test:site` en orden. Se detiene en el primer error. El build y las pruebas del sitio usan `NODE_ENV=production` y `SITE_URL=https://marcvspt.example/` aunque haya otros valores en la terminal o en `.env.production`. Para recuperar las URL habituales en `dist/`, ejecuta `pnpm run build` de nuevo.

`pnpm run security` comprueba Docker con `docker info`. Si falta, instala Docker Desktop o Docker Engine. Si no responde, inicia el servicio y revisa los permisos. La auditoría de pnpm usa la red y Docker descarga las imágenes de GHCR si faltan. Bearer y TruffleHog revisan una copia temporal de los archivos regulares de Git con los cambios actuales, incluidos los nuevos sin ignorar. La copia se elimina al finalizar. TruffleHog también revisa los commits desde la referencia local de seguimiento si es antecesora de `HEAD`. Sin una base válida revisa todo el historial disponible. El comando no actualiza las referencias remotas.

Para repetir un trabajo de GitHub por separado, usa `pnpm run security dependencies` (auditoría sin Docker), `pnpm run security code` (Bearer) o `pnpm run security secrets` (historial Git). La revisión adicional de secretos en archivos sin commit se ejecuta con el comando completo.

### Integración continua

En cada push y pull request se ejecutan dos flujos independientes de GitHub Actions. Netlify gestiona el despliegue.

- [Integridad del sitio](.github/workflows/ci.yml) usa `pnpm install --frozen-lockfile` y ejecuta la secuencia anterior con `SITE_URL=https://marcvspt.example/` para comprobar también la canónica de inicio. El diagnóstico de tipos queda comentado en CI.
- [Seguridad](.github/workflows/security.yml) ejecuta tres trabajos en paralelo. `pnpm audit --audit-level high` falla ante vulnerabilidades conocidas altas o críticas. Bearer CLI analiza el código sin clave de API y omite los fragmentos de código en el informe. TruffleHog busca posibles secretos en los commits nuevos o en todo el historial alcanzable si falta una base válida. Se ejecuta sin red y muestra solo el detector, el archivo y el commit de cada hallazgo. Ambos analizadores fallan si encuentran coincidencias, que requieren revisión.

Las comprobaciones de HTML detectan errores en los patrones de marcado del proyecto. Se complementan con revisión manual de teclado, contraste, zoom, visor y lectura en móvil. Las pruebas de enlaces se limitan al sitio y a los destinos históricos incluidos en el build. La respuesta HTTP de las redirecciones se comprueba en Netlify.

La [revisión del blog](docs/revision-blog.md) recoge criterios de vigencia, temas de búsqueda y comprobaciones de producción.

### Validación manual

Después del build, ejecuta `pnpm run preview`. La configuración estática sirve solo `dist/` porque el adaptador de Netlify no proporciona servidor de preview. Las funciones, cabeceras y redirecciones requieren comprobación en Netlify.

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

<a id="build-y-despliegue"></a>

## Despliegue

Netlify utiliza [astro.config.mjs](astro.config.mjs) con `@astrojs/netlify` y salida estática. Configura el proyecto desde la raíz.

| Ajuste | Valor |
| --- | --- |
| Comando de build | `pnpm run build` |
| Directorio de publicación | `dist` |
| Node.js para el build | [.nvmrc](.nvmrc), compartido con ambos flujos de CI. Consulta la [selección de versión en Netlify](https://docs.netlify.com/build/configure-builds/manage-dependencies/) |
| pnpm | `packageManager` de [package.json](package.json) |
| Variables de Builds en producción | Conserva `NODE_ENV` y configura `SITE_URL` con el origen público real y **Contains secret** desmarcado |

Vuelve a desplegar para aplicar cambios de configuración. `public/_headers` establece caché prolongada para `/_astro/` y la fuente versionada. Al sustituir la fuente, cambia el nombre del archivo y actualiza la regla de caché, la URL de `@font-face` en `src/styles/global.css` y la precarga de `src/layouts/BaseLayout.astro`.

### Reconstrucción diaria opcional

La función [publish-scheduled.mjs](netlify/functions/publish-scheduled.mjs) está programada a las 00:10 UTC. Sin `BLOG_DAILY_BUILD_HOOK` termina sin pedir un build. Para activarla se crea un [build hook de Netlify](https://docs.netlify.com/build/configure-builds/build-hooks/) de la rama de producción y se guarda su URL como variable privada `BLOG_DAILY_BUILD_HOOK` de Functions en producción. No se incluye la URL en el repositorio. Se debe desplegar de nuevo después de configurar o retirar la variable.

Al activarla se solicita una compilación diaria, incluso sin novedades. Consume cuota y puede publicar otros cambios de la rama seleccionada. Revisa el historial de [funciones programadas](https://docs.netlify.com/build/functions/scheduled-functions/) y de despliegues. Sin automatización se puede hacer un despliegue normal al llegar la fecha.

## Solución de problemas

- **El servidor usa otro puerto.** Abre la dirección indicada al arrancar en la terminal o en VS Code.
- **Faltan inéditos.** Revisa las dos [variables editoriales](#vista-local-de-borradores-y-artículos-programados) en la terminal y en `.env`. Reinicia desarrollo tras cambiarlas o al cruzar la medianoche UTC.
- **La canónica es incorrecta.** Revisa el origen y la prioridad de la terminal. Repite el build y la prueba del sitio sin cambiar el entorno entre pasos. Sin `SITE_URL` se omite la prueba específica de esa variable.
- **La vista previa muestra contenido anterior.** Genera de nuevo `dist/` antes de iniciar la vista previa.
- **Faltan diagnósticos.** Si `check` indica que falta `@astrojs/check` o `typescript`, comprueba que ambas figuren en las `devDependencies` de [package.json](package.json) y ejecuta `pnpm install --frozen-lockfile` desde la raíz para restaurar las versiones del proyecto.

<a id="colaboración-y-mantenimiento"></a>

## Colaboración

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para preparar contribuciones al sitio o al blog y seguir la convención de mensajes de commit.

**Trabajo con agentes:** el propietario ejecuta todos los comandos de pnpm y las instalaciones. Los agentes indican qué ejecutar y para qué, sin usar otras herramientas para eludir esa regla. Las instrucciones completas están en [AGENTS.md](AGENTS.md).

## Licencia

Este proyecto se distribuye bajo [GNU General Public License v3.0](LICENSE), con identificador `GPL-3.0-only`. El [pie de página](src/components/Footer.astro) calcula el año durante el build y enlaza la licencia del repositorio.
