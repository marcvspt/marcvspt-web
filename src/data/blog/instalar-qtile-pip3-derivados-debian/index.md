---
title: 'Qtile - Instalación con pip3 y configuración'
description: 'Guía histórica de instalación de Qtile con pip3 en Debian y derivados. Incluye un ejemplo de escritorio personalizado con los dotfiles de Antonio Sarosi.'
publishedAt: '2022-08-18'
obsolete: true
readTimeMinutes: 5
category: 'Instalación'
tags: [Python3, pip3, Debian, Linux]
image: './customized.webp'
imageAlt: 'El escritorio de Qtile muestra los espacios de trabajo a la izquierda y los indicadores de red, fecha y hora a la derecha de la barra superior.'
thumbnail: './thumbnail.svg'
featured: false
---

## ¿Qué es Qtile?

Es un gestor de ventanas en mosaico, completo y flexible, escrito y configurado en **Python**. La flexibilidad de este lenguaje permite adaptarlo a las necesidades del usuario.

Es sencillo, pequeño y extensible. Permite programar y configurar diseños, widgets y comandos propios.

## Instalación

La página oficial de [Qtile](http://docs.qtile.org/en/stable/manual/install/index.html) muestra cómo instalar este gestor en diferentes distribuciones. Sin embargo, en sistemas como **Kali** o **Parrot**, el paquete no se encuentra en el repositorio a pesar de que ambos se basan en **Debian**.

Además, las instrucciones de instalación con `pip3` son poco claras. En este ejemplo, la instalación se realiza como superusuario (root).

```bash
sudo apt update
sudo apt install python3 python3-pip xserver-xorg xinit libpangocairo-1.0-0
sudo python3 -m pip install --upgrade pip
sudo pip3 install xcffib qtile psutil cairocffi
```

La documentación muestra cómo instalar este gestor con pip desde **PyPI** o desde el código fuente en **GitHub**. Sin embargo, la instalación no crea el archivo `qtile.desktop` en `/usr/share/xsessions`. Este archivo se puede crear manualmente.

```ini
[Desktop Entry]
Name=Qtile
Comment=Qtile Session
Exec=qtile start
Type=Application
Keywords=wm;tiling
```

También se puede descargar desde el repositorio oficial de [Qtile en GitHub](https://github.com/qtile/qtile/blob/master/resources/qtile.desktop).

```bash
cd /usr/share/xsessions
sudo wget https://raw.githubusercontent.com/qtile/qtile/master/resources/qtile.desktop
```

Se reinicia el sistema y se selecciona **Qtile** como gestor de ventanas.
![Escritorio tras instalar Qtile](./instaled.webp)

## Personalización

La configuración de este ejemplo adapta los *dotfiles* de **Qtile** de [Antonio Sarosi](https://antoniosarosi.com/) por su diseño y su paleta de colores. Se puede consultar más información sobre la configuración en su [repositorio](https://github.com/antoniosarosi/dotfiles/blob/master/.config/qtile/README.es.md).
![Escritorio de Qtile con la configuración personalizada](./customized.webp)

## Referencias

* Documentación oficial de [Qtile](http://docs.qtile.org/en/stable/).

## Apoyo

* Se puede apoyar el proyecto con una estrella en el repositorio de [Qtile en GitHub](https://github.com/qtile/qtile/).
* También se puede dar una estrella al repositorio de **dotfiles** de [Antonio Sarosi](https://github.com/antoniosarosi/dotfiles).
