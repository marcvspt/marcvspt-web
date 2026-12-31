// La caché de navegación restaura el mismo documento con sus listeners.
export function pageSignal(target: Window = window): AbortSignal {
    const controller = new AbortController();
    target.addEventListener('pagehide', event => {
        if (!event.persisted) controller.abort();
    }, { signal: controller.signal });
    return controller.signal;
}
