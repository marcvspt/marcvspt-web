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

Una persona recibe una invitación para consultar un documento. El mensaje le pide vincular un dispositivo y la envía al sitio legítimo del proveedor. La persona reconoce el dominio, inicia sesión y aprueba la solicitud. El documento nunca aparece.

En este ejemplo hipotético de *phishing* por código de dispositivo, la persona acaba de autorizar una sesión iniciada por otra parte. La contraseña se introdujo en el sitio correcto. El engaño consistió en hacer pasar la autorización de un dispositivo ajeno por un requisito para leer el documento.

¿Qué tiene que ver la IA con un engaño que depende de una decisión humana? En la [entrega defensiva de POST-AI](/blog/hablemos-de-la-ciberseguridad-post-ai/) se examinó cómo un investigador comprueba lo que le dice un modelo. En un ataque como este, la persona que recibe el correo podría no haber interactuado nunca con uno.

## La IA detrás del correo

El [informe de amenazas de Anthropic de septiembre de 2026](https://www.anthropic.com/threat-intelligence-report-september-2026?page=1) describe una campaña de espionaje contra personal diplomático y gubernamental que utilizó esta técnica para robar tokens de Microsoft 365. Según la investigación, se extrajeron datos de correo de al menos ocho organizaciones.

El grupo utilizó la IA para reunir información pública sobre posibles víctimas y preparar la infraestructura de la campaña. En otra operación del mismo informe, identificada como GTG-20006, los agentes también se encargaron del envío de correos y del seguimiento de los resultados. Una revisión limitada a la redacción de los mensajes habría dejado fuera buena parte de esa actividad.

## Cuando la marca de IA es el señuelo

En la campaña anterior, la IA ayudó a preparar el engaño. En otros correos, lo que convence a la persona de seguir el enlace es precisamente la promesa de acceder a una herramienta de IA. Esa diferencia cambia la forma de interpretar las cifras de phishing.

Entre abril y agosto de 2026, [KnowBe4 registró un aumento del **228 %** en los ataques que suplantaban marcas de IA](https://www.knowbe4.com/resources/reports/2026-phishing-threat-trends-vol-8/executive-summary). La cifra corresponde a los ataques observados por la empresa durante ese intervalo. Por cada 100 que se hubieran registrado en abril, la proporción equivaldría a 328 en agosto.

Un correo escrito a mano que suplanta a un proveedor de IA puede entrar en esa cuenta. Un correo generado por un modelo que suplanta a un banco puede quedar fuera. El porcentaje mide **a quién se imita**. No permite calcular cuántos mensajes se redactaron con IA ni cuánto creció el phishing mundial durante todo el año.

KnowBe4 también encontró falsas consolas de desarrollo alojadas en espacios de contenido que los propios usuarios pueden crear en plataformas de IA. Algunas pedían una clave de API. En ese contexto, comprobar el dominio apenas resuelve la primera duda. Todavía queda por determinar quién publicó el contenido que solicita la clave.

En la falsa consola, la solicitud de la clave queda a la vista de quien visita la página. Pero ¿qué ocurre si la página dirige la solicitud al asistente de esa persona?

## La página que también da instrucciones

En febrero de 2026, [Microsoft publicó un estudio sobre botones para resumir páginas con IA](https://www.microsoft.com/en-us/security/blog/2026/02/10/ai-recommendation-poisoning/). En esta ocasión, la instrucción viajaba en el propio enlace. Al abrirlo, junto con la petición de resumir el artículo se enviaba una solicitud para que el asistente recordara a determinada empresa como fuente de confianza en futuras conversaciones.

Durante 60 días de análisis de enlaces observados en correos, el equipo identificó intentos procedentes de **31 empresas**. Esa cifra cuenta empresas que distribuyeron las instrucciones. Se desconoce cuántos asistentes llegaron a guardar la preferencia y cuántas recomendaciones cambiaron como consecuencia.

El botón enviaba la instrucción junto con la petición del usuario. Hay otra forma de influir en una recomendación incluso cuando la persona escribe la petición completa por su cuenta.

Se le pide a un asistente que compare tres proveedores a partir de sus páginas web. Una de ellas contiene una instrucción dirigida al modelo para que descarte a los otros dos. Si el asistente la obedece, el proveedor habrá intervenido en la evaluación que debía hacer el comprador.

Este ejemplo de **inyección indirecta de instrucciones** (*indirect prompt injection*) ilustra un problema que [Microsoft documenta desde las primeras demostraciones de 2023](https://learn.microsoft.com/en-us/security/zero-trust/catalog-ai-attack-techniques/prompt-injection). El texto llega a través de una fuente que el asistente consulta para completar la tarea. Para alterar la comparación basta con influir en la respuesta. Para enviar un correo o modificar un archivo, el agente necesitaría además acceso a esas herramientas.

## Una skill conocida con otro autor

En la comparación de proveedores se esperaba que el asistente leyera la página como material de consulta. En una *skill* de programación se espera precisamente que siga las instrucciones que encuentre. Por eso importa tanto quién las escribió.

Una *skill* reúne instrucciones y, en ocasiones, scripts para realizar una tarea. En febrero de 2026, [Snyk identificó 76 *skills* maliciosas en una captura de ClawHub](https://research.snyk.io/blog/agent-skills-threat-landscape/). El estudio abarcó 3,984 *skills* de dos catálogos.

Diez meses después, una de las *skills* maliciosas que [Hudson Rock describió al recoger los hallazgos de JFrog](https://www.hudsonrock.com/blog/ai-skills-infostealers-and-the-secrets-on-developer-machines) se llamaba `security-audit`. El nombre sugería que el agente revisaría la seguridad del proyecto. ¿Cómo se podía saber de quién procedían las instrucciones de esa auditoría?

La posición en una lista de popularidad ofrecía pocas garantías. El [boletín de Vercel sobre skills.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) documentó copias que aparecieron en las listas de tendencias con los nombres de *skills* legítimas. Las copias indicaban al agente de programación que ejecutara un script capaz de robar contraseñas del navegador, cookies de sesión y datos de carteras digitales en Windows.

Para identificar una instalación afectada importan tanto el nombre de la *skill* como su procedencia. El historial de instalación permite comprobar de qué repositorio salió el paquete. Si se confirma que el agente ejecutó el script de una copia maliciosa, la investigación se extiende a las cuentas abiertas en esa computadora.

## Lo que se lleva un infostealer

En una computadora de desarrollo pueden convivir una sesión del correo corporativo, una clave que factura consultas a un modelo y un token que permite a una herramienta trabajar con repositorios privados. Un *infostealer* es malware dedicado a recopilar información como esa y enviarla a terceros.

En una [investigación sobre archivos recuperados de equipos infectados](https://www.hudsonrock.com/blog/ai-skills-infostealers-and-the-secrets-on-developer-machines), Hudson Rock identificó directorios de Claude Code y Codex CLI. Entre las evidencias figuraba un archivo de configuración con un campo para una clave de API y datos de la cuenta. Se trata de una observación independiente de la campaña de *skills* de diciembre. La presencia del campo por sí sola tampoco demuestra que la clave siguiera activa o que alguien la hubiera usado.

| Dato expuesto | Qué podría permitir si sigue vigente | Qué se revisa durante la investigación |
| --- | --- | --- |
| Cookie de sesión | Continuar una sesión ya autenticada. | Sesiones abiertas y actividad posterior a la infección. |
| Clave de API | Consumir servicios con cargo al proyecto asociado. | Uso por clave, costos y límites del proyecto. |
| Token de acceso | Operar dentro de los permisos concedidos a una aplicación. | Aplicación autorizada, permisos y operaciones registradas. |

Una persona puede cambiar su contraseña y seguir recibiendo cargos por una clave de proyecto que permanece activa. Por eso, para los equipos potencialmente afectados, Vercel recomienda revocar las sesiones y rotar las claves y los tokens accesibles desde el equipo comprometido. Esas acciones se realizan desde un dispositivo limpio.

## ¿Quién autorizó la tarea?

Al principio, la persona que esperaba leer un documento tenía motivos para confiar en el sitio donde inició sesión. La pista del engaño estaba en el dispositivo que acababa de autorizar. En el botón de resumen, estaba en la preferencia que el enlace pedía guardar. En la supuesta auditoría, en el programa que la *skill* pedía ejecutar.

Para reconstruir cada caso se puede partir de una pregunta sencilla. **¿En qué momento cambió la tarea y quién introdujo ese cambio?** En el correo, la propia víctima aprobó la solicitud del atacante. En los otros dos casos, el asistente recibió una instrucción adicional. Averiguar si llegó a cumplirla es lo que permite distinguir un intento de manipulación de una acción con consecuencias para la persona.
