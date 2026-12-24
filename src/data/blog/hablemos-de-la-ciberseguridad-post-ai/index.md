---
title: 'Ciberseguridad defensiva POST-AI'
description: 'Un modelo tarda veinte minutos en señalar un posible fallo en Firefox. ¿Qué evidencia hace falta para confirmar el riesgo y dar por cerrado un incidente?'
publishedAt: '2026-12-28'
draft: false
readTimeMinutes: 4
category: 'Ciberseguridad'
tags: [Ciberseguridad, IA, V8, Firefox, ARTEX]
image: './v8.svg'
mobileImage: './mobile.svg'
thumbnail: './thumbnail.svg'
imageAlt: 'En seis meses de revisión de V8, BigSleep encontró 45 vulnerabilidades y Fuzzilli encontró 37. Parte de los hallazgos coincide.'
---

Veinte minutos después de empezar a revisar el motor de JavaScript de Firefox, Claude Opus 4.6 reportó un posible error en el manejo de memoria. En ese punto entró en escena un investigador. Preparó una máquina virtual independiente y comprobó que el fallo se reproducía en una versión reciente del navegador. [El relato de Anthropic sobre el trabajo con Mozilla](https://www.anthropic.com/news/mozilla-firefox-security) permite distinguir dos momentos que suelen confundirse al hablar de IA. El primero es cuando aparece una respuesta convincente. El segundo, cuando alguien consigue demostrarla.

En el [recuento de CVE y brechas en el mundo y en México](/blog/casi-un-ano-de-cve-en-30-dias-que-esta-pasando/) quedó pendiente una pregunta. Si cada vez cuesta menos revisar grandes cantidades de código, ¿qué cambia para quienes tienen que decidir si un hallazgo merece interrumpir un servicio?

Aquí, **POST-AI** se refiere al trabajo cotidiano de seguridad una vez que los modelos de IA ya participan en él. El cambio se aprecia al seguir un hallazgo desde la primera alerta hasta la decisión de cerrar el incidente.

## Dos herramientas frente al mismo código

El motor V8 de Chrome ofrece una comparación poco habitual. Durante seis meses, [Google Project Zero estudió los resultados de dos herramientas](https://projectzero.google/2026/10/fuzzing-v-AI.html) que buscaban errores en el mismo proyecto.

**Fuzzilli** genera programas de JavaScript y observa cómo responde el motor al ejecutarlos. **BigSleep** utiliza modelos de lenguaje para examinar el código y razonar sobre posibles fallos. Una herramienta puede provocar un cierre inesperado sin entender la intención de una función. La otra puede señalar que dos partes del código parten de supuestos incompatibles. En ambos casos hace falta determinar qué ocurre al ejecutar el programa.

El resultado más interesante se pierde si solo se comparan las barras de la portada. BigSleep encontró 45 vulnerabilidades y Fuzzilli, 37. Según el equipo, la coincidencia observada fue de apenas **25 %**. Sumar ambas cifras contaría algunos errores dos veces.

Hay otro detalle. Una vez que una herramienta detecta un fallo y se corrige, la otra pierde la oportunidad de encontrarlo en la siguiente revisión. Para estudiar ese efecto, el equipo realizó experimentos de redescubrimiento con fallos anteriores. La coincidencia estimada subió a cerca del **60 %**. Son dos preguntas distintas. Una mide qué encontró cada herramienta durante el trabajo diario y la otra, qué habría podido encontrar en condiciones controladas.

<!-- Imagen opcional. Diagrama de dos recorridos de revisión de V8 que terminan en la validación de un mismo fallo. Evitar representar los porcentajes como cantidades absolutas. -->

## El costo de una alerta convincente

En un portal municipal, por ejemplo, una revisión automática podría señalar que una función devuelve expedientes sin comprobar los permisos del solicitante. El reporte incluye el archivo, la línea y una explicación coherente. Al revisar el recorrido completo de la solicitud, aparece una comprobación de permisos previa.

Cerrar la alerta en ese punto también sería precipitado. La misma función podría atender las descargas del portal y las exportaciones de un sistema interno. La cuestión es si ambos recorridos pasan por la misma comprobación.

| Evidencia disponible | Qué queda por aclarar |
| --- | --- |
| La función devuelve expedientes. | Qué rutas la utilizan y dónde se comprueba la autorización. |
| Existe una corrección en el repositorio. | Qué versión ejecuta cada servicio que usa la función. |
| El servicio principal ya está actualizado. | Si las exportaciones siguen dependiendo de una versión anterior. |

El ejemplo es hipotético. Ilustra una diferencia que afecta tanto a una dependencia pública como a una empresa. El modelo puede revisar el código que recibe. La configuración del entorno, los contratos con terceros y la versión que sigue en producción pueden estar documentados en tres lugares distintos.

## Cuando la actividad parece legítima

En octubre de 2026, [Microsoft documentó una campaña de Storm-0940 que utilizó ARTEX](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/), una herramienta que coordina agentes de IA. En el incidente relacionado con ConnectWise, los atacantes aprovecharon aplicaciones a las que los clientes ya habían concedido permisos en Microsoft 365.

Desde el punto de vista de una organización afectada, el registro podía mostrar el nombre de una aplicación conocida. Para interpretar esa actividad hacía falta reconstruir qué permisos tenía, qué operaciones realizaba habitualmente y qué había cambiado durante el incidente.

Una cuenta de soporte, por ejemplo, podría consultar unos cuantos expedientes al atender una solicitud. Si de pronto consulta miles, el nombre de la aplicación aporta menos información que el volumen, el horario y la ausencia de una solicitud que justifique la actividad.

## ¿Cuándo se puede dar por cerrado el incidente?

En Firefox, la primera respuesta tardó veinte minutos. En el portal municipal, la evidencia decisiva estaría en una ruta de exportación. En una investigación sobre un proveedor, podría estar en el historial de permisos de una aplicación.

Por eso, una medida útil del trabajo que ahorra la IA es el tiempo que transcurre hasta que se puede tomar una decisión con evidencia. En ocasiones será corregir una función. En otras, retirar un permiso que lleva años vigente. Contar alertas generadas deja fuera ambas decisiones.

## Referencias

- [Anthropic · Investigación de seguridad en Firefox con Mozilla](https://www.anthropic.com/news/mozilla-firefox-security)
- [Google Project Zero · Comparación de Fuzzilli y BigSleep en motores de JavaScript](https://projectzero.google/2026/10/fuzzing-v-AI.html)
- [Microsoft Threat Intelligence · Storm-0940, ARTEX y la cadena de suministro](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/)
