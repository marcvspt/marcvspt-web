---
title: 'Certificado SSL autofirmado para Apache2 y Nginx'
description: 'El artículo explica cómo configurar un certificado SSL autofirmado para proteger un dominio y sus subdominios en Apache2 y Nginx.'
publishedAt: '2024-07-30'
readTimeMinutes: 34
category: 'Configuración'
tags: [HTTP, HTTPS, SSL, TLS, Web, Debian, Apache, Nginx, Linux]
image: './thumbnail.svg'
featured: true
---

## ¿Qué es SSL?

**SSL** (Secure Sockets Layer) es un protocolo de seguridad que crea un enlace cifrado entre un servidor y un cliente. Se usa para proteger la privacidad y la integridad de los datos que se transmiten por Internet y para autenticar a las partes. Su sucesor es **TLS** (Transport Layer Security).

### ¿Cómo funciona?

Una de las aplicaciones más comunes de este protocolo es la comunicación web entre un servidor y un cliente **HTTP**, como Firefox, Edge o Chrome. El proceso se resume en los siguientes pasos:

1. Un navegador o servidor intenta conectarse a un sitio web (es decir, un servidor web) protegido mediante **certificados SSL**.
2. El navegador o servidor solicita que el servidor web se identifique.
3. En respuesta, el servidor web envía al cliente una copia de su **certificado SSL**.
4. El navegador o servidor evalúa si el **certificado SSL** es confiable. En caso afirmativo, envía una señal al servidor web.
5. A continuación, el servidor web devuelve un reconocimiento firmado digitalmente para iniciar una sesión cifrada mediante **SSL**.
6. Los datos cifrados se comparten entre el navegador o servidor y el servidor web.

Las **URL** de los sitios web que usan **SSL** comienzan con **HTTPS** en lugar de **HTTP**. Esto indica que la conexión está cifrada. El navegador también puede mostrar un icono de candado en la barra de direcciones.

### Certificados SSL

Un **certificado SSL** es un certificado digital que autentica la identidad de un servidor y habilita una conexión cifrada. El certificado contiene información sobre la identidad del servidor, el algoritmo de cifrado que usa y la autoridad que lo emitió.

Para consultar los detalles de un certificado **SSL**, se puede hacer clic en el símbolo del candado de la barra de direcciones del navegador. Entre los datos que suelen incluir los certificados **SSL** se encuentran los siguientes:

* El nombre de dominio asociado al certificado emitido
* La persona, organización o dispositivo para el que se emitió
* La autoridad de certificación que lo emitió
* La firma digital de la autoridad de certificación
* Los subdominios asociados
* La fecha de emisión del certificado
* La fecha de vencimiento del certificado
* La clave pública (no se revela la clave privada)

#### Tipos

Los certificados **SSL** se clasifican según su nivel de validación y los dominios que cubren. Estos son los seis tipos principales:

* Certificados de validación extendida (**EV SSL**): son los certificados **SSL** que ofrecen el mayor nivel de confianza y seguridad.
* Certificados con validación de organización (**OV SSL**): ofrecen un nivel intermedio de validación.
* Certificados con validación de dominio (**DV SSL**): ofrecen el nivel más básico de validación.
* Certificados SSL **comodín**: son los certificados **SSL** que permiten proteger un dominio principal y todos sus subdominios con un solo certificado.
* Certificados SSL de varios dominios (**MDC**): son los certificados **SSL** que permiten proteger varios dominios diferentes con un solo certificado.
* Certificados de comunicaciones unificadas (**UCC**): son los certificados **SSL** que permiten proteger varios dominios y subdominios con un solo certificado.

#### ¿Cómo se obtiene un certificado?

Los certificados **SSL** se pueden obtener directamente de una autoridad de certificación (Certificate Authority o **CA**). Estas entidades emiten millones de certificados SSL cada año y cumplen una función fundamental en la autenticación de los sitios web.

Un certificado SSL puede ser gratuito o costar cientos de dólares. Una vez definido el tipo de certificado que se necesita, se pueden comparar las opciones de los distintos emisores.

