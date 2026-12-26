---
title: 'Windows Exploit Suggester (Python 2) - Solución de errores'
description: 'Referencia histórica sobre el error de lectura de archivos XLSX con xlrd en Windows Exploit Suggester para Python 2.'
publishedAt: '2022-08-25'
obsolete: true
readTimeMinutes: 5
category: 'Errores'
tags: [Python2, pip2, Linux, Windows]
image: './thumbnail.svg'
featured: false
---

## ¿Qué es Windows Exploit Suggester?

Es una herramienta que compara los parches instalados en un sistema **Windows** con la base de datos de vulnerabilidades de **Microsoft** para identificar los que faltan. También informa al usuario si existen exploits públicos y módulos de **Metasploit** para los boletines correspondientes.

Esta herramienta está desarrollada en **Python 2** y se encuentra en el repositorio de **GitHub** de [AonCyberLabs](https://github.com/AonCyberLabs/Windows-Exploit-Suggester). Requiere versiones específicas de sus dependencias, aunque el repositorio no indica cuáles.

## Solución de errores

### Error 1 - Versión predeterminada de Python

**Python 3** introdujo varios cambios respecto a **Python 2**, entre ellos los nombres de algunas bibliotecas. La herramienta está escrita en **Python 2**. Si el intérprete predeterminado es **Python 3**, se produce un error al ejecutar `./windows-exploit-suggester.py`.
![Error al usar la versión predeterminada de Python](./error-1.webp)

El error se corrige en el *shebang*, la primera línea del script, que indica qué intérprete se utiliza. En `#!/usr/bin/env python` se agrega un `2` al final de `python`.
![Corrección de la versión de Python utilizada](./fix-1.webp)

### Error 2 - xlrd.biffh.XLRDError: Excel xlsx file; not supported

La herramienta requiere `pip2`. Para instalarlo, se siguen estos pasos:

```bash
sudo apt update
wget https://bootstrap.pypa.io/pip/2.7/get-pip.py
sudo python2 get-pip.py
```

Este error se debe a la versión de la biblioteca **xlrd**. Si se ejecuta `pip2 install xlrd`, se instala la última versión disponible.
![Error de lectura del archivo de Excel con xlrd](./error-2.webp)

La versión **1.2.0** y las anteriores son compatibles con esta herramienta, por lo que se recomienda ejecutar `pip2 install xlrd==1.2.0`.
![Corrección del error de lectura con xlrd](./fix-2.webp)

### Alternativas

Existe una versión para **Python 3** en el repositorio de GitHub de [Pwnistry](https://github.com/Pwnistry/Windows-Exploit-Suggester-python3). La versión de nueva generación de [bitsadmin](https://github.com/bitsadmin/wesng), también escrita en **Python 3**, se recomienda para evitar estos problemas. Se instala desde el código fuente o con `pip3 install wesng`.

## Referencias

* Artículo sobre [Windows Exploit Suggester](https://blog.gdssecurity.com/labs/2014/7/11/introducing-windows-exploit-suggester.html).
* [Repositorio de la herramienta para Python 2](https://github.com/AonCyberLabs/Windows-Exploit-Suggester).
* [Repositorio de la herramienta para Python 3](https://github.com/Pwnistry/Windows-Exploit-Suggester-python3).
* [Repositorio de la herramienta de nueva generación](https://github.com/bitsadmin/wesng).
* [Publicación original sobre la solución del problema](https://stackoverflow.com/questions/65254535/xlrd-biffh-xlrderror-excel-xlsx-file-not-supported).
* [Incidencia en la que se resuelve el problema](https://github.com/AonCyberLabs/Windows-Exploit-Suggester/issues/50).
