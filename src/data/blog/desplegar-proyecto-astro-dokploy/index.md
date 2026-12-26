---
title: 'Despliegue de un proyecto de Astro en Dokploy'
description: 'El artículo explica cómo desplegar un proyecto de Astro en Dokploy con renderizado en el servidor (SSR) o generación de sitios estáticos (SSG).'
publishedAt: '2026-03-29'
readTimeMinutes: 12
category: 'Infraestructura'
tags: [Astro, Dokploy, Cloud, VPS, Infraestructura, Deploy, Railpack, SSR, SSG]
image: './thumbnail.svg'
featured: true
---

> Este artículo se centra en la configuración necesaria para desplegar Astro. Se da por hecha la preparación del VPS, la instalación de Dokploy y la configuración de los proveedores.

## ¿Qué es Dokploy?

[**Dokploy**](https://dokploy.com/) es una plataforma autoalojada que permite desplegar aplicaciones en un **VPS** propio. Ofrece una experiencia similar a la de servicios como **Netlify**, **Vercel**, **Railway** o **Render**, con el servidor bajo el control del usuario. Permite conectar repositorios de **Git**, configurar variables de entorno, dominios y SSL, y automatizar despliegues.

Una alternativa a esta plataforma es [Coolify](https://coolify.io/).

## ¿Qué es Astro?

[**Astro**](https://astro.build/) es un framework moderno para construir sitios web rápidos. Permite generar páginas estáticas o renderizarlas en el servidor según las necesidades del proyecto.

### Renderizado en el servidor

El renderizado en el servidor (**Server-Side Rendering** o **SSR**) es una técnica que genera el **HTML** de una página en el servidor al recibir cada petición. El cliente recibe directamente el **HTML** listo para mostrar en el navegador.

Esta técnica resulta especialmente útil cuando se necesita lo siguiente:

1. Contenido dinámico o personalizado por usuario.
2. Integración con API privadas que no deben exponerse al cliente.
3. Mejor indexación SEO, ya que los bots reciben HTML completo.
4. Control más fino sobre el comportamiento del servidor.

Con la generación de sitios estáticos (**Static Site Generation** o **SSG**), las páginas se generan durante la compilación y se sirven como archivos estáticos. Con **SSR**, el servidor genera el contenido en cada petición.

En **Astro**, se puede habilitar **SSR** al configurar la salida del proyecto como `server` y añadir un adaptador de servidor.

## Despliegue con Dokploy + Railpack

> En este punto, Dokploy ya debe estar instalado y configurado en el VPS o servidor local, con una conexión al proveedor del repositorio (GitHub, GitLab, etc.).

Una vez creados el proyecto y su servicio en **Dokploy**, se selecciona y configura el proveedor del repositorio en *Provider*. Luego se elige **Railpack** en *Build Type*.

![Selección del proveedor del repositorio del proyecto](./dokploy-provider.webp)

![Selección de Railpack en Build Type](./dokploy-build-type.webp)

### Configuración para SSR

1. En el proyecto de **Astro**, se instala el [**adaptador de Node.js**](https://docs.astro.build/en/guides/integrations-guide/node/). Si se usa **pnpm**, se ejecuta `pnpm astro add node`.

![Instalación del adaptador de Node.js](./adaptador-nodejs.webp)

Se necesita cambiar el archivo `astro.config.mjs` para usar el adaptador.

```js
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
	output: 'server',

	adaptador: node({
		mode: 'standalone'
	}),
});
```

Una vez integrado el **adaptador de Node.js**, se indica al servidor dónde se encuentra el punto de entrada de la aplicación tras la compilación. Como **Railpack** ejecuta `pnpm run start`, se añade lo siguiente a `package.json`:

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "start": "node ./dist/server/entry.mjs",
    "preview": "astro preview",
    "astro": "astro"
  },
}
```

![Script en package.json para que funcione el adaptador de Node.js](./script-start.webp)

2. Se configura el host en el que se publicará la aplicación, ya que por defecto solo escucha en **localhost**.

- **Opción 1 (la de este ejemplo):** La dirección IP en la que escucha la aplicación de **Astro** se define mediante las variables de entorno de **Dokploy**. Con `0.0.0.0`, la aplicación escucha en todas las interfaces del contenedor o servidor.

![Host en el que se publicará la aplicación de Astro](./host-publicacion-dokploy-env.webp)

- **Opción 2:** Se puede añadir la opción `server` en `astro.config.mjs` para que la aplicación escuche en todas las interfaces del entorno.

![Configuración de server.host en astro.config.mjs para escuchar en todas las interfaces](./host-publicacion-astro.webp)

3. En muchos despliegues de **Dokploy**, el puerto interno esperado es el `3000`. Si no se especifica un puerto para el **adaptador de Node.js**, se utiliza el `4321`, el mismo que usa **Astro** por defecto en desarrollo.

- **Opción 1:** El puerto predeterminado del contenedor se puede indicar a la aplicación de **Astro** mediante las variables de entorno del servicio en **Dokploy**.

![Puerto por defecto de Dokploy configurado en las variables de entorno para forzar a Astro SSR a usarlo](./puerto-dokploy-env-ssr.webp)

> Esta es la opción que se utiliza en el proyecto.

- **Opción 2:** En `astro.config.mjs` se puede cambiar el puerto predeterminado de **Astro** para que coincida con el de **Dokploy**.

![Puerto de Astro ajustado al de Dokploy en astro.config.mjs](./puerto-defecto-astro.webp)

- **Opción 3 (no recomendada):** Al configurar el dominio del servicio en **Dokploy**, se puede cambiar el puerto del contenedor para que coincida con el puerto predeterminado de **Astro**.

![Puerto por defecto de Dokploy cambiado al que usa Astro SSR](./puerto-defecto-dokploy-ssr.webp)

4. Se inician la compilación y el despliegue.

Una vez completada la configuración, se despliega la aplicación:

![Compilación y despliegue del proyecto de Astro con SSR](./dokploy-deploy-build-ssr.webp)

El proyecto de **Astro** queda desplegado en **Dokploy**.

![Aplicación de Astro desplegada con SSR](./astro-ssr-desplegado.webp)

### Configuración para SSG

Por defecto, **Astro** está configurado para generar y servir archivos estáticos. También se puede indicar explícitamente este tipo de salida:

![Configuración opcional de la salida estática de Astro](./astro-static.webp)

Con archivos estáticos, **Railpack** utiliza **Caddy** como servidor web. Como **Caddy** escucha por defecto en el puerto `80`, se puede configurar el proyecto para que apunte a ese puerto o hacer que **Caddy** use el puerto predeterminado de **Dokploy**, el `3000`.

- **Opción 1 (la de este ejemplo):** Se configura el puerto `3000` mediante una variable de entorno del servicio de **Dokploy** para que **Caddy** lo utilice al servir los archivos estáticos.

![Puerto de Caddy configurado en las variables de entorno de Dokploy](./puerto-dokploy-env-ssg.webp)

- **Opción 2 (no recomendada):** Se puede cambiar el puerto predeterminado del contenedor en **Dokploy** al configurar el dominio del servicio.

![Puerto del servicio de Dokploy en la configuración del dominio](./puerto-defecto-dokploy-ssr.webp)

Una vez completada la configuración, se inician la compilación y el despliegue.

![Compilación y despliegue del proyecto de Astro con SSG](./dokploy-deploy-build-ssg.webp)

El proyecto de **Astro** queda desplegado en **Dokploy**.

![Aplicación de Astro desplegada con SSG](./astro-ssg-desplegado.webp)

Cuando el servidor de pruebas gestiona HTTPS fuera de Dokploy, la [guía de certificados autofirmados para Apache y Nginx](/blog/certificado-ssl-autofirmado-apache2-nginx/) explica la configuración del dominio y del proxy inverso.

## Referencias

- [Astro Docs](https://docs.astro.build/)
- [Dokploy Docs](https://docs.dokploy.com/)
- [Railpack](https://railpack.com/)
- [Caddy](https://caddyserver.com/docs/)
