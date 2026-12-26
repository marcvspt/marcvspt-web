---
title: 'Ciberataques POST-AI'
description: '¿Qué tienen en común un correo de phishing, una skill de programación y un botón para resumir una página con IA? En 2026, los tres sirvieron para disfrazar instrucciones de terceros.'
publishedAt: '2026-12-29'
draft: true
readTimeMinutes: 6
category: 'Ciberseguridad'
tags: [Ciberseguridad, IA, Phishing, Skills, Prompt injection, Infostealers, API keys, Tokens]
image: './suplantacion.svg'
mobileImage: './mobile.svg'
thumbnail: './thumbnail.svg'
imageAlt: 'KnowBe4 registró un aumento del 228 % en los ataques de suplantación de marcas de IA entre abril y agosto de 2026.'
---

Una de las *skills* maliciosas que se descubrieron en diciembre de 2026 se llamaba `security-audit`. El nombre prometía una auditoría de seguridad. El riesgo empezaba en la propia herramienta elegida para hacer la revisión. [Hudson Rock recogió el caso y los hallazgos de JFrog](https://www.hudsonrock.com/blog/ai-skills-infostealers-and-the-secrets-on-developer-machines) el 22 de diciembre.

En la [entrega defensiva de POST-AI](/blog/hablemos-de-la-ciberseguridad-post-ai/) se examinó qué hace un investigador cuando un modelo le entrega una alerta convincente. Del lado ofensivo hay una pregunta anterior. **¿Quién le dio instrucciones al modelo para hacer esa revisión?**

En algunas campañas de 2026, los atacantes usaron sus propios agentes para organizar el trabajo. En otras, consiguieron que el asistente de la víctima recibiera instrucciones que ella nunca escribió. La diferencia se aprecia incluso en una tarea tan cotidiana como abrir el correo.

## El phishing que termina en una página auténtica

Una persona recibe una invitación para consultar un documento. El mensaje le pide vincular un dispositivo y la envía al sitio legítimo del proveedor. La persona reconoce el dominio, inicia sesión y aprueba la solicitud. El documento nunca aparece.

En este ejemplo hipotético de *phishing* por código de dispositivo, la persona acaba de autorizar una sesión iniciada por otra parte. La contraseña se introdujo en el sitio correcto. El engaño consistió en hacer pasar la autorización de un dispositivo ajeno por un requisito para leer el documento.

El [informe de amenazas de Anthropic de septiembre de 2026](https://www.anthropic.com/threat-intelligence-report-september-2026?page=1) describe una campaña de espionaje contra personal diplomático y gubernamental que utilizó esta técnica para robar tokens de Microsoft 365. Según la investigación, se extrajeron datos de correo de al menos ocho organizaciones.

¿Dónde intervino la IA? El grupo la utilizó para reunir información pública sobre posibles víctimas y preparar la infraestructura de la campaña. En otra operación del mismo informe, identificada como GTG-20006, los agentes también se encargaron del envío de correos y del seguimiento de los resultados. Una revisión limitada a la redacción de los mensajes habría dejado fuera buena parte de esa actividad.

## ¿Qué aumentó en 2026?

Entre abril y agosto de 2026, [KnowBe4 registró un aumento del **228 %** en los ataques que suplantaban marcas de IA](https://www.knowbe4.com/resources/reports/2026-phishing-threat-trends-vol-8/executive-summary). La cifra corresponde a los ataques observados por la empresa durante ese intervalo. Por cada 100 que se hubieran registrado en abril, la proporción equivaldría a 328 en agosto.

La distinción importa. Un correo escrito a mano que suplanta a un proveedor de IA puede entrar en esa cuenta. Un correo generado por un modelo que suplanta a un banco puede quedar fuera. El porcentaje mide **a quién se imita**. No permite calcular cuántos mensajes se redactaron con IA ni cuánto creció el phishing mundial durante todo el año.

KnowBe4 también encontró falsas consolas de desarrollo alojadas en espacios de contenido que los propios usuarios pueden crear en plataformas de IA. Algunas pedían una clave de API. En ese contexto, comprobar el dominio apenas resuelve la primera duda. Todavía queda por determinar quién publicó el contenido que solicita la clave.

## Una skill conocida con otro autor

Una *skill* reúne instrucciones y, en ocasiones, scripts que un agente puede utilizar para realizar una tarea. Dos paquetes con el mismo nombre pueden proceder de repositorios distintos. En diciembre, esa diferencia tuvo consecuencias para quienes elegían herramientas a partir de las listas de popularidad.

El [boletín de Vercel sobre skills.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) documentó copias que aparecieron en las listas de tendencias con los nombres de *skills* legítimas. Las copias indicaban al agente de programación que ejecutara un script capaz de robar contraseñas del navegador, cookies de sesión y datos de carteras digitales en Windows.

En este caso se imitó la identidad de proyectos conocidos. Afirmar que se infectaron los repositorios originales cambiaría el diagnóstico y llevaría a revisar el software equivocado. Para identificar una instalación afectada importan tanto el nombre de la *skill* como su procedencia.

Ya en febrero, [Snyk había confirmado 76 *skills* maliciosas en una captura de ClawHub](https://research.snyk.io/blog/agent-skills-threat-landscape/). La investigación incluyó 3,984 *skills* de dos catálogos. Comparar esos 76 casos con el número de copias de la campaña de diciembre daría una tasa de crecimiento engañosa. Cambiaron el catálogo, el periodo de observación y la forma de contar las muestras.

## Lo que se lleva un infostealer

En una computadora de desarrollo pueden convivir una sesión del correo corporativo, una clave que factura consultas a un modelo y un token que permite a una herramienta trabajar con repositorios privados. Un *infostealer* es malware dedicado a recopilar información como esa y enviarla a terceros.

En una [investigación sobre archivos recuperados de equipos infectados](https://www.hudsonrock.com/blog/ai-skills-infostealers-and-the-secrets-on-developer-machines), Hudson Rock identificó directorios de Claude Code y Codex CLI. Entre las evidencias figuraba un archivo de configuración con un campo para una clave de API y datos de la cuenta. Se trata de una observación independiente de la campaña de *skills* de diciembre. La presencia del campo por sí sola tampoco demuestra que la clave siguiera activa o que alguien la hubiera usado.

| Dato expuesto | Qué podría permitir si sigue vigente | Qué se revisa durante la investigación |
| --- | --- | --- |
| Cookie de sesión | Continuar una sesión ya autenticada. | Sesiones abiertas y actividad posterior a la infección. |
| Clave de API | Consumir servicios con cargo al proyecto asociado. | Uso por clave, costos y límites del proyecto. |
| Token de acceso | Operar dentro de los permisos concedidos a una aplicación. | Aplicación autorizada, permisos y operaciones registradas. |

La distinción tiene una consecuencia práctica. Una persona puede cambiar su contraseña y seguir recibiendo cargos por una clave de proyecto que permanece activa. Por eso, para los equipos potencialmente afectados, Vercel recomienda revocar las sesiones y rotar las claves y los tokens accesibles desde el equipo comprometido. Esas acciones se realizan desde un dispositivo limpio.

## La página que también da instrucciones

Se le pide a un asistente que compare tres proveedores a partir de sus páginas web. Una de ellas contiene una instrucción dirigida al modelo para que descarte a los otros dos. Si el asistente la obedece, el proveedor habrá intervenido en la evaluación que debía hacer el comprador.

Este ejemplo de **inyección indirecta de instrucciones** (*indirect prompt injection*) ilustra un problema que [Microsoft documenta desde las primeras demostraciones de 2023](https://learn.microsoft.com/en-us/security/zero-trust/catalog-ai-attack-techniques/prompt-injection). El texto llega a través de una fuente que el asistente consulta para completar la tarea. Para alterar la comparación basta con influir en la respuesta. Para enviar un correo o modificar un archivo, el agente necesitaría además acceso a esas herramientas.

En febrero de 2026, [Microsoft publicó una variante que aprovechaba botones para resumir páginas con IA](https://www.microsoft.com/en-us/security/blog/2026/02/10/ai-recommendation-poisoning/). En esta ocasión, la instrucción viajaba en el propio enlace. Al abrirlo, junto con la petición de resumir el artículo se enviaba una solicitud para que el asistente recordara a determinada empresa como fuente de confianza en futuras conversaciones.

Durante 60 días de análisis de enlaces observados en correos, el equipo identificó intentos procedentes de **31 empresas**. Esa cifra cuenta empresas que distribuyeron las instrucciones. Se desconoce cuántos asistentes llegaron a guardar la preferencia y cuántas recomendaciones cambiaron como consecuencia.

## ¿Quién autorizó la tarea?

En el correo, una persona quiso abrir un documento y terminó autorizando una sesión. En el navegador, alguien pidió un resumen y el sitio añadió una preferencia comercial. En el equipo de desarrollo, se eligió una herramienta de auditoría y la copia maliciosa pidió ejecutar un programa.

Los tres casos dejan una pista para reconstruir un incidente. Conviene comparar lo que solicitó la persona con lo que recibió el asistente y con la acción que finalmente se autorizó. En el caso de `security-audit`, la primera evidencia útil podría estar en el historial de instalación de la herramienta que debía encontrar el problema.
