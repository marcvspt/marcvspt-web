// Solo se activa al configurar el hook privado de la rama de producción.
export const config = { schedule: "10 0 * * *" };

export default async function publishScheduled() {
    const hook = process.env.BLOG_DAILY_BUILD_HOOK;
    if (!hook) return;

    // No incluir la URL privada en errores de análisis o de red.
    const url = URL.parse(hook);
    if (!url || url.origin !== 'https://api.netlify.com' || url.username || url.password ||
        !/^\/build_hooks\/[a-zA-Z0-9_-]+$/.test(url.pathname)) {
        throw new Error('BLOG_DAILY_BUILD_HOOK debe apuntar a un build hook de Netlify.');
    }
    const response = await fetch(url, {
        method: 'POST',
        redirect: 'error',
        body: '{}',
    }).catch(() => {
        throw new Error('No se pudo contactar con el build hook de Netlify.');
    });
    if (!response.ok) throw new Error(`Netlify rechazó la reconstrucción (${response.status}).`);
}
