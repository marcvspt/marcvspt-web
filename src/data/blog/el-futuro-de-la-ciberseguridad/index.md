---
title: 'El futuro de la ciberseguridad'
description: 'El fabricante ya corrigió la falla. En una sucursal, instalar el parche todavía implica dejar de cobrar. ¿Cuánto tiempo puede sostenerse esa espera?'
publishedAt: '2026-12-31'
draft: false
readTimeMinutes: 8
category: 'Ciberseguridad'
tags: [Ciberseguridad, Infraestructura, IA, Actualizaciones]
image: './futuro.svg'
mobileImage: './mobile.svg'
thumbnail: './thumbnail.svg'
imageAlt: 'Calendario de divulgación de Project Zero. El plazo ordinario de 90 días en noviembre de 2026 pasaría a 60 días en febrero de 2027 y a 30 en enero de 2028.'
---

El lunes por la mañana llega el aviso del fabricante. Ya hay ataques aprovechando una falla en el servicio de VPN y el parche está disponible. En la sucursal hay un solo firewall. Por ahí pasan también las conexiones de las terminales de cobro.

Si se reinicia el equipo en ese momento, las cajas se quedan sin conexión. Si se respeta el calendario de mantenimiento, la VPN pasa otros seis días expuesta.

El ejemplo plantea una decisión que también aparece en hospitales, plantas industriales y oficinas públicas. Una interrupción de diez minutos tiene consecuencias diferentes según se esté procesando una venta, consultando un expediente clínico o supervisando una línea de producción.

El [análisis de incidentes en el mundo y en México](/blog/casi-un-ano-de-cve-en-30-dias-que-esta-pasando/) mostró cuánto puede tardar una organización en corregir el último equipo afectado. En [Ciberseguridad defensiva POST-AI](/blog/hablemos-de-la-ciberseguridad-post-ai/) se examinó cómo cambia la detección cuando intervienen agentes de IA. Entre ambos extremos queda una decisión que difícilmente se resuelve desde un laboratorio. ¿En qué momento conviene intervenir en un sistema del que dependen otras personas?

## Lo que ya tiene fecha

