# Guía de contribución

Gracias por contribuir a Marcvspt Web, el sitio personal y blog técnico de Marcvs Pt. Esta guía describe cómo preparar tus cambios y escribir mensajes de commit consistentes.

## Preparar una contribución

1. Consulta [README.md](README.md) para configurar el proyecto, [package.json](package.json) para los requisitos de Node.js y scripts disponibles y [AGENTS.md](AGENTS.md) para conocer sus convenciones técnicas.
2. Si colaboras desde un fork, crea una rama para tu cambio y mantén cada contribución enfocada en un objetivo.
3. Implementa el cambio siguiendo la estructura, los componentes y los estilos existentes.
4. Para cambios de código, configuración o contenido publicado, sigue la [validación del README](README.md#validación-de-cambios). Si modificas la interfaz o el contenido, revisa también el resultado con `pnpm run preview` en móvil y escritorio, incluyendo navegación por teclado. Los cambios únicamente de documentación no requieren una compilación.
5. Abre un pull request que explique qué cambia, por qué y cómo lo verificaste. Incluye capturas si modificas la interfaz y enlaza el issue relacionado cuando exista.

Usa pnpm y conserva `pnpm-lock.yaml` y `pnpm-workspace.yaml` coherentes con las dependencias. No edites salidas generadas en `dist/`, `.astro/`, `.netlify/` ni dependencias en `node_modules/`. No incluyas archivos `.env`, credenciales ni datos personales en commits, capturas o registros.

Cuando trabajes con un agente, el propietario ejecuta las instalaciones y los comandos del proyecto. El agente prepara los cambios e indica los comandos necesarios, según [AGENTS.md](AGENTS.md). Indica siempre qué comprobaste y qué quedó pendiente. El script `check` ejecuta los diagnósticos de Astro y TypeScript.

## Contribuir al blog

Consulta la [plantilla del README](README.md#crear-y-publicar-un-artículo) y el [esquema de la colección](src/content.config.ts).

1. Crea `src/data/blog/<slug>/index.md` junto a sus imágenes. Usa minúsculas y guiones para las carpetas nuevas. Conserva los nombres existentes para mantener las URL.
2. Completa `title`, `description`, `publishedAt`, `readTimeMinutes`, `category` e `image`. Usa fechas entre comillas (`YYYY-MM-DD`) y minutos enteros positivos. Al revisar un artículo, conserva `publishedAt` y usa `updatedAt` para indicar la actualización.
3. Redacta en tercera persona o con construcciones impersonales con «se», también en títulos, descripciones, subtítulos, pasos y textos alternativos. Por ejemplo, «Se comprueba la conexión» o «El servidor responde». Conserva las citas literales, los comandos, el código y las salidas de consola.
4. Empieza las secciones con `##`. El layout ya presenta el título y la descripción. En guías, explica cómo verificar el resultado. En análisis, enlaza las fuentes junto a las cifras y distingue los datos de las interpretaciones.
5. Usa rutas relativas como `./portada.webp` para imágenes locales. Incluye `imageAlt` si la portada aporta información y omítelo si es decorativa. Reserva `thumbnail` para otra composición. No amplíes la lista histórica de imágenes para artículos nuevos.
6. Mantén `draft: true` mientras el texto esté en preparación. Para revisarlo usa `pnpm run dev` con `NODE_ENV=development` y `DEV_BLOG_PREVIEW=true`. Al omitir `draft` o usar `false`, el artículo entra en el primer build a partir de las 00:00 UTC de `publishedAt`. Revisa el resumen `[blog]` del build antes de abrir el pull request.

## Convenciones del proyecto

- Mantén la generación estática de Astro y la compatibilidad con el adaptador Netlify configurado. El contenido se publica al generar y desplegar de nuevo el sitio.
- Reutiliza `src/lib/blog/content.ts` para seleccionar publicados y ordenar fechas; `src/lib/blog/presentation.ts` para construir URL y formatear fechas y lectura. Los tipos derivan de la colección en `src/lib/types/blog.ts`. El dominio se define en `site` de `astro.config.mjs`; evita duplicarlo en los datos del sitio.
- Centraliza textos ajenos al Markdown en `TEXTS_GENERAL` de `src/lib/texts.ts`. Configuración e idioma en `src/lib/site.ts`, navegación en `src/lib/navigation.ts`, enlaces en `src/lib/links.ts` y perfil en `src/lib/profile.ts`. Los enlaces usan `id`, `label`, `href`, y los metadatos `title`, `description`. Usa alias con extensión real explícita, layouts y componentes compartidos, Tailwind CSS 4 y Typography para los artículos.
- Conserva las interacciones durante la navegación con `ClientRouter`: inicializa los listeners de página en `astro:page-load` y límpialos antes del reemplazo.

## Qué comprobar según el cambio

- **Scripts y pruebas.** Usa la versión de pnpm de `packageManager`. Desde la raíz, ejecuta `pnpm run test` para `tests/unit/`, `pnpm run build` y luego `pnpm run test:site` para `tests/site/`. Añade cada caso en una sola carpeta con el sufijo `.test.mjs`. Reserva `pnpm run check` para diagnóstico local mientras siga pendiente la compatibilidad con TypeScript 7.
- **Artículos:** revisa frontmatter, portada, Markdown, enlaces, fechas y aparición en portada y catálogo. Comprueba la exclusión de borradores y el comportamiento de destacados.
- **Buscador y catálogo.** Combina búsqueda, categorías, orden y vista de lista o cuadrícula. Comprueba que el contador refleje los resultados filtrados, que se encuentren las etiquetas ocultas tras el indicador `+N` y que al volver desde un artículo se recuperen los filtros.
- **Interfaz:** revisa inicio, página personal, catálogo y artículo en móvil y escritorio. Comprueba menú móvil, cierre con Escape y navegación por teclado.
- **RSS y SEO:** tras el build, revisa `/rss.xml`, `/robots.txt`, `/sitemap-index.xml`, sus XML referenciados, canónicas, Open Graph y JSON-LD de los artículos. Los borradores deben permanecer excluidos.

Actualiza [README.md](README.md) si cambian la configuración o las instrucciones del blog, y [AGENTS.md](AGENTS.md) si cambian las convenciones, la arquitectura o el flujo de trabajo.

## Mensajes de commit

Usa un prefijo con inicial mayúscula, seguido de dos puntos, un espacio y una descripción breve en español:

```text
Prefijo: descripción del cambio
```

Conservamos `Fix:` para corregir errores y `Feature:` para añadir funcionalidad. Usa los siguientes prefijos según el propósito principal del cambio:

| Prefijo | Cuándo usarlo | Ejemplo |
| --- | --- | --- |
| `Fix:` | Corregir un error de comportamiento o presentación. | `Fix: corrige la búsqueda por categoría` |
| `Feature:` | Añadir una funcionalidad. | `Feature: agrega un filtro al catálogo del blog` |
| `Refactor:` | Reorganizar código sin cambiar su comportamiento. | `Refactor: centraliza las URL de artículos` |
| `Style:` | Ajustar el formato del código, como espacios o indentación. | `Style: unifica la indentación de componentes` |
| `UI:` | Modificar el diseño o la presentación visual. | `UI: ajusta el espaciado del encabezado` |
| `Docs:` | Añadir o actualizar documentación. | `Docs: agrega la guía de contribución` |
| `Test:` | Añadir o modificar pruebas. | `Test: cubre la exclusión de borradores` |
| `Perf:` | Mejorar el rendimiento. | `Perf: reduce el tamaño de las imágenes` |
| `Build:` | Modificar dependencias o configuración de compilación. | `Build: actualiza las dependencias de Astro` |
| `CI:` | Modificar automatizaciones de integración o despliegue. | `CI: agrega la validación de producción` |
| `Chore:` | Realizar mantenimiento que no encaje en los anteriores. | `Chore: actualiza los archivos ignorados` |
| `Revert:` | Deshacer un cambio anterior. | `Revert: revierte el cambio del menú` |

Puedes indicar el área entre paréntesis cuando ayude a identificar el cambio:

```text
Feature(blog): agrega un filtro de artículos
Fix(search): corrige el estado sin resultados
Docs(readme): actualiza los requisitos de Node
```

- Escribe descripciones concretas, como «corrige la validación del correo», en lugar de «varios cambios».
- Usa verbos como «agrega», «corrige», «actualiza» o «elimina» y evita el punto final en el título.
- Usa `Style:` para formato del código y `UI:` para cambios visuales. Si corriges un defecto visual, usa `Fix:`.
- Separa cambios independientes en commits distintos. Si un cambio necesita varios archivos, pueden formar parte del mismo commit.
- Para explicar una decisión o un cambio incompatible, añade detalles en el cuerpo del commit después de una línea en blanco.

Estos prefijos son la convención del proyecto. Mantén `Fix:` y `Feature:` en lugar de alternarlos con `fix:` y `feat:`.
