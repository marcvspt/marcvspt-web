// Textos del sitio en español. El contenido y frontmatter del Markdown quedan fuera.
// Las URL, identificadores y valores técnicos viven en site.ts, navigation.ts, links.ts y profile.ts.
export const TEXTS_GENERAL = {
    "site": {
        "pageTitle": (name: string, title: string) => `${title} | ${name}`,
        "name": "Marcvs Pt",
        "description": "Comparto tutoriales de ciberseguridad, redes y Linux, análisis forense y notas de mis laboratorios y proyectos personales.",
        "skipToContent": "Saltar al contenido principal"
    },
    "pages": {
        "Home": {
            "label": "Inicio",
            "title": "Blog de ciberseguridad, redes y Linux"
        },
        "Blog": {
            "label": "Blog",
            "title": "Artículos y laboratorios de ciberseguridad",
            "description": "Busca guías de configuración, análisis forense y seguridad web. Filtra los artículos por categoría y ordénalos por fecha o tiempo de lectura."
        },
        "Legal": {
            "label": "Información legal",
            "title": "Información legal",
            "description": "Términos de uso del blog, privacidad de la navegación y del correo, cookies y almacenamiento local en Marcvs Pt."
        },
        "About": {
            "label": "Sobre mí",
            "title": "Sobre mí y mi experiencia en ciberseguridad",
            "description": "Soy Marco, especialista en ciberseguridad. Conoce mi trayectoria en redes, inteligencia de amenazas, respuesta a incidentes y pentesting web."
        }
    },
    "legal": {
        "terms": "Términos y condiciones",
        "privacy": "Aviso de privacidad",
        "cookies": "Cookies y almacenamiento local",
        "intro": "Aquí se explica cómo usar las guías, qué datos se tratan al visitar el blog o escribir por correo y qué puede quedar en el navegador.",
        "review": "Última revisión editorial",
        "operator": "Titular del sitio y responsable del tratamiento",
        "controllerName": "Marco (Marcvs Pt)",
        "index": "Índice de información legal",
        "back": "Volver al índice",
        "searchNotice": "La búsqueda queda en la URL. Evita incluir datos personales.",
        "mailNotice": "El contacto se realiza por correo externo. Solo se recibe el mensaje si lo envías.",
        "scope": "Objeto y alcance",
        "guides": "El sitio personal y su canal RSS ofrecen artículos y laboratorios educativos de ciberseguridad, redes y Linux. La lectura es gratuita y no requiere cuenta. Los enlaces de apoyo llevan a plataformas con sus propias condiciones. El blog no procesa pagos.",
        "use": "Condiciones de uso",
        "authorization": "Las pruebas de seguridad solo deben realizarse en sistemas propios o con autorización expresa, dentro del alcance acordado. La publicación de una guía no autoriza a probar este sitio ni sistemas de terceros.",
        "content": "Contenidos y propiedad intelectual",
        "license": "El código del proyecto se distribuye bajo la",
        "attribution": "Esa licencia regula el uso y la distribución del código. Consultar el sitio no exige aceptarla. Al reutilizar textos, imágenes o ejemplos, comprueba la licencia de cada material, conserva los avisos y cita la autoría y la fuente. Los recursos de terceros mantienen sus propias condiciones. Si la licencia o la ley no permiten el uso previsto, solicita permiso al titular.",
        "availability": "Disponibilidad y responsabilidad",
        "limits": "El sitio puede sufrir interrupciones y las versiones descritas pueden cambiar. Antes de aplicar una guía conviene comprobar la configuración en un entorno aislado y guardar una copia de seguridad. Estas condiciones respetan los derechos y responsabilidades que la ley establece de forma imperativa.",
        "changes": "Cambios y contacto",
        "updates": "Los cambios se publican en esta página con la fecha de revisión. Para comunicar errores, consultar permisos o plantear dudas, utiliza el correo del titular.",
        "controller": "Responsable y contacto",
        "contact": "El titular identificado al principio de esta página atiende las consultas de privacidad y las solicitudes de derechos por correo.",
        "basis": "Datos, finalidades y bases jurídicas",
        "hosting": "Al abrir una página, una imagen o el RSS, el navegador o lector envía la IP de conexión, la URL y cabeceras como el tipo de navegador a Cloudflare. Netlify recibe las solicitudes que el proxy reenvía. Sin los datos de conexión y el recurso solicitado no se puede entregar la respuesta. Leer el RSS no crea una lista de suscriptores en el blog.",
        "security": "Para detectar abusos, mitigar ataques y diagnosticar errores, Cloudflare y Netlify pueden registrar esos datos, la hora y el resultado de la petición. El cortafuegos y los controles automáticos pueden pedir una verificación o bloquear el acceso. Sin superar una comprobación exigida, la solicitud puede fallar.",
        "search": "El catálogo filtra en el navegador sin enviar cada pulsación. Es opcional. La consulta y los filtros quedan en la URL y pueden llegar a los registros anteriores al recargar o abrir el enlace. Quien reciba la URL también podrá leerlos. Sin filtros se puede explorar todo el catálogo.",
        "messages": "El enlace de correo abre una aplicación externa. Si envías una consulta, el titular recibe en Gmail (Google) tu dirección, el nombre que muestre tu cuenta, el mensaje y los adjuntos para responder y dar seguimiento. El contacto es voluntario. Sin dirección de respuesta y una descripción de la consulta no es posible atenderla por correo. Evita adjuntos innecesarios.",
        "interests": "Cuando se aplica el Reglamento General de Protección de Datos (RGPD), el interés legítimo del artículo 6.1.f consiste en entregar el contenido solicitado, mantener el sitio disponible frente a ataques y fallos y responder a las consultas iniciadas por quien escribe. Solo procede si el tratamiento es necesario y no prevalecen los derechos y libertades de la persona.",
        "requestsBasis": "Para atender solicitudes de derechos se usan el contacto, la petición y, cuando sea necesario, la acreditación de identidad que aporte el solicitante. Sin poder verificar la identidad no se pueden revelar datos personales. Cuando el RGPD obliga a atender la solicitud, la base es el cumplimiento de esa obligación (artículo 6.1.c).",
        "transfers": "Destinatarios y transferencias",
        "providers": "Cloudflare y Netlify intervienen en la entrega y protección del sitio. Google gestiona el buzón del titular, incluidas las solicitudes de derechos. Pueden tratar datos fuera del Espacio Económico Europeo, incluido Estados Unidos. Según el destinatario y el servicio, pueden aplicarse una decisión de adecuación o cláusulas contractuales tipo con medidas complementarias. Para conocer el destino concreto y pedir copia de las garantías aplicables, escribe al titular.",
        "cloudflare": "Acuerdo de tratamiento de Cloudflare",
        "netlify": "Acuerdo de tratamiento de Netlify (PDF en inglés)",
        "google": "Marcos de transferencia de Google",
        "external": "Al seguir enlaces externos, el destino recibe la solicitud y aplica sus políticas. Al compartir, X recibe la URL y el título, Facebook y LinkedIn reciben la URL y la opción del sistema ofrece el título y la URL a la aplicación elegida.",
        "retention": "Conservación",
        "periods": "La duración de los registros de acceso, errores y seguridad depende del evento, del plan y de la configuración de cada proveedor. Las consultas se conservan mientras se resuelven y se da seguimiento. Para las solicitudes de derechos y posibles reclamaciones se conserva solo lo necesario para acreditar la respuesta o atender la reclamación durante los plazos legales aplicables.",
        "rights": "Derechos y reclamaciones",
        "requests": "Escribe al correo del titular e indica tu nombre, un medio de respuesta, los datos afectados y qué solicitas. Para corregirlos, indica el cambio y aporta su justificación. Si hay dudas sobre tu identidad o representación, se podrá pedir la acreditación necesaria.",
        "gdpr": "Si se aplica el RGPD, puedes acceder a tus datos, rectificarlos, pedir su supresión o limitar su uso. Puedes oponerte por tu situación particular al tratamiento basado en interés legítimo. La portabilidad permite recibir y transmitir los datos aportados cuando el tratamiento automatizado se funda en consentimiento o contrato. Si diste consentimiento, puedes retirarlo sin afectar al uso lícito anterior.",
        "deadlines": "Con el RGPD, el plazo de respuesta es de un mes desde la recepción. Por complejidad o número de solicitudes puede ampliarse otros dos meses, con aviso motivado en el primero. Puedes reclamar ante la autoridad de protección de datos de tu residencia habitual, lugar de trabajo o lugar de la posible infracción.",
        "mexico": "Si se aplica la ley federal mexicana de protección de datos en posesión de particulares, puedes solicitar acceso, rectificación, cancelación u oposición (ARCO) y pedir la revocación del consentimiento cuando corresponda. La solicitud ARCO requiere acreditar tu identidad o representación. La decisión se comunica en un máximo de 20 días hábiles desde la recepción y, si procede, se ejecuta dentro de los 15 días hábiles siguientes a su comunicación. Cada plazo puede ampliarse una vez por igual periodo con justificación. Puedes solicitar protección de derechos ante la Secretaría Anticorrupción y Buen Gobierno.",
        "automation": "Decisiones automatizadas",
        "decisions": "El blog no elabora perfiles de lectores ni adopta decisiones automatizadas con efectos jurídicos o similares significativos. Los filtros de seguridad pueden evaluar señales de tráfico automatizado. Si impiden el acceso, comunica la ruta y la hora aproximada al titular para solicitar una revisión.",
        "usage": "Qué utilizamos",
        "storage": "El código propio del sitio no crea cookies ni usa localStorage o sessionStorage. El historial de navegación y el portapapeles pertenecen al navegador o al sistema. Los registros de servidor son independientes de estos datos. Una petición a otro servicio puede transmitir información aunque no deje cookies.",
        "inventory": "Inventario",
        "observations": "El 30 de diciembre de 2026 se revisaron ocho respuestas del sitio público. Ni el inicio, el perfil, el catálogo, el artículo consultado, esta página, el RSS, robots ni el índice del sitemap enviaron una cabecera Set-Cookie. Es una muestra sin ejecutar JavaScript. No cubre todos los navegadores, regiones ni desafíos de seguridad.",
        "entries": [
            ["Historial del navegador", "En este sitio, al filtrar el catálogo se actualizan q, category, sort, view y page en la URL para recuperar o compartir la selección. Es una función de navegación. Dura hasta que el navegador descarte la entrada o borres el historial. Restablece los filtros antes de compartir."],
            ["Caché HTTP del navegador", "Al descargar archivos del sitio, el navegador puede guardar copias para evitar repetir la transmisión. Los recursos con nombre versionado de la carpeta /_astro/ y la fuente Inter pueden reutilizarse durante un año. Puedes borrar los archivos en caché en los ajustes del navegador."],
            ["Posiciones de lectura de la versión anterior", "El enrutador de Astro podía guardar en sessionStorage claves que empezaban por astro:scroll-positions: al ocultarse el documento para restaurar el desplazamiento. En pestañas antiguas pueden quedar hasta cerrar la pestaña o borrar los datos del sitio."],
            ["Portapapeles del sistema", "Al pulsar Copiar en un artículo se escribe el código o enlace elegido para poder pegarlo. Esta función local dura hasta que se sustituya o borre la copia. Si el sistema conserva un historial o sincroniza copias, se gestiona en sus ajustes."],
            ["Informes de errores de red de Cloudflare", "En el dominio público se observó una política NEL con una vigencia de siete días desde su recepción. Los navegadores compatibles pueden guardar la política y enviar a Cloudflare (a.nel.cloudflare.com) datos de diagnóstico de fallos, como la URL y el tipo de error. Cloudflare indica que descarta la IP al terminar de procesar el informe. Se puede borrar el estado de red según el navegador o dejar que caduque sin volver a visitar el sitio."],
            ["Medición de rendimiento de Cloudflare", "La muestra pública incluía una referencia a static.cloudflareinsights.com para medir tiempos de carga. Si se ejecuta, puede enviar la ruta, la referencia y métricas de carga a Cloudflare. El panel permite consultar los seis meses anteriores. No se comprobó su ejecución ni una clave persistente asociada. El navegador permite bloquear ese script externo."],
            ["Posibles cookies de seguridad de Cloudflare", "En el dominio protegido, cf_clearance puede acreditar que se superó un desafío y evitar repetirlo. El periodo predeterminado para ese uso es de 30 minutos, configurable. Si está activa la protección contra bots, __cf_bm puede ayudar a distinguir tráfico automatizado y caduca tras 30 minutos de inactividad. Ninguna de las dos se observó en la muestra."]
        ],
        "preferences": "Cómo gestionar tus preferencias",
        "blocking": "Puedes borrar o bloquear las cookies y los datos del sitio desde el navegador. Si bloqueas una cookie de verificación, el desafío puede repetirse o impedir el acceso. Para eliminar búsquedas anteriores, borra también las entradas del historial. El blog no ofrece opciones de publicidad o medición que debas activar para leerlo.",
        "cookieLink": "Consultar las cookies documentadas por Cloudflare"
    },
    "notFound": {
        "code": "404",
        "title": "Página no encontrada",
        "description": "Es posible que el enlace haya cambiado o que la dirección esté mal escrita.",
        "backHome": "Volver al inicio"
    },
    "social": {
        "linkedin": {
            "name": "LinkedIn"
        },
        "github": {
            "name": "GitHub"
        },
        "hackthebox": {
            "name": "HackTheBox"
        },
        "twitter": {
            "name": "X/Twitter"
        },
        "contact": {
            "name": "Contáctame"
        }
    },
    "resources": {
        "cyberThreat": {
            "name": "CyberThreat AI (CTAI)"
        },
        "oprp": {
            "name": "Open Personal Resource Planning (OPRP)"
        },
        "hackTricks": {
            "name": "HackTricks"
        }
    },
    "skills": {
        "firewall": {
            "name": "Firewall"
        },
        "wafSeg": {
            "name": "WAF/SEG"
        },
        "linux": {
            "name": "Linux"
        },
        "windows": {
            "name": "Windows"
        },
        "endpoint": {
            "name": "Endpoint Security (AV/EDR/XDR)"
        },
        "pentesting": {
            "name": "Pentesting Web"
        },
        "siem": {
            "name": "SIEM"
        },
        "wireshark": {
            "name": "Wireshark/tcpdump"
        },
        "forensics": {
            "name": "Forense"
        },
        "bash": {
            "name": "Bash"
        },
        "powershell": {
            "name": "PowerShell"
        }
    },
    "experience": {
        "gobierno": {
            "occupation": "Líder de ciberseguridad",
            "description": "Dirijo proyectos de seguridad para redes, servidores y estaciones de trabajo. Coordino la respuesta a incidentes y planifico pruebas de penetración en redes y aplicaciones web.",
            "time": "Ene 2026 – Actualidad",
            "company": "Municipio de Mérida"
        },
        "coordinacion": {
            "occupation": "Coordinador de ciberseguridad",
            "description": "Administré firewalls y conexiones VPN. Analicé alertas de red y de equipos para investigar incidentes y aplicar medidas de remediación.",
            "time": "Nov 2023 – Dic 2025",
            "company": "Municipio de Mérida"
        },
        "rooms31": {
            "occupation": "Practicante de pentesting",
            "description": "Evalué dos API y dos interfaces web en modalidad de caja gris. Clasifiqué las vulnerabilidades con CVSS y documenté pruebas de concepto y recomendaciones para corregirlas.",
            "time": "Ene 2023 – Abr 2023",
            "company": "31 Rooms"
        },
        "conexionesTI": {
            "occupation": "Practicante de redes inalámbricas",
            "description": "Instalé y alineé antenas de 5 GHz para enlaces punto a punto y punto a multipunto. Ajusté las frecuencias para reducir interferencias y atendí problemas de señal.",
            "time": "May 2021 – Ago 2021",
            "company": "ConexionesTI"
        }
    },
    "home": {
        "description": "Tutoriales y notas de campo sobre seguridad web, redes, Linux y análisis forense.",
        "explore": "Explorar artículos",
        "title": "Blog de ciberseguridad",
        "posts": {
            "viewAll": "Ver todos los artículos",
            "featured": "Artículos destacados",
            "recent": "Artículos recientes"
        }
    },
    "header": {
        "menu": "Menú de navegación",
        "adventsec": "AdventSec",
        "support": "Apóyame",
        "buyMeACoffee": "Buy Me a Coffee",
        "githubSponsors": "GitHub Sponsors"
    },
    "footer": {
        "licenseIntro": "Este proyecto está licenciado bajo los términos de la",
        "licenseName": "GNU General Public License v3.0",
        "resources": "Recursos externos",
        "quickLinks": "Enlaces rápidos"
    },
    "post": {
        "draft": "Borrador",
        "scheduled": "Programado",
        "plannedDate": "Fecha prevista:",
        "obsolete": "Guía obsoleta",
        "obsoleteTitle": (title: string) => `(Obsoleto) ${title}`,
        "warning": "Esta guía se conserva como referencia histórica. Los pasos pueden haber dejado de funcionar.",
        "table": "Tabla del artículo",
        "contents": "En este artículo",
        "backToContents": "Volver al índice",
        "related": "Artículos relacionados",
        "older": "Anterior",
        "newer": "Siguiente",
        "expand": (alt: string) => `Ampliar imagen. ${alt}`,
        "expandLabel": "Ampliar imagen",
        "close": "Cerrar imagen",
        "zoom": "Ampliar al doble",
        "fit": "Ajustar a pantalla",
        "original": "Abrir imagen en otra pestaña",
        "copyCode": "Copiar código",
        "codeCopied": "Código copiado",
        "codeError": "No se pudo copiar. Selecciona el código manualmente.",
        "permalink": (heading: string) => `Enlace a ${heading}`,
        "shareNative": "Compartir",
        "shareX": "X",
        "shareFacebook": "Facebook",
        "shareOn": (network: string) => `Compartir en ${network} (se abre en otra pestaña)`,
        "shareFailed": "No se pudo compartir. Prueba a copiar el enlace.",
        "readTime": (minutes: number) => `${minutes} min`,
        "featured": "Destacado",
        "share": "Compartir este artículo",
        "back": "Volver al blog",
        "copyLink": "Copiar enlace",
        "updated": "Actualizado:",
        "published": "Publicado:",
        "breadcrumb": "Ruta de navegación",
        "copied": "Enlace copiado",
        "copyFailed": "No se pudo copiar el enlace. Puedes copiarlo desde la barra de direcciones.",
    },
    "blog": {
        "buildSummary": (published: number, scheduled: number, drafts: number, next?: string) =>
            `[blog] Publicados ${published} · Programados ${scheduled} · Borradores ${drafts}` +
            (next ? ` · Próxima fecha ${next} (UTC)` : ''),
        "archives": "Explorar por tema",
        "archiveTitle": (category: string) => `Artículos de ${category}`,
        "archiveDescription": (category: string) => `Guías, análisis y notas de laboratorio sobre ${category} en el blog de Marcvs Pt.`,
        "more": "Mostrar más artículos",
        "reset": "Limpiar filtros",
        "rss": "Suscribirse por RSS",
        "description": "Guías y laboratorios de ciberseguridad, redes y Linux.",
        "empty": {
            "description": "Prueba con otra palabra o limpia los filtros.",
            "title": "No se encontraron artículos"
        },
        "search": {
            "placeholder": "Buscar artículos...",
            "label": "Buscar artículos",
            "resultCount": (count: number) => count === 1 ? "1 artículo encontrado" : `${count} artículos encontrados`
        },
        "view": {
            "grid": "Vista en cuadrícula",
            "list": "Vista en lista",
            "label": "Vista:"
        },
        "sort": {
            "shortest": "Lectura rápida",
            "newest": "Más recientes",
            "longest": "Lectura larga",
            "label": "Ordenar por:",
            "oldest": "Más antiguos",
            "titleAscending": "Título A-Z",
            "titleDescending": "Título Z-A"
        },
        "stats": {
            "summary": (categories: number, minutes: number) => `Catálogo: ${categories} categorías · ${minutes} min de lectura en promedio`
        },
        "categories": "Filtrar por categoría",
        "all": "Todos",
        "title": "Blog de ciberseguridad"
    },
    "about": {
        "story": {
            "introduction": "¡Hola! Soy Marco, especialista en ciberseguridad. Actualmente coordino la ciberseguridad de los servicios digitales de un organismo gubernamental. Mi trabajo abarca desde la identificación hasta la mitigación de riesgos de seguridad informática a través de pruebas de penetración, hardenizado de servidores y dispositivos de red, implementación de medidas de seguridad, respuesta ante incidentes y concientización con el objetivo de proteger los activos de información.",
            "blog": "Escribo este blog para compartir lo que aprendo en mi trabajo y en mis laboratorios. Espero que estos tutoriales y notas sobre ciberseguridad les sirvan a estudiantes y profesionales en su día a día.",
            "specialization": "Me especializo en pentesting web. También trabajo en inteligencia de amenazas y en la protección de redes, equipos, aplicaciones web y servicios de correo.",
            "title": "Mi historia"
        },
        "hobbies": {
            "coffee": {
                "description": "Me encanta visitar cafeterías locales, para disfrutar de un buen café y de la comida que preparan mientras convivo con mis amigos o escucho un podcast.",
                "title": "Cafeterías"
            },
            "games": {
                "description": "Me gusta desconectar jugando videojuegos, especialmente Shooters y juegos tipo Sandbox y aventura ya sea con mis amigos o por mi cuenta.",
                "title": "Videojuegos"
            },
            "title": "Cuando no estoy trabajando"
        },
        "intro": {
            "after": "en inteligencia de amenazas, respuesta ante incidentes, seguridad perimetral y pentesting.",
            "before": "Especialista en ciberseguridad con",
            "highlight": (years: number) => `${years} años de experiencia`
        },
        "experience": {
            "description": "Empecé instalando enlaces inalámbricos. Hoy lidero proyectos de ciberseguridad y coordino la respuesta a incidentes.",
            "title": "Experiencia profesional"
        },
        "philosophy": {
            "quote": "\"Si sólo haces lo que sabes hacer, no serás más de lo que eres.\"",
            "title": "Mi filosofía"
        },
        "skillsTitle": "Habilidades y conocimientos"
    },
    "errors": {
        "canonicalSite": "Define site en astro.config.mjs para generar las URL canónicas.",
        "rssSite": "Define site en astro.config.mjs para generar el RSS."
    }
} as const;
