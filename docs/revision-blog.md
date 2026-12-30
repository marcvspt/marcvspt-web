# Revisión del blog · 25 de diciembre de 2026

## Búsqueda y vigencia

El 25 de diciembre de 2026 el catálogo público tenía 11 artículos. Había dos programados y un borrador. Los estados y recuentos de esta revisión corresponden a ese corte. Estas consultas son propuestas editoriales. Sin datos de Search Console quedan pendientes las posiciones, las impresiones, los clics y la cobertura. Para medir cambios se pueden comparar periodos de 28 días por URL canónica y consulta, separando móvil y escritorio.

| Artículo | Consulta propuesta | Intención y criterio de revisión |
| --- | --- | --- |
| CVE en 30 días | CVE publicados en 30 días en 2026 | Comparar periodos. Conservar las fechas de corte y la fuente de cada serie. |
| Astro y Dokploy | desplegar Astro en Dokploy SSR o SSG | Elegir modo de despliegue. Enlace añadido a HTTPS y proxy inverso. |
| VMEM | análisis forense VMEM Volatility 2 | Consultar un procedimiento histórico. Identificar la versión en el resumen. |
| Certificados | certificado autofirmado Apache y Nginx | Localizar la sección por servidor. Enlace añadido al despliegue de Astro. |
| Sandworm | Sandworm Hack The Box en español | Localizar la crónica del laboratorio por su nombre. |
| PC | máquina PC Hack The Box en español | Distinguir la máquina del término genérico PC. |
| Middleware | middleware SQLi en español | Identificar el proyecto y el alcance de la documentación. |
| Tor Browser Launcher | Tor Browser Launcher error 404 Linux | Reconocer la incidencia de 2023. Revisar el empaquetado antes de recomendar el procedimiento para una distribución actual. |
| LibreWolf | LibreWolf Parrot OS Debian | Mantener la advertencia histórica sobre la detección de distribución. |
| Lectura de XLSX | xlrd XLSX Python 2 | Identificar el mensaje de error en instalaciones antiguas. |
| Qtile | instalación Qtile pip3 Debian | Distinguir la instalación global histórica del ejemplo visual de personalización. |
| Ciberseguridad defensiva POST-AI | IA y defensa de navegadores | Programado para el 28 de diciembre. Diferenciar los casos observados de las previsiones. |
| Ciberataques POST-AI | suplantación de marcas de IA | Borrador. Mantener el periodo y la atribución de la cifra en ambas portadas. |
| Futuro de la ciberseguridad | futuro de las actualizaciones de seguridad | Programado para el 31 de diciembre. Separar los pronósticos de los resultados medidos. |

Se marcó como histórica la guía de Python 2 por el [fin del soporte de Python 2](https://www.python.org/doc/sunset-python-2/), la de VMEM por el [archivo del repositorio de Volatility 2](https://github.com/volatilityfoundation/volatility) y la de Qtile porque usa pip global con sudo en un entorno que [Debian gestiona externamente desde Bookworm](https://www.debian.org/releases/bookworm/amd64/release-notes/ch-information.en.html). La antigüedad por sí sola no determina la vigencia de una crónica o un análisis.

### Etiquetas

Linux agrupa ocho publicaciones, Web, Debian y Python agrupan tres cada una. Linux mezcla laboratorios, errores y configuración. Web y Debian comparten dos artículos, y Python combina dos laboratorios con una guía histórica. Se mantienen las búsquedas del catálogo. Antes de crear archivos indexables conviene confirmar una intención diferenciada y aportar introducción y selección propias. Los enlaces relacionados dan más peso a las coincidencias de etiquetas menos frecuentes.

### Comprobaciones en producción

- La [prueba de Google para VMEM](https://search.google.com/test/rich-results/result?id=1GF96-N00IBlJ5dpNQTtnQ) detectó dos elementos válidos, artículo y rutas de exploración. La prueba corresponde a la página pública anterior a estos cambios. No acredita indexación.
- La página de VMEM y su JPEG de 20 019 bytes respondieron 200 al simular los identificadores de WhatsApp, LinkedInBot y Twitterbot. Falta comprobar caché y recortes en las aplicaciones.
- Las ocho rutas de imágenes de `public/_redirects` respondieron 301 hacia los destinos previstos. Los ocho destinos respondieron 200 con WebP. Una ruta inexistente devolvió 404 y `noindex`.
- En la guía de certificados a 2560 × 1080, la columna pública midió unos 818 px y quedó centrada sin desbordamiento horizontal. Tras recompilar, revisar el índice lateral a 1536 y 2560 px, el desplegable a 390 px y el visor con teclado. Revisar en la [vista editorial](../README.md#vista-local-de-borradores-y-artículos-programados) la portada del borrador a ambos lados de 640 px.

### Dependencias

De las nueve dependencias directas consultadas en GitHub, Astro 7.4.2 presentó dos avisos. El de [etiquetas dinámicas](https://github.com/advisories/GHSA-mh32-jxcr-mh9f) se corrigió en 7.4.5. En las tarjetas el encabezado procede de opciones internas h2 y h3. El del [endpoint de imágenes de Node](https://github.com/advisories/GHSA-r3h5-4585-7x3w) tiene corrección en Astro 7.4.7 y el sitio emplea el adaptador de Netlify.

El [manifiesto](../package.json) ya declara una versión de Astro posterior a ambas correcciones. Para revisar el estado actual, sigue la [verificación local y de CI](../README.md#verificación). La revisión histórica no acredita una auditoría completa de las dependencias transitivas.
