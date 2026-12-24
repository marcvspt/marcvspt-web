---
title: 'Análisis forense de una imagen VMEM'
description: 'Se captura la memoria en Windows y Linux y se analiza una imagen VMEM con Volatility 2 para identificar el perfil de Windows y detectar procesos ocultos.'
publishedAt: '2024-09-19'
readTimeMinutes: 7
category: 'Forense'
tags: [Memoria, Python, Volatility, VMEM, Linux, Windows]
image: './vmem.webp'
thumbnail: './thumbnail.svg'
---

## ¿Qué es una VMEM?

Una **imagen de memoria volátil (VMEM)** es una copia de la **memoria RAM** de un sistema informático en un momento determinado. La **RAM** es volátil, lo que significa que su contenido se pierde cuando el sistema se apaga o se reinicia. Por lo tanto, la imagen se debe crear mientras el sistema está en funcionamiento.

## ¿Cómo se obtiene una VMEM?

Las imágenes de memoria se pueden obtener con herramientas especializadas. Estas crean una copia bit a bit de la **memoria RAM** del sistema y la almacenan en un archivo en disco.

Una copia bit a bit reproduce todos los bits del original. En este caso, abarca la **memoria RAM** en su totalidad, incluso las áreas que no están en uso.

### Sistemas Windows

Captura con **DumpIt** desde la línea de comandos:

```powershell
DumpIt.exe -o <imagenvmem.raw/vmem>
```

Captura con **FTK Imager**:

1. Se abre **FTK Imager** y se selecciona `File > Capture Memory`.
    ![Opción de captura de memoria en FTK Imager](./ftk1.webp)
2. Se eligen la ubicación de destino y el nombre del archivo.
    ![Selección del archivo de destino en FTK Imager](./ftk2.webp)
3. Se hace clic en **Capture Memory** y se espera a que termine la captura.
    ![Volcado de memoria en FTK Imager](./ftk3.webp)

### Sistemas Linux

Captura con **LiME**:

```bash
sudo insmod ./lime.ko "path=memory.lime format=lime"
```

Captura con el comando `dd` (no recomendada):

```bash
sudo dd if=/dev/mem of=/dev/sdb
```

## Análisis de la VMEM

Se pueden usar las versiones 2 y 3 de **Volatility**. El siguiente comando muestra información general del sistema a partir de una imagen de **Linux** con la versión 3:

```bash
python3 vol.py -f ../memory.lime banners.Banners
```

Para obtener esa información de una imagen de **Windows** con la versión 2, se usa el siguiente comando:

```powershell
volatility.exe -f ./memory.raw imageinfo
```

La imagen **VMEM** creada anteriormente en **Windows** con **FTK Imager** también se puede analizar con la versión 3:
![Opciones de uso de Volatility 3](./volatility3.webp)

### Ejemplo 1: identificación del perfil de una imagen de Windows con Volatility 2

```powershell
volatility.exe -f ./memory.raw imageinfo
```

El complemento `imageinfo` enumera las propiedades generales de la imagen, entre ellas los posibles perfiles y arquitecturas:
![Perfiles sugeridos por imageinfo en Volatility 2](./volatility2-imageinfo.webp)

### Ejemplo 2: detección de procesos ocultos en Windows con Volatility 2

```powershell
volatility.exe -f ./memory.raw --profile=Win7SP1x64 psxview
```

El complemento `psxview` compara distintas listas de procesos de la imagen **VMEM**. Un valor de `False` en las columnas `pslist` y `psscan` puede indicar que el proceso está oculto:
![Comparación de procesos con psxview en Volatility 2](./volatility2-psxview.webp)

## Herramientas

Descargar **DumpIt** (no hay una fuente oficial):

* [https://github.com/thimbleweed/All-In-USB/blob/master/utilities/DumpIt/DumpIt.exe](https://github.com/thimbleweed/All-In-USB/blob/master/utilities/DumpIt/DumpIt.exe)
* [https://www.downloadcrew.com/article/23854/dumpit](https://www.downloadcrew.com/article/23854/dumpit)

Descargar **FTK Imager**:

* [https://www.exterro.com/ftk-imager](https://www.exterro.com/ftk-imager)

Descargar **LiME**:

* [https://github.com/504ensicsLabs/LiME](https://github.com/504ensicsLabs/LiME)

Descargar **Volatility 2 y 3**:

* [https://www.volatilityfoundation.org/releases](https://www.volatilityfoundation.org/releases)
