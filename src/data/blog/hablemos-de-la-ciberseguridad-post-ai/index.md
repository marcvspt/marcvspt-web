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

Veinte minutos después de empezar a revisar el motor de JavaScript de Firefox, Claude Opus 4.6 reportó un posible error en el manejo de memoria. ¿Cuánto tardó en confirmarse el fallo? Los veinte minutos que cita [Anthropic en su relato del trabajo con Mozilla](https://www.anthropic.com/news/mozilla-firefox-security) corresponden al primer aviso. Después, un investigador preparó una máquina virtual independiente y comprobó que el error se reproducía en una versión reciente del navegador.

Esa segunda parte del trabajo cobra importancia a medida que se acumulan los reportes. El [recuento de CVE y brechas en el mundo y en México](/blog/casi-un-ano-de-cve-en-30-dias-que-esta-pasando/) dejó abierta una pregunta que el caso de Firefox ayuda a precisar. Si un modelo puede señalar un posible fallo en minutos, ¿cuánto falta todavía para saber si vale la pena interrumpir un servicio para corregirlo?

En la defensa **POST-AI**, donde los modelos ya participan en la revisión cotidiana del código, la primera dificultad surge incluso antes de intentar reproducir el error. Puede que otra herramienta ya lo haya encontrado.

## Dos herramientas frente al mismo código

El motor V8 de Chrome ofrece una comparación poco habitual. Durante seis meses, [Google Project Zero estudió los resultados de dos herramientas](https://projectzero.google/2026/10/fuzzing-v-AI.html) que buscaban errores en el mismo proyecto.

**Fuzzilli** genera programas de JavaScript y observa cómo responde el motor al ejecutarlos. **BigSleep** utiliza modelos de lenguaje para examinar el código y razonar sobre posibles fallos. Una herramienta puede provocar un cierre inesperado sin entender la intención de una función. La otra puede señalar que dos partes del código parten de supuestos incompatibles. En ambos casos hace falta determinar qué ocurre al ejecutar el programa.

BigSleep encontró 45 vulnerabilidades y Fuzzilli, 37. Según el equipo, la coincidencia observada fue de apenas **25 %**. Sumar ambas cifras contaría algunos errores dos veces.

La coincidencia también depende de cuándo se revisa el código. Una vez que una herramienta detecta un fallo y se corrige, la otra pierde la oportunidad de encontrarlo en la siguiente revisión. Para estudiar ese efecto, el equipo realizó experimentos de redescubrimiento con fallos anteriores. La coincidencia estimada subió a cerca del **60 %**.

<!-- Imagen opcional. Diagrama de dos recorridos de revisión de V8 que terminan en la validación de un mismo fallo. Evitar representar los porcentajes como cantidades absolutas. -->

Para el equipo que recibe los reportes, la consecuencia es concreta. Dos avisos pueden describir el mismo error desde ángulos distintos. Y aun después de reunirlos y reproducir el fallo, como se hizo en Firefox, queda por averiguar a quién afecta en la práctica.

## ¿Qué solicitudes llegan a la función?

En el caso hipotético de un portal municipal, una revisión automática podría señalar que una función devuelve expedientes sin comprobar los permisos del solicitante. El reporte incluye el archivo, la línea y una explicación coherente. Al revisar el recorrido completo de la solicitud, aparece una comprobación de permisos previa.

Cerrar la alerta en ese punto también sería precipitado. La misma función podría atender las descargas del portal y las exportaciones de un sistema interno. La cuestión es si ambos recorridos pasan por la misma comprobación.

Supóngase que solo las descargas pasan por ese control y que se confirma el fallo en las exportaciones. El equipo corrige la función y actualiza el portal. ¿Qué evidencia tiene de que el sistema interno ya usa la versión corregida?

| Evidencia disponible | Qué queda por aclarar |
| --- | --- |
| La función devuelve expedientes. | Qué rutas la utilizan y dónde se comprueba la autorización. |
| Existe una corrección en el repositorio. | Qué versión ejecuta cada servicio que usa la función. |
| El servicio principal ya está actualizado. | Si las exportaciones siguen dependiendo de una versión anterior. |

Una prueba de exportación con una cuenta sin permisos permitiría comprobar si la corrección funciona en el sistema interno. Para saber si alguien obtuvo expedientes mientras la falla estuvo activa, habría que revisar las solicitudes anteriores. Ahí aparece otra dificultad.

## Cuando la actividad parece legítima

En el mismo portal, una cuenta de soporte podría consultar unos cuantos expedientes al atender una solicitud. Si de pronto consulta miles, todos los accesos podrían pasar la comprobación de permisos. ¿Qué solicitud de soporte justificaría ese volumen de consultas?

La dificultad de reconocer un abuso cuando los permisos son válidos también se presentó en un caso real. En octubre de 2026, [Microsoft documentó una campaña de Storm-0940 que utilizó ARTEX](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/), una herramienta que coordina agentes de IA. En el incidente relacionado con ConnectWise, los atacantes aprovecharon aplicaciones a las que los clientes ya habían concedido permisos en Microsoft 365.

Desde el punto de vista de una organización afectada, el registro podía mostrar el nombre de una aplicación conocida. Para interpretar esa actividad hacía falta reconstruir qué permisos tenía, qué operaciones realizaba habitualmente y qué había cambiado durante el incidente.

## ¿Cuándo se puede dar por cerrado el incidente?

En el portal, el equipo podría dar por corregida la falla al verificar la versión activa y comprobar que ambas rutas rechazan las solicitudes sin permiso. Si los registros mostraran una descarga masiva desde la cuenta de soporte, la investigación seguiría abierta. Habría que determinar qué expedientes se consultaron, si la actividad estaba justificada y, en caso de abuso, comprobar que se interrumpió el acceso indebido.

Los veinte minutos de Firefox miden el tiempo hasta el primer aviso. Para estimar cuánto trabajo ahorra un modelo al equipo de defensa, conviene medir también cuánto tarda ese equipo en reproducir el fallo, localizar los servicios afectados y verificar la corrección. Si hubo un incidente, el último dato que hace falta para cerrarlo puede estar en el historial de una cuenta, lejos del código donde empezó la revisión.

## Referencias

- [Anthropic · Investigación de seguridad en Firefox con Mozilla](https://www.anthropic.com/news/mozilla-firefox-security)
- [Google Project Zero · Comparación de Fuzzilli y BigSleep en motores de JavaScript](https://projectzero.google/2026/10/fuzzing-v-AI.html)
- [Microsoft Threat Intelligence · Storm-0940, ARTEX y la cadena de suministro](https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/)
