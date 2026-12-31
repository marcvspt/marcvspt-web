# Guía de contribución

Gracias por contribuir a Marcvspt Web, el sitio personal y blog técnico de Marcvs Pt. Esta guía describe cómo preparar tus cambios y escribir mensajes de commit consistentes.

## Preparar una contribución

1. Consulta [README.md](README.md) para configurar el proyecto, [package.json](package.json) para los requisitos de Node.js y scripts disponibles y [AGENTS.md](AGENTS.md) para conocer sus convenciones técnicas.
2. Si colaboras desde un fork, crea una rama para tu cambio y mantén cada contribución enfocada en un objetivo.
3. Implementa el cambio siguiendo la estructura, los componentes y los estilos existentes.

## Entorno y dependencias

Sigue la [instalación y el primer arranque](README.md#desarrollo-local). Usa las versiones indicadas en `engines.node` y `packageManager`. Usa pnpm y conserva `pnpm-lock.yaml` y `pnpm-workspace.yaml` coherentes con las dependencias. No edites salidas generadas en `dist/`, `.astro/`, `.netlify/` ni dependencias en `node_modules/`. No incluyas archivos `.env`, credenciales ni datos personales en commits, capturas o registros.

Cuando trabajes con un agente, el propietario ejecuta las instalaciones y los comandos del proyecto. El agente prepara los cambios e indica los comandos necesarios, según [AGENTS.md](AGENTS.md).

## Convenciones del proyecto

- Mantén el año automático y el enlace a la licencia en el pie de página. Comprueba que el nombre coincida con [LICENSE](LICENSE) y con la [licencia del proyecto](README.md#licencia).
- Mantén la generación estática de Astro y la compatibilidad con el adaptador Netlify configurado. El contenido se publica al generar y desplegar de nuevo el sitio.
- Reutiliza `src/lib/blog/content.ts` para seleccionar publicados y ordenar fechas; `src/lib/blog/presentation.ts` para construir URL y formatear fechas y lectura. Los tipos derivan de la colección en `src/lib/types/blog.ts`. El dominio se define en `site` de `astro.config.mjs`; evita duplicarlo en los datos del sitio.
- Centraliza textos ajenos al Markdown en `TEXTS_GENERAL` de `src/lib/texts.ts`. Configuración e idioma en `src/lib/site.ts`, navegación en `src/lib/navigation.ts`, enlaces en `src/lib/links.ts` y perfil en `src/lib/profile.ts`. Los enlaces usan `id`, `label`, `href`, y los metadatos `title`, `description`. Usa alias con extensión real explícita, layouts y componentes compartidos, Tailwind CSS 4 y Typography para los artículos.
- Inicializa las interacciones en cada documento y usa `pageSignal()` para conservar los listeners al volver desde la caché y limpiarlos al descartar la página.

Inicia cada script personalizado de `package.json` con `node --env-file=<ruta>` y prepara los [archivos de entorno](README.md#variables-de-entorno) en local y en los trabajos de GitHub Actions que los usen. Mantén la invocación pública `pnpm run <script>` con sus argumentos funcionales y conserva los comandos de Astro.

### Contribuir al blog

Consulta la [plantilla del README](README.md#crear-y-publicar-un-artículo) y el [esquema de la colección](src/content.config.ts).

1. Crea `src/data/blog/<slug>/index.md` junto a sus imágenes. Usa minúsculas y guiones para las carpetas nuevas. Conserva los nombres existentes para mantener las URL.
2. Completa `title`, `description`, `publishedAt`, `readTimeMinutes`, `category` e `image`. Usa fechas entre comillas (`YYYY-MM-DD`) y minutos enteros positivos. Al revisar un artículo, conserva `publishedAt` y usa `updatedAt` para indicar la actualización.
3. Redacta en tercera persona o con construcciones impersonales con «se», también en títulos, descripciones, subtítulos, pasos y textos alternativos. Por ejemplo, «Se comprueba la conexión» o «El servidor responde». Conserva las citas literales, los comandos, el código y las salidas de consola.
4. Empieza las secciones con `##`. El layout ya presenta el título y la descripción. En guías, explica cómo verificar el resultado. En análisis, enlaza las fuentes junto a las cifras y distingue los datos de las interpretaciones.
5. Usa rutas relativas como `./portada.webp` para imágenes locales. Incluye `imageAlt` si la portada aporta información y omítelo si es decorativa. Reserva `thumbnail` para otra composición. No amplíes la lista histórica de imágenes para artículos nuevos.
6. Mantén `draft: true` durante la preparación. Usa la [vista editorial](README.md#vista-local-de-borradores-y-artículos-programados) y revisa la [fecha de publicación y el resumen del build](README.md#borradores-y-publicación) antes de abrir el pull request.

## Qué comprobar según el cambio

Para código, configuración o contenido publicado, sigue la [verificación del README](README.md#verificación) desde la raíz. Revisa la interfaz y el contenido publicado con `pnpm run preview` en móvil y escritorio. Para cambios exclusivamente documentales basta con revisar el texto, los enlaces y los ejemplos.

| Cambio | Comprobación | Evidencia esperada |
| --- | --- | --- |
| Contenido | Revisar frontmatter, Markdown, enlaces, fechas UTC, portada y destacados | El resumen `[blog]` coincide con el estado previsto. Los inéditos solo aparecen en la vista editorial |
| Imágenes | Comparar variantes por ancho, miniatura, portada móvil, textos alternativos, JPEG social y destinos históricos | Recortes legibles, tamaños y rutas correctos. Los destinos de `_redirects` existen en `dist/` |
| Buscador y catálogo | Combinar categoría, etiquetas ocultas tras `+N`, orden, lista y cuadrícula. Volver desde un artículo | Recuento filtrado correcto y estado recuperado desde la URL |
| Navegación e interfaz | Recorrer inicio, perfil, catálogo y artículo con teclado. Probar menú móvil sin JavaScript y Escape con JavaScript | Capturas de las vistas afectadas, foco visible y cierre con retorno del foco al navegar y volver con el historial |
| SEO y rastreo | Comparar canónicas, Open Graph, JSON-LD, RSS, robots e índice del sitemap con sus XML | Las rutas públicas coinciden, los inéditos quedan fuera y la 404 conserva `noindex` |
| Funciones de Netlify | Revisar el horario UTC y los [casos simulados](tests/unit/publish-scheduled.test.mjs) de configuración, red y HTTP | Sin secreto no hay solicitud. El POST rechaza redirecciones y los errores ocultan la URL. Indicar qué queda por validar en Netlify |
| Scripts, CI y pruebas | Revisar patrones `*.test.mjs` y el orden de ejecución. Separar `pnpm run check` por la compatibilidad con TypeScript 7 | Cada archivo pertenece a una sola suite. Las unitarias funcionan sin `dist/` y las del sitio usan el build reciente |

## Revisión legal y privacidad

- [ ] Actualizar la [matriz de flujos](docs/legal.md) y la fecha editorial si cambia el aviso. Revisar permisos de imágenes, incrustaciones, scripts, registros, destinatarios, plazos y eliminación.
- [ ] Ejecutar la secuencia del README. Revisar inicio, perfil, catálogo, categoría, artículo, 404 y página legal en el tema oscuro a 320 px y escritorio, con teclado, sin JS y con movimiento reducido. Comprobar foco bajo la cabecera, regreso al índice, correo legible, enlaces del pie y que no haya desplazamiento horizontal.
- [ ] Volver desde un artículo con Atrás y Adelante. Probar menú, filtros, visor, índice y copia con datos ficticios, sin enviar mensajes ni compartir. Revisar canónica, RSS, robots, sitemap y destinos históricos.
- [ ] Comparar red, cookies, historial y almacenamiento con perfil limpio, tras recarga y con almacenamiento bloqueado. Separar el resultado local de las cabeceras y cambios de proveedores en el borde. Evitar valores personales en evidencias.
- [ ] Si aparece una finalidad opcional, comprobar bloqueo previo, rechazo, configuración granular, cierre, fallo de almacenamiento y retirada tras recarga. Mantener accesible el cambio de elección y borrar solo datos revocados bajo control del sitio.

## Documentación

Actualiza [README.md](README.md) si cambian la configuración, los comandos o las instrucciones del blog. Ajusta [.env.example](.env.example) cuando cambien las variables y revisa los ejemplos y las anclas afectadas. El sitio está en español. Al modificar textos, revisa también los mensajes accesibles y los metadatos de `TEXTS_GENERAL`. Si se incorporan idiomas, actualiza las traducciones correspondientes.

Mantén [AGENTS.md](AGENTS.md) al día con la arquitectura, las convenciones y el flujo de trabajo. Conserva el contexto histórico de la [revisión editorial](docs/revision-blog.md) al actualizar sus referencias técnicas.

## Mensajes de commit

Usa un prefijo con inicial mayúscula, seguido de dos puntos, un espacio y una descripción breve en español sin punto final.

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

- Escribe descripciones concretas, como «corrige la fecha del artículo en el RSS», en lugar de «varios cambios».
- Usa verbos como «agrega», «corrige», «actualiza» o «elimina» y evita el punto final en el título.
- Usa `Style:` para formato del código y `UI:` para cambios visuales. Si corriges un defecto visual, usa `Fix:`.
- Separa cambios independientes en commits distintos. Si un cambio necesita varios archivos, pueden formar parte del mismo commit.
- Para explicar una decisión o un cambio incompatible, añade detalles en el cuerpo del commit después de una línea en blanco.

Estos prefijos son la convención del proyecto. Mantén `Fix:` y `Feature:` en lugar de alternarlos con `fix:` y `feat:`.

## Entrega

- Revisa el diff, incluidos los cambios preparados y los archivos nuevos. Separa cambios independientes.
- Indica qué comprobaste, los resultados y los pendientes, incluidas las verificaciones que requieran Netlify.
- Abre un pull request que explique qué cambia, por qué y cómo lo verificaste. Incluye capturas si modificas la interfaz y enlaza el issue relacionado cuando exista.
