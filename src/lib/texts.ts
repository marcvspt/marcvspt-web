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
            "title": "Privacidad y condiciones de uso",
            "description": "Cómo se tratan los datos de navegación y contacto en Marcvs Pt, qué ocurre con las cookies y qué condiciones se aplican a las guías del blog."
        },
        "About": {
            "label": "Sobre mí",
            "title": "Sobre mí y mi experiencia en ciberseguridad",
            "description": "Soy Marco, especialista en ciberseguridad. Conoce mi trayectoria en redes, inteligencia de amenazas, respuesta a incidentes y pentesting web."
        }
    },
    "legal": {
        "privacy": "Privacidad",
        "cookies": "Cookies",
        "terms": "Condiciones de uso",
        "intro": "Puedes leer el blog sin crear una cuenta ni facilitar tu correo. El sitio no utiliza cookies de publicidad ni de analítica.",
        "controllerName": "Marco (Marcvs Pt)",
        "controller": (name: string) => `${name} es el responsable del tratamiento de datos de este sitio. Para consultas de privacidad o para ejercer tus derechos, puedes escribir a`,
        "visits": "Navegación y búsquedas",
        "hosting": "Cloudflare recibe las solicitudes como proxy, aplica un cortafuegos web (WAF) y protege frente a ataques de denegación de servicio (DDoS). Netlify aloja el sitio y responde a las solicitudes que Cloudflare le reenvía.",
        "logs": "Para entregar las páginas, detectar abusos y resolver errores, estos proveedores pueden registrar la dirección IP, la fecha y hora, la URL solicitada, datos del navegador y el resultado de la petición. Los datos de conexión son necesarios para servir la página.",
        "search": "El buscador filtra los artículos en tu navegador. La búsqueda y los filtros quedan en la URL y pueden aparecer en el historial. Si compartes el enlace, quien lo reciba podrá verlos. Al abrirlo o recargar la página, estos datos pueden quedar en los registros de acceso. Evita buscar datos personales o secretos.",
        "mail": "Contacto por correo",
        "messages": "El enlace de contacto abre tu aplicación de correo. Solo si envías un mensaje, el responsable recibe en Gmail (Google) tu dirección, el nombre que muestre tu cuenta, el contenido y los adjuntos. Estos datos se usan para atender la consulta y darle seguimiento.",
        "basis": "Base jurídica y conservación",
        "interests": "Cuando resulta aplicable el Reglamento General de Protección de Datos (RGPD), el tratamiento se basa en el interés legítimo de mantener el sitio disponible y seguro y de responder a las consultas recibidas (art. 6.1.f), siempre que no prevalezcan tus derechos y libertades.",
        "retention": "Los plazos de conservación de los registros dependen del tipo de evento, del plan y de la configuración de Cloudflare y Netlify. Los correos se conservan mientras sean necesarios para resolver la consulta y darle seguimiento. Si surge una reclamación, se conserva la información necesaria para atenderla durante el plazo legal aplicable.",
        "transfers": "Transferencias internacionales",
        "providers": "Cloudflare, Netlify y Google pueden tratar datos fuera del Espacio Económico Europeo, incluido Estados Unidos. Según el servicio y el destino, las garantías pueden incluir una decisión de adecuación o cláusulas contractuales tipo. Puedes solicitar una copia de las garantías aplicables por correo y consultar la documentación de cada proveedor.",
        "cloudflare": "Acuerdo de tratamiento de datos de Cloudflare",
        "netlify": "Acuerdo de tratamiento de datos de Netlify (PDF en inglés)",
        "google": "Marcos de Google para la transferencia de datos",
        "rights": "Tus derechos",
        "objection": "Puedes oponerte al tratamiento basado en el interés legítimo por motivos relacionados con tu situación particular.",
        "requests": "Cuando se aplique el RGPD, también puedes solicitar acceso, rectificación, supresión o limitación del tratamiento y, cuando corresponda, la portabilidad de tus datos. Indica en el correo qué solicitud deseas realizar. Puedes presentar una reclamación ante la autoridad de protección de datos de tu residencia habitual, de tu lugar de trabajo o del lugar de la posible infracción.",
        "storage": "El blog no guarda identificadores de seguimiento en el navegador. Cloudflare puede usar cookies técnicas para proteger el acceso. Por ejemplo, si superas una verificación de seguridad, la cookie cf_clearance permite evitar que se repita. Su duración predeterminada es de 30 minutos y puede variar según la configuración.",
        "blocking": "Puedes borrar o bloquear las cookies en tu navegador. Si bloqueas las de seguridad, es posible que se repita la verificación o que no puedas acceder a la página.",
        "cookieLink": "Información sobre las cookies de Cloudflare",
        "external": "Los enlaces a redes sociales, plataformas de apoyo y otros sitios abren servicios con sus propias políticas de privacidad y cookies. Al compartir un artículo, el servicio elegido puede recibir el enlace y el título. El blog no procesa pagos.",
        "guides": "Las guías y los laboratorios tienen fines educativos. Las versiones y configuraciones pueden cambiar. Antes de aplicar un procedimiento, comprueba que sea adecuado para tu entorno y guarda una copia de seguridad.",
        "authorization": "Realiza pruebas de seguridad únicamente en sistemas propios o con autorización expresa y dentro del alcance acordado. La publicación de una guía no autoriza a probar este sitio ni sistemas de terceros.",
        "license": "El código del proyecto se distribuye bajo la",
        "thirdParties": "Los materiales de terceros conservan sus respectivas licencias y condiciones de uso."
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