Existen proyectos como [Let's Encrypt](https://letsencrypt.org/es/) que emiten certificados gratuitos. El objetivo de Let’s Encrypt y el protocolo ACME es hacer posible configurar un servidor HTTPS y permitir que este genere automáticamente un certificado válido para navegadores, sin ninguna intervención humana. Esto se logra ejecutando un agente de administración de certificados en el servidor web.

Otra opción son los [certificados autofirmados](https://www.entrust.com/es/resources/faq/what-is-a-self-signed-certificate). Si el navegador no reconoce al emisor como una entidad de confianza, muestra una advertencia antes de acceder al sitio.

## Certificado autofirmado para Apache2

En `/etc/hosts` se configura un dominio `.local` o uno con un dominio de nivel superior (`TLD`) no registrado para que apunte a la IP del servidor. En este ejemplo se usa `example-domain.local` con los subdominios `www.example-domain.local`, `db.example-domain.local` y `docker.example-domain.local`.

```text
127.0.0.1   localhost
127.0.1.1   debian

# The following lines are desirable for IPv6 capable hosts
::1     localhost ip6-localhost ip6-loopback
ff02::1 ip6-allnodes
ff02::2 ip6-allrouters

192.168.100.86  example-domain.local www.example-domain.local db.example-domain.local
```

Otra opción es agregar las entradas DNS en el router de la red para que el dominio y los subdominios apunten a la IP del servidor.

Se descargan Apache2 y OpenSSL.

```bash
sudo apt update
sudo apt install openssl apache2
```

Se crean los certificados.

```bash
sudo openssl req -x509 -nodes -days 730 -newkey rsa:2048 -keyout /etc/ssl/private/example-domain.local.key -out /etc/ssl/certs/example-domain.local.crt -subj "/CN=example-domain.local" -addext "subjectAltName = DNS:example-domain.local, DNS:www.example-domain.local, DNS:db.example.local"
```

Se configuran los parámetros **SSL**.

```bash
sudo nano /etc/apache2/conf-available/ssl-params.conf
```

CONTENIDO

```apache
SSLCipherSuite EECDH+AESGCM:EDH+AESGCM:AES256+EECDH:AES256+EDH
SSLProtocol All -SSLv2 -SSLv3 -TLSv1 -TLSv1.1
SSLHonorCipherOrder On
# Disable preloading HSTS for now.  You can use the commented out header line that includes
# the "preload" directive if you understand the implications.
# Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
Header always set X-Frame-Options DENY
Header always set X-Content-Type-Options nosniff
# Requires Apache >= 2.4
SSLCompression off
SSLUseStapling on
SSLStaplingCache "shmcb:logs/stapling-cache(150000)"
# Requires Apache >= 2.4.11
SSLSessionTickets Off
```

Se configura el servicio web **HTTPS** para usar el dominio.

```bash
sudo nano /etc/apache2/sites-available/default-ssl.conf
```

CONTENIDO

```apache
<IfModule mod_ssl.c>
    <VirtualHost _default_:443>
        ServerAdmin webmaster@localhost
        ServerName example-domain.local

        DocumentRoot /var/www/html

        ErrorLog ${APACHE_LOG_DIR}/error.log
        CustomLog ${APACHE_LOG_DIR}/access.log combined

        SSLEngine on

        SSLCertificateFile      /etc/ssl/certs/example-domain.local.crt
        SSLCertificateKeyFile /etc/ssl/private/example-domain.local.key

        <FilesMatch "\.(cgi|shtml|phtml|php)$">
            SSLOptions +StdEnvVars
        </FilesMatch>
        <Directory /usr/lib/cgi-bin>
            SSLOptions +StdEnvVars
        </Directory>
    </VirtualHost>
</IfModule>
```

Se modifica el archivo de configuración del host para redirigir el tráfico a **HTTPS**.

```bash
sudo nano /etc/apache2/sites-available/000-default.conf
```

CONTENIDO

```apache
<VirtualHost *:80>
    ServerAdmin webmaster@localhost

    DocumentRoot /var/www/html
    Redirect permanent "/" "https://example-domain.local/"

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined
</VirtualHost>
```

Se habilitan los módulos y la configuración SSL.

```bash
sudo a2enmod ssl
sudo a2enmod headers
sudo a2enconf ssl-params
```

Se habilita el host SSL.

```bash
sudo a2ensite default-ssl
```

Se verifica la configuración antes de reiniciar.

```bash
sudo apache2ctl configtest
###OUTPUT CORRECT
AH00558: apache2: Could not reliably determine the server's fully qualified domain name, using 127.0.1.1. Set the 'ServerName' directive globally to suppress this message
Syntax OK
```

Se reinicia el servidor.

```bash
sudo service apache2 restart
sudo systemctl restart apache2 #Mismo anterior
```

Advertencia de certificado autofirmado.
![Advertencia de certificado autofirmado en Apache2](./advertencia-certssl-apache2.webp)

Página web con **SSL**.
![Página web con SSL en Apache2](./webssl-apache2.webp)

Redirección de la **IP**.
![Redirección de la IP al dominio con SSL en Apache2](./redireccion-ip-apache2.webp)

### Alojamiento virtual

Para configurar otro host virtual, se puede crear un archivo de configuración adicional en Apache2.

```bash
sudo nano /etc/apache2/sites-available/db.example-domain.local.conf
```

CONTENIDO

```apache
<VirtualHost *:80>
    ServerName db.example-domain.local
    Redirect permanent "/" "https://db.example-domain.local/"
</VirtualHost>

<VirtualHost *:443>
    ServerName db.example-domain.local
    DocumentRoot /var/www/db/html

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined

    SSLEngine on
    SSLCertificateFile /etc/ssl/certs/example-domain.local.crt
    SSLCertificateKeyFile /etc/ssl/private/example-domain.local.key

    <FilesMatch "\.(cgi|shtml|phtml|php)$">
        SSLOptions +StdEnvVars
    </FilesMatch>
    <Directory /var/www/db/html>
        SSLOptions +StdEnvVars
        Options -Indexes +FollowSymLinks +MultiViews
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

Se habilita el host virtual.

```bash
sudo a2ensite db.example-domain.local.conf
```

Se verifica la configuración antes de reiniciar.

```bash
sudo apache2ctl configtest
###OUTPUT CORRECT
AH00558: apache2: Could not reliably determine the server's fully qualified domain name, using 127.0.1.1. Set the 'ServerName' directive globally to suppress this message
Syntax OK
```

Se reinicia el servidor.

```bash
sudo service apache2 restart
sudo systemctl restart apache2 #Mismo anterior
```

Ambos servicios coexisten en el mismo servidor.
![Subdominio configurado como host virtual en Apache2](./virtualhost-subdomain-apache2.webp)

### Dominio principal canónico para SEO (Apache2)

Se configura el servicio web HTTPS para usar el dominio.

```bash
sudo nano /etc/apache2/sites-available/default-ssl.conf
```

CONTENIDO

```apache
<IfModule mod_ssl.c>
    <VirtualHost _default_:443>
        ServerAdmin webmaster@localhost
        ServerName example-domain.local

        DocumentRoot /var/www/html

        ErrorLog ${APACHE_LOG_DIR}/error.log
        CustomLog ${APACHE_LOG_DIR}/access.log combined

        SSLEngine on

        SSLCertificateFile      /etc/ssl/certs/example-domain.local.crt
        SSLCertificateKeyFile /etc/ssl/private/example-domain.local.key

        <FilesMatch "\.(cgi|shtml|phtml|php)$">
            SSLOptions +StdEnvVars
        </FilesMatch>
        <Directory /usr/lib/cgi-bin>
            SSLOptions +StdEnvVars
        </Directory>

        RewriteEngine On
        RewriteCond %{HTTP_HOST} !^www\. [NC]
        RewriteRule ^(.*)$ https://www.%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
    </VirtualHost>
</IfModule>
```

Se habilita el módulo de reescritura con el siguiente comando:

```bash
sudo a2enmod rewrite
```

Se modifica el archivo de configuración del host para redirigir el tráfico a HTTPS.

```bash
sudo nano /etc/apache2/sites-available/000-default.conf
```

CONTENIDO

```apache
<VirtualHost *:80>
    ServerAdmin webmaster@localhost

    DocumentRoot /var/www/html
    Redirect permanent "/" "https://www.example-domain.local/"

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined
</VirtualHost>
```

Se habilita el host SSL.

```bash
sudo a2ensite default-ssl
```

Se verifica la configuración antes de reiniciar.

```bash
sudo apache2ctl configtest
###OUTPUT CORRECT
AH00558: apache2: Could not reliably determine the server's fully qualified domain name, using 127.0.1.1. Set the 'ServerName' directive globally to suppress this message
Syntax OK
```

Se reinicia el servidor.

```bash
sudo service apache2 restart
sudo systemctl restart apache2 #Mismo anterior
```

La redirección se aprecia en las cabeceras de la respuesta a una petición realizada con `curl`.
![Redirección del dominio raíz a www en Apache2](./redireccion-www-apache2.webp)

## Certificado autofirmado para Nginx

En `/etc/hosts` se configura un dominio `.local` o uno con un dominio de nivel superior (`TLD`) no registrado para que apunte a la IP del servidor. En este ejemplo se usa `example-domain.local` con los subdominios `www.example-domain.local`, `db.example-domain.local` y `docker.example-domain.local`.

```text
127.0.0.1   localhost
127.0.1.1debian

# The following lines are desirable for IPv6 capable hosts
::1     localhost ip6-localhost ip6-loopback
ff02::1 ip6-allnodes
ff02::2 ip6-allrouters

192.168.100.86  example-domain.local www.example-domain.local db.example-domain.local docker.example-domain.local
```

Otra opción es agregar las entradas DNS en el router de la red para que el dominio y los subdominios apunten a la IP del servidor.

Se descargan Nginx y OpenSSL.

```bash
sudo apt update
sudo apt install openssl nginx
```

Se crean los certificados.

```bash
sudo openssl req -x509 -nodes -days 730 -newkey rsa:2048 -keyout /etc/ssl/private/example-domain.local.key -out /etc/ssl/certs/example-domain.local.crt -subj "/CN=example-domain.local" -addext "subjectAltName = DNS:example-domain.local, DNS:www.example-domain.local, DNS:db.example.local, DNS:docker.example-domain.local"
```

Se configuran los parámetros SSL.

```bash
sudo nano /etc/nginx/snippets/example-domain.local.conf
```

CONTENIDO

```nginx
ssl_certificate /etc/ssl/certs/example-domain.local.crt;
ssl_certificate_key /etc/ssl/private/example-domain.local.key;

ssl_protocols TLSv1.2;
ssl_prefer_server_ciphers on;
ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-SHA384;
ssl_session_timeout 10m;
ssl_session_cache shared:SSL:10m;
ssl_session_tickets off;
ssl_stapling off;
ssl_stapling_verify off;
resolver 8.8.8.8 8.8.4.4 valid=300s;
resolver_timeout 5s;
add_header X-Frame-Options DENY;
add_header X-Content-Type-Options nosniff;
add_header X-XSS-Protection "1; mode=block";

ssl_ecdh_curve secp384r1;
```

Se configura el servicio web para usar HTTPS.

```bash
sudo nano /etc/nginx/sites-available/default
```

CONTENIDO

```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name example-domain.local;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name example-domain.local;

    include snippets/example-domain.local.conf;

    location / {
        root /var/www/html;
        index index.html index.htm index.nginx-debian.html;
        try_files $uri $uri/ =404;
    }
}
```

Se verifica la configuración antes de reiniciar.

```bash
sudo nginx -t
###OUTPUT CORRECT
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

Se reinicia el servidor.

```bash
sudo service nginx restart
sudo systemctl restart nginx #Mismo anterior
```

Advertencia de certificado autofirmado.
![Advertencia de certificado autofirmado en Nginx](./advertencia-certssl-nginx.webp)

Página web con **SSL**.
![Página web con SSL en Nginx](./webssl-nginx.webp)

Redirección de la **IP**.
![Redirección de la IP al dominio con SSL en Nginx](./redireccion-ip-nginx.webp)

### Alojamiento virtual

Para configurar otro host virtual, se puede crear un archivo de configuración adicional en Nginx.

```bash
sudo nano /etc/nginx/sites-available/db.example-domain.local
```

CONTENIDO

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name db.example-domain.local;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name db.example-domain.local;

    include snippets/example-domain.local.conf;

    location / {
        root /var/www/db/html;
        index index.html index.htm index.nginx-debian.html;
        try_files $uri $uri/ =404;
    }
}
```

Se crea un enlace simbólico de `sites-available` a `sites-enabled`.

```bash
sudo ln -s /etc/nginx/sites-available/db.example-domain.local /etc/nginx/sites-enabled/db.example-domain.local
```

Se verifica la configuración antes de reiniciar.

```bash
sudo nginx -t
###OUTPUT CORRECT
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

