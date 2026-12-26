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
        "About": {
            "label": "Sobre mí",
            "title": "Sobre mí y mi experiencia en ciberseguridad",
            "description": "Soy Marco, especialista en ciberseguridad. Conoce mi trayectoria en redes, inteligencia de amenazas, respuesta a incidentes y pentesting web."
        }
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
