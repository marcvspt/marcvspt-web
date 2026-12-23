---
title: '(Obsoleto) Instalación de LibreWolf en Parrot OS y derivados de Debian'
description: 'El artículo explica cómo instalar LibreWolf desde su repositorio oficial y corregir la detección del nombre de la distribución en Parrot OS y derivados de Debian.'
publishedAt: '2023-05-03'
readTimeMinutes: 7
category: 'Instalación'
tags: [Web, Debian, Linux]
image: './librewolf.webp'
featured: false
---

## ¿Qué es LibreWolf?

Es un navegador web de código abierto y privado que se basa en el proyecto **Firefox**. Su objetivo es proporcionar una experiencia de navegación en línea segura y privada sin comprometer la usabilidad y la funcionalidad.

El código fuente completo del navegador **LibreWolf** está disponible públicamente, lo que significa que cualquier persona puede revisarlo y hacer contribuciones para mejorarlo.

### ¿Por qué usar LibreWolf?

LibreWolf se centra en la privacidad y la seguridad al bloquear el seguimiento en línea, la recopilación de datos y las cookies de terceros. También cuenta con funciones adicionales para proteger la privacidad del usuario, como la navegación en modo privado y el uso de DNS seguros.

Algunos usuarios perciben que **LibreWolf** es más rápido que **Firefox**, aunque, en teoría, ambos consumen los mismos recursos.

## Instalación mediante el repositorio oficial

En **Parrot OS**, **Kali Linux** y otras distribuciones basadas en Debian, **LibreWolf** no se encuentra en los repositorios predeterminados del sistema tras la instalación.
![Debian no encuentra el repositorio de LibreWolf](./not-found.webp)

### Método 1

La página oficial del navegador incluye instrucciones de instalación para distribuciones basadas en **Debian** y **Ubuntu**. Sin embargo, el método oficial presenta problemas al identificar el nombre en clave (*codename*) de **Parrot OS** y **Kali Linux**. En su lugar, utiliza por defecto uno de **Ubuntu**, lo que puede provocar problemas de compatibilidad.

```bash
sudo apt update && sudo apt install -y wget gnupg lsb-release apt-transport-https ca-certificates

distro=$(if echo " una vanessa focal jammy bullseye vera uma" | grep -q " $(lsb_release -sc) "; then echo $(lsb_release -sc); else echo focal; fi)

wget -O- https://deb.librewolf.net/keyring.gpg | sudo gpg --dearmor -o /usr/share/keyrings/librewolf.gpg

sudo tee /etc/apt/sources.list.d/librewolf.sources << EOF > /dev/null
Types: deb
URIs: https://deb.librewolf.net
Suites: $distro
Components: main
Architectures: amd64
Signed-By: /usr/share/keyrings/librewolf.gpg
EOF

sudo apt update
sudo apt install librewolf -y
```

#### Solución al problema con el nombre en clave

La línea que identifica el nombre en clave de la distribución no detecta `ara`, el de la versión de **Parrot OS** de este ejemplo. El valor de la variable `$distro` se utiliza en el campo `Suites` del archivo `/etc/apt/sources.list.d/librewolf.sources`.

```bash
distro=$(if echo " una vanessa focal jammy bullseye vera uma" | grep -q " $(lsb_release -sc) "; then echo $(lsb_release -sc); else echo focal; fi)
```

La salida del comando asigna a `$distro` el valor **focal**, el nombre en clave de una versión de **Ubuntu**. Para evitar problemas de compatibilidad con **LibreWolf**, en este ejemplo se utiliza el nombre en clave de la versión de **Debian** correspondiente, `bullseye`.

```bash
sudo apt update && sudo apt install -y wget gnupg lsb-release apt-transport-https ca-certificates

wget -O- https://deb.librewolf.net/keyring.gpg | sudo gpg --dearmor -o /usr/share/keyrings/librewolf.gpg

sudo tee /etc/apt/sources.list.d/librewolf.sources << EOF > /dev/null
Types: deb
URIs: https://deb.librewolf.net
Suites: bullseye
Components: main
Architectures: amd64
Signed-By: /usr/share/keyrings/librewolf.gpg
EOF

sudo apt update
sudo apt install librewolf -y
```

La variable `$distro` ya no es necesaria porque el nombre en clave se indica directamente en el campo `Suites`.
![Repositorio de LibreWolf disponible en Debian](./search-found.webp)

Para verificar el nombre en clave, se puede consultar la URL del campo [*URIs*](https://deb.librewolf.net/dists/).
![Nombre de la distribución en la URL del repositorio de LibreWolf](./url-dist.webp)

### Método 2

También es posible descargar el paquete **.deb** de la página oficial de [**openSUSE**](https://download.opensuse.org/repositories/home:/bgstack15:/aftermozilla/Debian_Unstable/amd64/) e instalarlo manualmente. El ejemplo original de actualización (`sudo apt -y uptade && sudo apt -y full-upgrade`) contiene una errata en `update`. Si el repositorio no figura en las listas de `apt`, el paquete no se actualizará por esa vía.

### LibreWolf instalado

![LibreWolf instalado](./installed.webp)

## Referencias

* Página oficial del proyecto [LibreWolf](https://librewolf.net/#what-is-librewolf).
* Código fuente en [GitLab](https://gitlab.com/librewolf-community/browser).
* Instalación en distribuciones basadas en [Debian](https://librewolf.net/installation/debian/).