Se reinicia el servidor.

```bash
sudo service nginx restart
sudo systemctl restart nginx #Mismo anterior
```

Ambos servicios coexisten en el mismo servidor.
![Subdominio configurado como host virtual en Nginx](./virtualhost-subdomain-nginx.webp)

### Proxy inverso

Para configurar un proxy inverso, se puede crear un archivo de configuración adicional en Nginx.

```bash
sudo nano /etc/nginx/sites-available/docker.example-domain.local
```

CONTENIDO

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name docker.example-domain.local;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    include snippets/example-domain.local.conf;

    server_name docker.example-domain.local;
    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Port $server_port;
        proxy_set_header X-Forwarded-Server $host;
    }
}
```

Se crea un enlace simbólico de `sites-available` a `sites-enabled`.

```bash
sudo ln -s /etc/nginx/sites-available/docker.example-domain.local /etc/nginx/sites-enabled/docker.example-domain.local
```

Se verifica la configuración antes de reiniciar.

```bash
sudo nginx -t
###OUTPUT CORRECT
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

Se reinicia el servidor.

```bash
sudo service nginx restart
sudo systemctl restart nginx #Mismo anterior
```

Servicio web en **Docker**.
![Servicio web de Flask en un contenedor de Docker](./web-docker.webp)

Servicio web en **Docker** a través de **Nginx**.
![Servicio web de Flask en Docker a través de un proxy inverso de Nginx](./revproxy-nginx.webp)