[Google Project Zero anunció en noviembre de 2026](https://projectzero.google/2026/11/disclosure-policy.html) que su plazo ordinario para publicar detalles técnicos pasaría de 90 a 60 días el 2 de febrero de 2027 y a 30 días el 3 de enero de 2028. El plazo comienza cuando se notifica la falla al fabricante. La empresa que utiliza el producto puede enterarse mucho después.

Si un proveedor recibe el aviso el día uno y distribuye la corrección el día 25, en un esquema de 90 días quedarían 65 antes de la divulgación. Con un plazo de 30, quedarían cinco. El proveedor habría tardado exactamente lo mismo en ambos casos.

La política solo se aplica a los reportes de ese equipo. Tampoco garantiza que nadie conozca la falla durante ese intervalo. Su importancia para la sucursal está en que una actualización que antes cabía en el mantenimiento mensual podría llegar a mitad de semana y requerir atención antes del fin de semana.

## Qué se espera de los equipos de seguridad

Una tarea que puede adelantarse es identificar qué se rompería al instalar una actualización. Para una empresa con decenas de sucursales, eso implica conocer qué equipos tienen respaldo, qué versiones siguen activas y dónde hay conexiones que no pueden interrumpirse.

Un asistente con acceso al inventario podría cruzar un aviso del fabricante con las versiones instaladas y proponer un orden de atención. Una sucursal que figura como redundante desde hace dos años quizá lleve semanas con el segundo equipo averiado. La calidad de la propuesta dependerá de que exista una comprobación reciente de ese respaldo.

En el [DBIR 2026 de Verizon](https://www.verizon.com/business/resources/T925/reports/2026-dbir-data-breach-investigations-report.pdf) la mediana para completar la corrección de las vulnerabilidades del catálogo KEV de CISA subió de 32 a 43 días. Una forma de localizar la demora sería registrar por separado cuánto se tarda en identificar al responsable, probar el cambio, autorizarlo y comprobar el resultado en el último sistema.

## Lo que se teme al acelerar las decisiones

El riesgo de equivocarse cambia de escala cuando la misma decisión se aplica a cientos de equipos. Un inventario desactualizado puede dejar una sucursal sin servicio. Si el sistema autoriza por su cuenta el mismo cambio para toda la red, el error puede repetirse antes de que llegue la primera llamada a soporte.

También preocupa quién conserva la capacidad de detener el proceso. Si una actualización interrumpe la VPN que utiliza el equipo de soporte, la orden de reversión tendrá que llegar por otro camino. En una planta industrial, incluso una reversión exitosa podría llegar demasiado tarde para evitar la pérdida de un lote.

De ahí el valor de una prueba pequeña y representativa. Para la sucursal del ejemplo, una prueba útil incluiría una venta en curso, una sesión de VPN abierta y una conexión de respaldo fuera de servicio. Comprobar únicamente que el firewall vuelve a responder dejaría sin evaluar las tres condiciones que complican la actualización.

## Tres predicciones para 2027 y 2028

### 1. En 2027, más parches en caliente para infraestructura crítica

La primera predicción para 2027 es que más fabricantes de equipos para infraestructura crítica y proveedores de software ofrecerán **parches en caliente**. En el ejemplo de la sucursal, bastaría con corregir el servicio que autentica a los usuarios de la VPN sin reiniciar todo el firewall.

Parte de esa tecnología ya existe. Para entender qué le falta, conviene distinguir entre cambiar el código de un proceso mientras se ejecuta y pasarle su trabajo a otro proceso o equipo. Desde las cajas quizá nadie note la diferencia. Desde una VPN abierta a mitad de la actualización, puede que sí.

![Tres formas de actualizar. Se modifica una función en memoria, se sustituye un proceso o se transfiere el tráfico a otro equipo.](./parches-en-caliente.svg)

#### Microsoft y Linux · Cambiar una función en memoria

Si una función calcula mal el tamaño de un mensaje, el fabricante puede preparar una versión corregida para una compilación específica. El sistema verifica la compatibilidad y redirige las llamadas a la nueva implementación. El proceso conserva su identidad y puede seguir atendiendo solicitudes.

La dificultad está en los hilos que ya estaban ejecutando la función vulnerable. El [modelo de consistencia de livepatch de Linux](https://kernel.org/doc/html/v6.8/livepatch/livepatch.html) explica cómo determinar cuándo es seguro hacer la transición. El cambio se complica si la versión corregida necesita otra estructura para los datos que ya están en memoria.

En Windows Server, [Microsoft ya aplica ciertas actualizaciones de seguridad en memoria](https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info). Las actualizaciones de base todavía requieren reiniciar.

#### Node.js, PHP y NGINX · Dejar terminar la petición

En una tienda en línea, el banco puede haber autorizado el cobro mientras la aplicación sigue esperando la respuesta. Si el proceso se reinicia justo entonces, el cliente podría ver un error y volver a pagar.

Una opción consiste en levantar otra instancia con la versión corregida, comprobar su funcionamiento y dirigirle las peticiones nuevas. La anterior permanece activa hasta terminar los cobros en curso. Con un WebSocket esa espera podría durar horas, de modo que también hace falta prever cómo restablecer la conexión sin perder la sesión.

| Software | Procedimiento de actualización | Comprobación posterior |
| --- | --- | --- |
| [Node.js](https://nodejs.org/api/cluster.html) | Arrancar otra instancia con el runtime corregido y retirar la anterior del balanceador. | Que los sockets persistentes se reconecten y los trabajos en segundo plano terminen una sola vez. |
| [PHP-FPM](https://www.php.net/install.fpm) | Levantar la versión nueva en otro socket y cambiar el destino de las peticiones FastCGI. | Que estén cargadas las extensiones correctas y que las sesiones sobrevivan al cambio. |
| [NGINX](https://nginx.org/en/docs/control.html#upgrade) | Aprovechar la sustitución del ejecutable en caliente que NGINX ya admite. | Que los procesos antiguos hayan terminado y el binario nuevo atienda el tráfico. |

<!-- Imagen opcional. Captura de dos terminales en un entorno local con solicitudes de prueba y el cambio de PID y versión, sin dominios internos visibles. Referencia https://nginx.org/en/docs/control.html#upgrade -->

#### Fortinet y la sucursal con un solo firewall

[Fortinet documenta la actualización escalonada de un clúster FortiGate](https://docs.fortinet.com/document/fortigate/7.4.3/administration-guide/247944/upgrading-fortigates-in-an-ha-cluster). Un equipo puede seguir atendiendo tráfico mientras se actualiza el otro. Durante la conmutación conviene comprobar tanto la apertura de conexiones nuevas como la continuidad de las sesiones de VPN existentes.

La predicción más arriesgada se refiere a la sucursal que tiene **un solo equipo**. Un paquete firmado podría sustituir únicamente el servicio vulnerable, verificar el estado de los túneles y permitir la reversión del cambio. Una corrección que afecte al arranque o al firmware de un componente físico aún podría requerir una ventana de mantenimiento.

En una planta industrial, además, se tendría que validar la actualización para la configuración de la planta. Un equipo puede seguir respondiendo al monitoreo aunque el proceso industrial ya haya excedido sus tiempos de respuesta.

### 2. En 2027, la continuidad del servicio se cobrará por suscripción

La segunda predicción para 2027 es que más fabricantes reservarán la opción de actualizar sin reiniciar para quienes **paguen una suscripción**.

Microsoft ya dio ese paso. Desde julio de 2025, [ofrece Hotpatch por suscripción para Windows Server 2025 conectado a Azure Arc](https://techcommunity.microsoft.com/blog/WindowsServerNewsandBestPractices/hotpatching-for-azure-arc%E2%80%93connected-servers-general-availability-and-subscriptio/4433915).

La actualización convencional seguiría disponible. El costo adicional cubriría las pruebas del parche en caliente para cada versión, el despliegue por grupos y la verificación de los equipos corregidos. En Node.js y PHP, este servicio podría aparecer en distribuciones comerciales y plataformas administradas.

Para estimar el valor de la suscripción se pueden revisar los avisos de seguridad del último año. Si las dos fallas más graves de la VPN hubieran requerido reiniciar el firewall de todas formas, los veinte parches menores aplicados en caliente difícilmente habrían resuelto el problema de la sucursal.

### 3. En 2028, una alternativa abierta para gestionar las actualizaciones

La tercera predicción es que para 2028 habrá alternativas de código abierto que permitan a las organizaciones gestionar estas actualizaciones en su propia infraestructura.

La comparación con [Wazuh](https://documentation.wazuh.com/current/getting-started/index.html) y [Exabeam](https://www.exabeam.com/capabilities/ueba/) sirve para ilustrar el tipo de elección que podría surgir. Wazuh permite centralizar eventos y crear reglas de detección en infraestructura propia. Para necesidades específicas, como detectar anomalías en el comportamiento de cada usuario, la elección depende de las capacidades de cada plataforma y del trabajo de configuración que requiera.

En el caso de los parches, una alternativa abierta tendría que cubrir tres tareas.

1. Identificar qué versión **está ejecutándose**, incluso si el paquete en disco ya se actualizó.
2. Aplicar el mecanismo que soporte cada producto, empezar por una instancia y detener el despliegue si suben los errores.
3. Entregar una lista verificable de los equipos corregidos, los que aún ejecutan código vulnerable y los que requieren reinicio.

<!-- Imagen opcional. Maqueta de un inventario con tres filas. Mostrar versión en disco, versión activa, sesiones pendientes y reinicio requerido. Identificarla como propuesta de interfaz. -->

Linux con NGINX, PHP-FPM y Node.js sería un punto de partida probable. En los equipos cerrados, la cobertura dependería de las interfaces y los paquetes firmados que publique cada fabricante.

La prueba decisiva sería detectar una actualización a medias. El paquete nuevo ya figura como instalado, pero un proceso antiguo sigue atendiendo conexiones. La herramienta tendría que identificar ese proceso, mostrar qué sesiones mantiene abiertas y permitir retirarlo sin interrumpir un cobro.

## Referencias

- [Google Project Zero · Calendario de divulgación para 2026, 2027 y 2028](https://projectzero.google/2026/11/disclosure-policy.html)
- [Linux · Funcionamiento de livepatch](https://kernel.org/doc/html/v6.8/livepatch/livepatch.html)
- [Microsoft Learn · Actualizaciones de Windows Server](https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info)
- [Node.js · Gestión de procesos con cluster](https://nodejs.org/api/cluster.html)
- [PHP · FastCGI Process Manager](https://www.php.net/install.fpm)
- [NGINX · Sustitución del ejecutable en caliente](https://nginx.org/en/docs/control.html#upgrade)
- [Fortinet · Actualización de un clúster FortiGate](https://docs.fortinet.com/document/fortigate/7.4.3/administration-guide/247944/upgrading-fortigates-in-an-ha-cluster)
- [Microsoft · Hotpatch para Windows Server 2025 con Azure Arc](https://techcommunity.microsoft.com/blog/WindowsServerNewsandBestPractices/hotpatching-for-azure-arc%E2%80%93connected-servers-general-availability-and-subscriptio/4433915)
- [Wazuh · Documentación de la plataforma](https://documentation.wazuh.com/current/getting-started/index.html)
- [Exabeam · Análisis del comportamiento de usuarios y entidades](https://www.exabeam.com/capabilities/ueba/)
- [Verizon · Data Breach Investigations Report 2026](https://www.verizon.com/business/resources/T925/reports/2026-dbir-data-breach-investigations-report.pdf)
