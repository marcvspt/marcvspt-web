# Instrucciones para agentes

Estas instrucciones se aplican a todo el repositorio.

## Contexto del proyecto

- Sitio personal y blog técnico en español, construido con Astro 7, TypeScript, Tailwind CSS 4 y `@tailwindcss/typography`. Consulta `package.json` para las versiones concretas y mantén los cambios compatibles con ellas.
- El destino de despliegue configurado es Netlify, con `@astrojs/netlify` y salida estática (`output: 'static'`) en `astro.config.mjs`. Mantén la compatibilidad con ese entorno; no cambies el adaptador, el proveedor ni el modo de salida salvo que el alcance solicitado lo requiera.
- Consulta el [README](README.md#cómo-empezar) para el recorrido del sitio y la [guía editorial](README.md#crear-y-publicar-un-artículo) para preparar contenido.

## Antes de editar

- Lee estas instrucciones y revisa `git status`, los cambios preparados y sin preparar y los archivos nuevos de tu ámbito.
- Revisa `package.json`, `astro.config.mjs`, `tsconfig.json`, `pnpm-workspace.yaml` y los consumidores de los archivos afectados.
- Mantén los cambios dentro del alcance solicitado y conserva el trabajo existente del propietario.
- No edites salidas generadas en `dist/`, `.astro/`, `.netlify/` ni dependencias en `node_modules/`.
- No leas secretos ni actives hooks, publiques o despliegues sin autorización expresa.

<a id="ejecución-de-comandos-y-dependencias"></a>

## Responsabilidades y comandos

- El propietario ejecuta todos los comandos de `pnpm`. No ejecutes `pnpm install`, `pnpm add`, `pnpm update`, `pnpm remove`, `pnpm run`, `pnpm build`, `pnpm exec`, `pnpm dlx` ni otros comandos de pnpm.
- Cuando hagan falta desarrollo, build, preview, comprobaciones o cambios de dependencias, indica el comando exacto, para qué sirve y desde qué directorio debe ejecutarse. Espera los resultados del propietario si necesitas esa validación para continuar.
- No eludas esta regla usando npm, yarn, bun, npx, ejecutables directos o scripts equivalentes para realizar las tareas reservadas al propietario. No instales ni actualices herramientas o dependencias por tu cuenta.
- Puedes explorar archivos, editar código y documentación, y realizar comprobaciones de solo lectura como `git diff --check`.
- Para comprobar los tipos y diagnósticos de Astro y TypeScript, indica al propietario que ejecute `pnpm run check` desde la raíz. El script requiere `@astrojs/check` y `typescript`. Si faltan en el manifiesto, informa al propietario para que los añada.
- Para la vista previa local, el propietario usa `pnpm run preview` después del build. El script selecciona `astro.preview.config.mjs` y sirve solo `dist/`. Conserva la configuración de Netlify en `astro.config.mjs` para desarrollo y build. No uses el preview estático para validar funciones, cabeceras ni redirecciones de Netlify.
- Conserva las opciones de los comandos de Astro. Solo el propietario decide si los personaliza.

## Organización y manifiesto

- Toma los requisitos de Node y pnpm de `engines.node` y `packageManager` de [package.json](package.json). Alinea `.nvmrc` con el mínimo de Node para ambos workflows y el build de Netlify. Mantén coherentes `pnpm-lock.yaml` y `pnpm-workspace.yaml`.
- Sigue `orderManifest` de [templates-astro](https://github.com/marcvspt/templates-astro). Usa dos espacios, salto final y el orden `name`, `version`, `private` si existe, `description`, `license`, `type`, `packageManager`, `engines`, `scripts`, `dependencies` y `devDependencies`. Conserva los campos adicionales al final, ESM, `GPL-3.0-only`, versiones y clasificación. Ordena cada grupo de dependencias con `Object.keys(...).sort()`.
- Incluye solo scripts implementados. Ordena `dev`, `build`, `preview`, `start`, `check`, `lint`, `lint:fix`, `format`, `format:check`, `test`, `test:site`, `test:e2e`, `db:seed:dev`, `db:seed:prod`, `db:seed:key`, los propios por nombre completo con `Object.keys(...).sort()` y finalmente `astro`.
- Mantén las configuraciones de Astro en la raíz, la precarga en `scripts/dev/` y los auxiliares de build e imágenes en `scripts/astro/`. Usa rutas relativas de Node. Los originales históricos se resuelven con `../../src/data/blog/` desde `import.meta.url`. Conserva el código del navegador en `src/lib/ui/` y la función programada en `netlify/functions/`.
- Organiza utilidades ESM por función en `scripts/<ámbito>/`. Resuelve los recursos relativos al módulo, conserva los consumidores, los argumentos y los códigos de salida. Proporciona ayuda y errores claros en utilidades de consola.
- `src/pages/` define las rutas; `src/components/` contiene componentes reutilizables y `src/layouts/` las plantillas.
- La colección `blog` se define en `src/content.config.ts` y carga artículos desde `src/data/blog/`. Respeta el esquema del frontmatter y el filtro de borradores `draft`.
- Debes usar los alias definidos en `tsconfig.json` para los imports internos de `src/`: `@/pages/`, `@/components/`, `@/layouts/`, `@/lib/`, `@/assets/` y `@/styles/`. Usa la extensión real explícita e importa el archivo concreto, sin barrels ni reexportaciones de conveniencia. No existen `@/scripts/`, `@/sections/` ni un alias genérico. En archivos que ejecuta Node fuera de Astro, como `astro.config.mjs`, usa rutas relativas compatibles con ese entorno. Respeta el estilo de los archivos que modifiques.

## Variables de entorno

- Conserva el orden de desarrollo con `.env` opcional, precarga y CLI de Astro. La marca `ASTRO_EXPLICIT_DEVELOPMENT` se calcula internamente. Ignora `.env` y `.env.*` salvo `.env.example`, que debe mantener las opciones comentadas y sin valores secretos.
- Conserva `.env.production` opcional en `build` y obligatorio en `test:site` para compartir `SITE_URL` y `NODE_ENV`. El entorno del proceso tiene prioridad.
- Declara siempre `NODE_ENV` en `env.schema` de `astro.config.mjs` con `envField`, aunque ninguna función lo consuma. En Astro usa los campos nativos y lee las variables del proyecto desde `astro:env/server`. Reserva `astro:env/client` para datos públicos que necesite el navegador. Fuera de Astro, los scripts de Node y las funciones independientes pueden usar `process.env` y otras API nativas de Node.
- Cada función exclusiva de desarrollo requiere `pnpm run dev`, `NODE_ENV=development` explícito y su propia bandera `DEV_*` definida con `envField.boolean` y `default: false`. Documenta las banderas en `.env.example` y en el README.
- Solo `pnpm run dev` con `NODE_ENV=development` y `DEV_BLOG_PREVIEW=true` en la terminal o en `.env` permite ver borradores y programados en las rutas habituales. `scripts/dev/astro-dev.mjs` conserva esa decisión antes de que Astro complete la variable. Si falta alguna condición, aplica el filtro público. Mantén las etiquetas de estado, `noindex` y la ausencia de acciones para compartir en artículos inéditos. El RSS llama a `getPublishedPosts()` sin vista editorial. El build, el sitemap y la vista estática siempre deben excluir inéditos.
- En `astro.config.mjs`, resuelve `site` desde `SITE_URL` del entorno del proceso con `getEnv` y `validateEnvVariable` de `astro/env/runtime` antes de que esté disponible `astro:env/server`. Conserva el origen público de respaldo para canónicas, RSS y sitemap. En Netlify configura `SITE_URL` en Builds y conserva `NODE_ENV`. Los componentes usan `Astro.site` y los endpoints usan `context.site`. Evita duplicar el dominio en `SITE_DATA`.
- Todos los scripts personalizados de `package.json` deben comenzar con `node --env-file=<ruta>`, incluidos futuros `security:*`. Conserva las opciones de los comandos estándar de Astro. Usa `pnpm run <script>` con argumentos funcionales y sufijos por destino si procede. Evita buscar archivos implícitamente en el módulo. Valida con datos ficticios y recuerda que `--env-file` no aísla las variables heredadas.

## Base de datos y API

- El sitio no usa base de datos. Los endpoints estáticos de RSS y robots usan `context.site`. Mantén el [contrato del hook](README.md#api-e-integraciones) en `netlify/functions/publish-scheduled.mjs`. Conserva las 00:10 UTC, la validación de origen y ruta, el rechazo de redirecciones y los errores sin secretos. Prueba con solicitudes simuladas.
- Las consultas SQL necesarias para actualizar la base de datos de producción deben entregarse directamente en el chat, en bloques de código SQL listos para copiar. No generes archivos para entregarlas.

## Implementación

### Renderizado y datos

- Sigue las convenciones de Astro: componentes `.astro`, rutas basadas en archivos y colecciones de contenido. Usa navegación nativa entre documentos y transiciones CSS con movimiento permitido. Inicializa cada módulo de interfaz al cargarlo y usa `pageSignal()` para limpiar al descartar el documento, respetando la caché de navegación. Se retiró `ClientRouter` porque persistía posiciones en `sessionStorage` sin una petición expresa.
- Prioriza el SSR de Astro cuando sea viable y aporte valor, por ejemplo para datos actualizados por petición, autenticación o contenido personalizado. Favorece resolver los datos y generar el HTML en Astro, manteniendo en el cliente la lógica que necesite interacción con el navegador.
- Para contenido que no depende de la petición, conserva la generación estática cuando sea suficiente. El proyecto actualmente usa `output: 'static'`: el renderizado durante el build no es SSR por petición. Si una funcionalidad requiere SSR, adapta las rutas y la configuración necesarias dentro de su alcance, mantén la compatibilidad con Netlify y documenta el cambio en `README.md` y `AGENTS.md`; esta preferencia no implica migrar todo el sitio a SSR.
- Centraliza los textos ajenos al Markdown en `src/lib/texts.ts`, dentro de `TEXTS_GENERAL`, agrupados por sección e importados mediante `@/lib/texts.ts`. Incluye interfaz, accesibilidad, metadatos, datos personales y mensajes; usa funciones para textos con parámetros. El contenido y frontmatter de los artículos permanecen en Markdown. No selecciones iconos ni comportamiento por etiquetas traducibles: los enlaces sociales usan `SocialLinkItem.id`.
- Configuración de marca e idioma en `src/lib/site.ts` (`SITE_DATA`, `SITE_LOCALE`); páginas y orden de navegación en `src/lib/navigation.ts` (`SITE_PAGES`, `MAIN_NAVIGATION`); enlaces sociales, externos, del header y de licencia en `src/lib/links.ts`; habilidades y experiencia en `src/lib/profile.ts`. Importar cada módulo directamente. Los enlaces usan `id`, `label`, `href`; los metadatos usan `title`, `description`. Tipos separados en `src/lib/types/site.ts`, `profile.ts` y `blog.ts`; estos últimos derivan de la colección. Las habilidades usan `id` y `name`. Los años completos se calculan a partir de `EXPERIENCE_START` en UTC. `PROFESSIONAL_EXPERIENCE` es una lista de solo lectura en orden de presentación, con `occupation` y `href` opcional si existe un sitio que enlazar. No hay selección de idioma ni rutas internacionalizadas.

### Coherencia de la UI

- Mantén una página pública estática en español en `/legal/`, un solo main y H1 «Información legal», revisión editorial real, titular y contacto, índice, H2 enfocables y regreso. Comparte `LEGAL_LINKS` y `LegalLinks.astro` en el índice y cada pie. Los destinos directos son `/legal/#terms`, `/legal/#privacy` y `/legal/#cookies` en ese orden. Conserva además la página completa, la canónica sin fragmento y JSON-LD `WebPage`. Mantén los H3 de `tests/site/site.test.mjs`. Si se incorporan idiomas, conserva fragmentos y paridad de secciones.
- Al modificar proveedores, scripts, cabeceras, correo, búsqueda, telemetría, registros, almacenamiento, recursos del blog o funciones, actualiza [la matriz legal](docs/legal.md), el inventario y los avisos previos pertinentes. Verifica red y almacenamiento en un perfil limpio. Distingue código, respuestas observadas y opciones del proveedor. No actives usos opcionales antes de contar con una base y, cuando proceda, consentimiento granular revocable. Comprueba los bloqueos en el borde antes de publicar. No infieras exención por llamar técnico a un uso.

- Conserva el año automático del pie de página y el nombre completo de la licencia enlazado a `LICENSE` mediante `LICENSE_LINK`. Mantén la concordancia con el manifiesto y el README.
- Mantén una UI coherente entre todas las secciones de la aplicación: inicio, página personal, catálogo, artículos y cualquier sección nueva. Respeta la paleta, tipografía, jerarquía de títulos, espaciados, anchos de contenido, bordes, iconografía y animaciones existentes.
- Reutiliza los layouts, componentes y estilos compartidos para elementos equivalentes, como navegación, tarjetas, botones, enlaces y etiquetas. Si necesitas una variante, intégrala en el patrón existente y evita crear estilos aislados que rompan la coherencia visual.
- Mantén consistentes los estados de interacción (hover, foco, activo, deshabilitado), los mensajes y el comportamiento en móvil y escritorio. Conserva la accesibilidad y la navegación por teclado al modificar la UI.
- En páginas que usen `BaseLayout.astro`, conserva `id="main-content"` y `tabindex="-1"` en `<main>` como destino del enlace para saltar al contenido.
- Conserva `details` y `summary` para que el menú móvil pueda abrirse sin JavaScript. Los listeners añaden el cierre con Escape y la gestión del foco durante la navegación.
- Al cambiar un componente compartido, considera su efecto en todas las secciones que lo usan y señala al propietario qué vistas debe comprobar visualmente.

- Usa Tailwind CSS 4 para los estilos y su configuración existente mediante `@tailwindcss/vite`, `@import`, `@theme` y `@plugin`. Para el contenido Markdown, conserva `@tailwindcss/typography` y las clases `prose` / `prose-invert`; evita duplicar utilidades disponibles o introducir configuraciones de otras versiones de Tailwind.
- La utilidad `font-sans` usa `--font-sans` en `src/styles/global.css`. La fuente Inter se sirve desde `public/fonts/`, junto con su licencia.
- La marca completa está en `src/assets/marcvspt.svg` y el icono independiente en `src/assets/marcvspt-icon.svg`. `BaseLayout.astro` importa este último con `?url&no-inline` como favicon, para generar una URL distinta cuando cambie su contenido. No vuelvas a enlazar la ruta fija `/favicon.svg` desde el layout; `public/favicon.svg` queda como copia de compatibilidad para esa ruta y debe conservar el mismo diseño del icono.
- `public/_headers` aplica caché prolongada a los recursos con hash y a la fuente versionada. Al cambiar la fuente, actualiza su nombre, la regla de caché, `@font-face` en `global.css` y la precarga en `BaseLayout.astro`.

### Redacción y publicación de artículos

- Redacta siempre los artículos en tercera persona o con construcciones impersonales con «se». Esta regla incluye títulos, descripciones, subtítulos, pasos y textos alternativos. Evita la primera persona y las instrucciones dirigidas al lector. Por ejemplo, usa «El servidor responde» o «Se hace clic en el botón» en lugar de «Vemos la respuesta» o «Haz clic en el botón». Conserva las citas literales, los comandos, el código y las salidas de consola.
- Sigue la [plantilla del README](README.md#crear-y-publicar-un-artículo). El layout ya muestra el título, la descripción y la portada. Abre el cuerpo con el problema o un dato relevante y usa `##` y `###` para organizarlo.
- En guías, especifica el entorno y cómo verificar el resultado. En análisis, enlaza las fuentes junto a las afirmaciones, indica periodos y límites de las cifras y distingue datos, interpretaciones y predicciones.
- Conserva el slug de artículos existentes. En Markdown, enlaza otros artículos mediante `/blog/<slug>/` y comprueba que el destino esté publicado. Describe cada imagen del cuerpo en su propio texto alternativo.
- Para borradores usa `draft: true`. El filtro común excluye también fechas futuras hasta el primer build desde las 00:00 UTC de `publishedAt`. La función programada de Netlify en `netlify/functions/publish-scheduled.mjs` solo solicita un build diario si se configura el secreto `BLOG_DAILY_BUILD_HOOK`. No registres ni publiques su valor. Usa `obsolete: true` para advertir que una guía se conserva como referencia histórica. Por defecto `draft` y `featured` son `false` y `tags` es `[]`.
- Reutiliza las categorías existentes cuando corresponda. Ordena las etiquetas por relevancia. El catálogo muestra hasta dos que no repitan la categoría, busca en todas y anuncia el recuento filtrado. El resumen de categorías y lectura media corresponde al catálogo completo.
- Valida `publishedAt` y `updatedAt` como fechas de calendario `YYYY-MM-DD` y conviértelas a medianoche UTC. Solo la generación de rutas de artículos solicita el resumen `[blog]` de publicados, programados y borradores. No incluyas títulos ni rutas privadas en ese resumen.
- Usa lenguajes de Shiki como `apache`, `nginx`, `ini` o `text` en los bloques de configuración. La etiqueta `conf` no está disponible.
- El frontmatter usa `title`, `description`, `publishedAt`, `readTimeMinutes`, `category` e `image`. `updatedAt` y `thumbnail` son opcionales. `image` se usa como portada y en Open Graph. Las tarjetas usan `thumbnail` cuando está disponible y recurren a `image` como respaldo. Las fechas se escriben como `YYYY-MM-DD` entre comillas y el esquema las convierte en `Date`. `readTimeMinutes` es un entero positivo: no guardar unidades ni textos y no volver a parsear una cadena de lectura. Formatear con `formatReadTime`; promedios y orden usan el número directamente. Mantener `publishedAt` para orden y RSS, y `updatedAt` para actualización visible. Conservar el filtro de `draft` y las URL existentes entre portada, catálogo, artículos, RSS, canónicas y sitemap.

### Imágenes y rutas históricas

- Guarda cada artículo en `src/data/blog/<slug>/index.md` junto a sus imágenes. Usa rutas relativas en Markdown y en `image` y `thumbnail`, validadas con `image()`. Para imágenes rasterizadas usa `Image` en tarjetas, `Picture` en portadas y `getImage` para sus JPEG sociales. Sirve los SVG con `<img>` y la URL importada. Usa `thumbnail` 16:9 solo si la composición cambia. Las imágenes sociales se generan como JPEG, también a partir de SVG. `image.dangerouslyProcessSVG` está habilitado para rasterizar recursos locales de confianza. Revisa los SVG antes de importarlos y conserva deshabilitados los orígenes remotos. Conserva `netlify({ imageCDN: false })` para generar las variantes durante el build con Sharp.
- Usa `src/assets/` para imágenes compartidas y `public/` para URL fijas. Conserva las URL históricas mediante la lista cerrada de `scripts/astro/legacy-blog-images.mjs` y las redirecciones de Netlify en `public/_redirects`. La copia al finalizar el build no consulta `draft`. Mantén los artículos nuevos fuera de la lista y revisa las rutas de origen antes de renombrar imágenes históricas. Los estilos globales viven en `src/styles/global.css`.
- Mantener `scripts/astro/image-service.mjs` como envoltorio local de Sharp. Solo se reutiliza el original si es un WebP simple de las mismas dimensiones, sin posición ni fondo solicitados y de menor peso. Conservar los formatos solicitados y las dimensiones de cada variante.
- En `BlogPostLayout.astro`, las portadas WebP usan `Picture` con variantes WebP. Las demás portadas rasterizadas añaden AVIF. Al cambiar formatos, comparar el peso por ancho en `dist/_astro/`.
- Para una portada SVG se admite `mobileImage` con otra composición SVG de los mismos datos hasta 639 px. Conserva el significado de `imageAlt` en ambas. Resuelve el formato en el layout, ya que durante la sincronización de la colección Astro aún puede manejar la imagen como una referencia de texto.

### Catálogo y lectura

- Reutiliza `getPublishedPosts` y `getPublishedPostCards` de `src/lib/blog/content.ts` para publicados y tarjetas; `getPostUrl`, `formatPostDate` y `formatReadTime` de `src/lib/blog/presentation.ts` para URL y presentación. `SITE_LOCALE` configura idioma del HTML, RSS, Open Graph, fechas y búsqueda. Las fechas editoriales se muestran en UTC. El navegador usa `src/lib/ui/blog-search.ts`, conservando el estado en la URL y los listeners al restaurar el documento. La URL guarda `q`, `category`, `sort`, `view` y `page`. Se muestran 18 resultados por lote con JS y todos sin JS. Los archivos por categoría requieren tres publicaciones y usan `/blog/category/<slug>/`. El selector y la lógica de orden usan las opciones de `src/lib/blog/sort.ts`.
- En las recomendaciones del blog se ponderan las etiquetas por su frecuencia entre artículos publicados. El enlace de categoría usa el archivo cuando hay suficientes publicaciones públicas y el filtro del catálogo en los demás casos. Conservar el índice desplegable por debajo de 2xl y el lateral a partir de 2xl.
- El índice se genera a partir de tres encabezados de nivel 2. Mantén el visor, los enlaces a secciones, el progreso, la copia de código y las acciones de compartir en `src/lib/ui/article.ts` con limpieza al navegar. Conserva las relaciones entre artículos solo para publicados. El destino de «Volver al índice» es el `summary` enfocable del desplegable.
- Los enlaces de X, Facebook y LinkedIn se generan en Astro con `getArticleShareLinks` de `src/lib/links.ts` y la canónica del artículo publicado. Mantenerlos visibles sin JavaScript. La copia y el menú nativo se habilitan en `src/lib/ui/article.ts`. Los inéditos omiten el panel completo.

### Blog, RSS y sitemap

- En el catálogo y las categorías, pasar las tarjetas a `BaseLayout` mediante `posts`. El `ItemList` debe coincidir con el orden inicial de las tarjetas. Cuando hay inéditos en esos listados, mantener `noindex` y omitir el JSON-LD. Para portadas decorativas compartidas con la tarjeta, usar un solo SVG 16:9 de 1200 × 675 en `image` y conservar los originales históricos referenciados por `scripts/astro/legacy-blog-images.mjs`.
- Conserva el orden de las integraciones en `astro.config.mjs`. `scripts/astro/blog-build.mjs` revisa el HTML generado y registra las fechas editoriales antes de que `@astrojs/sitemap` use `withArticleDate`. Usa `updatedAt` para `lastmod` y recurre a `publishedAt` cuando no haya actualización.
- Mantén los avisos de `scripts/astro/blog-build.mjs` alineados con el HTML de `BaseLayout.astro`. Comprueban títulos y descripciones únicos, un único `h1` y correspondencia del JSON-LD con la canónica, incluidas las migas de pan de los artículos.
- El sitemap usa `@astrojs/sitemap`; `src/pages/robots.txt.ts` y `src/layouts/BaseLayout.astro` apuntan a `/sitemap-index.xml`.
- El RSS se genera en `src/pages/rss.xml.ts` con `@astrojs/rss`, se publica en `/rss.xml` y se anuncia con `rel="alternate"` en `BaseLayout.astro`. Mantén su título, descripción, idioma, fechas y enlaces coherentes con los datos del sitio y los artículos publicados.
- Genera los metadatos Open Graph y los datos estructurados `BlogPosting` en `BaseLayout.astro` usando la canónica y la portada del artículo. Los artículos incluyen también `BreadcrumbList`. El inicio, perfil y listados usan `WebSite`, `ProfilePage` y `CollectionPage`. La página 404 usa `noindex` sin canónica. Las portadas decorativas pequeñas pueden recurrir a la miniatura para el JPEG social. Conserva el escape del JSON-LD al serializar texto del frontmatter. Usa el campo opcional `imageAlt` para describir portadas informativas en el artículo y en `og:image:alt`. Omítelo en portadas decorativas. Usa `label` para la navegación y `title` para el título descriptivo de cada página.

## Pruebas y validación

- El propietario ejecuta desde la raíz `pnpm run test`, después `pnpm run build` y `pnpm run test:site`. Usa `node:test` y `node:assert/strict` en archivos `*.test.mjs`. Actualiza `tests/unit/` al cambiar la precarga o los filtros de publicación, sin red, secretos ni dependencia de `dist/`. Revisa `tests/site/site.test.mjs` al cambiar el marcado, RSS, sitemap o imágenes históricas. Lee el build reciente y `public/_redirects` desde la raíz.
- Conserva los patrones entre comillas dobles para Windows y Linux. Cada archivo debe ejecutarse una sola vez. Si se incorporan pruebas locales de integración, añade `"tests/integration/**/*.test.mjs"` junto al patrón de unitarias en `test`. Reserva `tests/helpers/` para soporte común y `tests/fixtures/` para datos ficticios.
- `test` requiere `.env.test`, `test:site` requiere `.env.production` y `ci` requiere ambos además de `.env.ci`. Cada trabajo de `security` requiere `.env.security`. Prepara los archivos en GitHub Actions antes de invocar los scripts. Pueden estar vacíos y deben quedar fuera de Git.
- Al cambiar la función diaria, revisa `tests/unit/publish-scheduled.test.mjs`. Simula el entorno y `fetch` sin contactar con Netlify. Al modificar el rastreo, comprueba el origen del RSS y de los mapas, el índice, su anuncio en robots y los enlaces de inicio.
- El propietario puede ejecutar `pnpm run ci` y `pnpm run security` desde la raíz antes del push. Comparte la implementación con GitHub Actions en `scripts/ci/`. Conserva los trabajos paralelos `dependencies`, `code` y `secrets`, la comprobación de Docker para los analizadores y el análisis adicional de archivos locales sin commit en el comando completo.
- En `pnpm run ci` conserva `pnpm install --frozen-lockfile`, el origen ficticio de `SITE_URL` para comprobar la canónica y la misma secuencia de pruebas y build. Mantén `pnpm run check` comentado en CI hasta que `astro check` sea compatible con TypeScript 7. Ambos flujos toman pnpm de `packageManager`.
- El flujo independiente `.github/workflows/security.yml` ejecuta `pnpm audit --audit-level high`, Bearer CLI y TruffleHog. Mantener el análisis de secretos sin red y sin imprimir credenciales. Ambos flujos se ejecutan en pushes y pull requests sin desplegar.
- Para cambios de UI, imágenes, SEO o funciones, aplica la [matriz de comprobaciones](CONTRIBUTING.md#qué-comprobar-según-el-cambio) e indica las vistas que debe revisar el propietario.

<a id="mantenimiento-de-las-instrucciones-y-documentación"></a>

## Documentación y entrega

- Actualiza el `README.md` cuando cambien la configuración, el flujo de trabajo o las instrucciones para publicar contenido.
- Debes actualizar este `AGENTS.md` en la misma tarea cuando haya cambios importantes en arquitectura, tecnologías, dependencias relevantes, estructura, alias, despliegue, comandos, flujo de trabajo, RSS, sitemap o reglas del proyecto. Revisa las instrucciones existentes, corrige las que queden obsoletas y documenta las nuevas convenciones para que los siguientes agentes trabajen con información vigente.
- Mantén `AGENTS.md` y `README.md` coherentes con el código y la configuración reales; no documentes funcionalidades o validaciones que no existan o no se hayan realizado.
- Al entregar cambios, distingue las comprobaciones realizadas de las pendientes. No afirmes que el build o las pruebas pasaron si no se ejecutaron; indica los comandos que debe ejecutar el propietario.

### Contribuciones y mensajes de commit

- Seguir [CONTRIBUTING.md](CONTRIBUTING.md) para preparar contribuciones y redactar mensajes de commit; esa guía define el formato, los prefijos y la separación de cambios independientes.
- Al entregar cambios, incluir siempre una recomendación de mensaje de commit para los cambios de la tarea. Si se solicita cubrir todos los cambios pendientes, revisar `git status`, los diffs preparados y sin preparar y los archivos nuevos no ignorados antes de redactarla.
- Recomendar un mensaje no autoriza realizar el commit ni publicar cambios.