### Dominio principal canónico para SEO (Nginx)

Se puede configurar un dominio canónico para mejorar el **SEO**.

```bash
sudo nano /etc/nginx/sites-available/default
```

CONTENIDO

```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name example-domain.local;
    return 301 $scheme://www.example-domain.local$request_uri;
}

server {
    listen 80;
    listen [::]:80;
    server_name www.example-domain.local;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name example-domain.local;

    include snippets/example-domain.local.conf;

    return 301 $scheme://www.example-domain.local$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name www.example-domain.local;

    include snippets/example-domain.local.conf;

    location / {
        root /var/www/html;
        index index.html index.htm index.nginx-debian.html;
        try_files $uri $uri/ =404;
    }
}
```

Se verifica la configuración antes de reiniciar.

```bash
sudo nginx -t
###OUTPUT CORRECT
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

Se reinicia el servidor.

```bash
sudo service nginx restart
sudo systemctl restart nginx #Mismo anterior
```

La redirección se aprecia en las cabeceras de la respuesta a una petición realizada con `curl`.
![Redirección del dominio raíz a www en Nginx](./redireccion-www-nginx.webp)

## Certificado oficial en un servidor con contenedores

Este repositorio de [GitHub](https://github.com/marcvspt/revproxy-docker) explica cómo desplegar varios sitios web con **Docker** y **SSL** mediante **Certbot**. El proxy inverso, los servicios web y **Certbot** se ejecutan en contenedores.

Para una aplicación de Astro en contenedores, la [guía de despliegue con Dokploy](/blog/desplegar-proyecto-astro-dokploy/) detalla cómo se asocian el dominio y el puerto del servicio en SSR y SSG.

## Referencias

* [¿Qué es un certificado SSL?](https://latam.kaspersky.com/resource-center/definitions/what-is-a-ssl-certificate)
* [¿Qué es un certificado autofirmado?](https://www.entrust.com/es/resources/faq/what-is-a-self-signed-certificate)
* [Let's Encrypt](https://letsencrypt.org/es/)
* [¿Cómo crear un certificado SSL autofirmado para Apache2?](https://www.digitalocean.com/community/tutorials/how-to-create-a-self-signed-ssl-certificate-for-apache-in-ubuntu-18-04-es)
* [¿Cómo crear un certificado SSL autofirmado para Nginx?](https://www.digitalocean.com/community/tutorials/how-to-create-a-self-signed-ssl-certificate-for-nginx-in-ubuntu-16-04)
* [HTTPS en Nginx](https://techexpert.tips/es/nginx-es/habilitar-https-en-nginx/)
* [HTTP en Nginx certbot Docker](https://mindsers.blog/post/https-using-nginx-certbot-docker/)
