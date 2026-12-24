---
title: 'Tor Browser Launcher y el error 404 en Linux'
description: 'Se explica por qué Tor Browser Launcher devuelve un error 404 en Linux y cómo se instala el lanzador desde el código fuente para recuperar la descarga.'
publishedAt: '2023-05-04'
readTimeMinutes: 6
category: 'Errores'
tags: [Tor, Web, Linux]
image: './torbrowser.webp'
thumbnail: './thumbnail.svg'
featured: false
---

## ¿Qué es Tor?

**Tor** (The Onion Router) es una red de comunicaciones anónimas, descentralizada y de código abierto que se utiliza para navegar por Internet de forma segura y privada. El Gobierno de los Estados Unidos la desarrolló para proteger sus comunicaciones, pero ahora está disponible para cualquier persona.

La **red Tor** funciona redirigiendo el tráfico de **Internet** a través de una serie de nodos (o routers) que están distribuidos en todo el mundo y que son operados por voluntarios. Cada nodo solo sabe la dirección IP del nodo anterior y del siguiente, lo que hace que sea muy difícil para los observadores rastrear la actividad en línea de un usuario.

Además, la información que se transmite a través de la **red Tor** se cifra en varias capas, lo que dificulta que terceros intercepten y descifren la comunicación.

Entre los usuarios de la **red Tor** se encuentran periodistas, activistas de derechos humanos, investigadores y ciudadanos preocupados por su privacidad. También se utiliza para acceder a sitios web que pueden estar bloqueados o censurados en ciertos países.

### Tor Browser

Es un navegador web gratuito y de código abierto que se enfoca en la privacidad y la seguridad del usuario al navegar por Internet. El navegador utiliza la **red Tor**.

**Tor Browser** redirige el tráfico de Internet a través de nodos de la **red Tor** para ocultar la dirección IP del usuario y su ubicación geográfica. El navegador incorpora funciones de privacidad, como la protección contra el rastreo mediante huellas digitales y el bloqueo de scripts maliciosos.

Es importante tener en cuenta que, aunque **Tor Browser** es una herramienta poderosa para proteger la privacidad y la seguridad en línea, no garantiza una privacidad total y absoluta. Los usuarios aún deben ser cautelosos al compartir información personal en línea y tomar otras medidas para proteger su privacidad y seguridad en línea.

Además, ciertos sitios web y servicios, como YouTube y Google, pueden restringir el acceso a través de la **red Tor**.

## Error 404

El comando de instalación original (`sudo apt install torbrowser-launcer`) contiene una errata en el nombre del paquete `torbrowser-launcher`. En este caso, el error 404 ocurre porque el lanzador instalado desde los repositorios de `apt` intenta descargar un paquete de **Tor Browser** que no existe en el servidor de réplica (*mirror*). Se puede cambiar de servidor, pero en muchos casos la descarga no se inicia o aparece el mismo error.
![Error 404 al descargar Tor Browser desde el lanzador](./error404.webp)

### Solución

Si el paquete está instalado, primero se elimina con `sudo apt remove --purge torbrowser-launcher`. A continuación, se descarga el código fuente, se compila y se crea un paquete **.deb** para su instalación.
![Código fuente del lanzador de Tor Browser](./source-code.webp)

En sistemas basados en **Debian**, como **Parrot OS**, **Kali Linux** y **Ubuntu**, se siguen estos pasos:

```bash
sudo apt update
git clone https://github.com/micahflee/torbrowser-launcher.git
cd torbrowser-launcher
sudo apt install build-essential dh-python python3-all python3-stdeb python3-pyqt5 python3-gpg python3-requests python3-socks python3-packaging gnupg2 tor
./build_deb.sh
sudo dpkg -i deb_dist/torbrowser-launcher_*.deb
sudo apt update && sudo apt full-upgrade
```

En sistemas de la familia **Red Hat**, como **Fedora**, **CentOS** y **Rocky Linux**, se siguen estos pasos:

```bash
sudo yum check-update
git clone https://github.com/micahflee/torbrowser-launcher.git
cd torbrowser-launcher
sudo dnf install rpm-build python3-qt5 python3-gpg python3-requests python3-pysocks python3-packaging gnupg2 tor
./build_rpm.sh
sudo yum install dist/torbrowser-launcher-*.rpm
sudo yum update
```

Es posible que el paquete se actualice al actualizar el sistema. Esto no afecta al funcionamiento del navegador ni impide futuras actualizaciones. Una vez corregido el error, el navegador se puede iniciar desde la consola con `torbrowser-launcher` o desde un lanzador de aplicaciones como **rofi**.
![Corrección del error de descarga en el lanzador de Tor Browser](./solved.webp)

### Tor Browser instalado

![Instalación de Tor Browser completada](./installed.webp)

## Referencias

* Página oficial del proyecto [Tor](https://www.torproject.org/es/).
* Código fuente de **Tor** en [GitHub](https://github.com/torproject/tor).
* Código fuente de **Tor Browser** de **The Tor Project** en [GitHub](https://github.com/micahflee/torbrowser-launcher).
* Repositorio de **Tor Browser** (recomendado para **Linux**) en [GitHub](https://github.com/torproject/torbrowser-releases).
