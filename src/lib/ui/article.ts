import { TEXTS_GENERAL } from '@/lib/texts.ts';

const labels = TEXTS_GENERAL.post;
let controller: AbortController | undefined;

function initializeArticle() {
    controller?.abort();
    const article = document.querySelector<HTMLElement>('[data-reader]');
    const body = article?.querySelector<HTMLElement>('[data-body]');
    if (!article || !body) return;
    controller = new AbortController();
    const { signal } = controller;

    const dialog = document.querySelector<HTMLDialogElement>('[data-viewer]');
    const expanded = dialog?.querySelector<HTMLElement>('[data-expanded]');
    const zoom = dialog?.querySelector<HTMLButtonElement>('[data-zoom]');
    const caption = dialog?.querySelector('#image-caption');
    const original = dialog?.querySelector<HTMLAnchorElement>('[data-original]');
    if (dialog && expanded && zoom && caption && original && typeof dialog.showModal === 'function') {
        zoom.addEventListener('click', () => {
            const enlarged = expanded.toggleAttribute('data-zoomed');
            const image = expanded.querySelector('img');
            if (image?.srcset) image.sizes = `${expanded.clientWidth * (enlarged ? 2 : 1)}px`;
            zoom.textContent = enlarged ? labels.fit : labels.zoom;
            expanded.scrollTo(0, 0);
        }, { signal });
        article.querySelectorAll<HTMLImageElement>('[data-cover] img, [data-body] img').forEach((img) => {
            if (!img.alt || img.closest('a, button')) return;
            const target = img.closest('picture') ?? img;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'group block w-full cursor-zoom-in rounded-lg focus-visible:-outline-offset-2';
            button.setAttribute('aria-label', labels.expand(img.alt));
            button.setAttribute('aria-haspopup', 'dialog');
            const hint = document.createElement('span');
            hint.className = 'mt-2 flex items-center justify-end gap-1.5 text-sm font-medium text-blue-200 group-hover:underline group-focus-visible:underline';
            hint.setAttribute('aria-hidden', 'true');
            hint.textContent = labels.expandLabel;
            target.before(button);
            button.append(target, hint);
            button.addEventListener('click', () => {
                const preview = new Image();
                preview.alt = '';
                expanded.removeAttribute('data-zoomed');
                zoom.textContent = labels.zoom;
                preview.className = 'mx-auto max-h-[65dvh] max-w-full object-contain';
                if (img.srcset) {
                    preview.sizes = '(min-width: 1200px) 1152px, 96vw';
                    preview.srcset = img.srcset;
                }
                preview.src = img.currentSrc || img.src;
                original.href = img.src;
                caption.textContent = img.alt;
                expanded.replaceChildren(preview);
                dialog.showModal();
                dialog.scrollTo(0, 0);
                expanded.scrollTo(0, 0);
            }, { signal });
            signal.addEventListener('abort', () => button.replaceWith(target), { once: true });
        });
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) dialog.close();
        }, { signal });
        signal.addEventListener('abort', () => dialog.close(), { once: true });
    }

    body.querySelectorAll<HTMLElement>('h2[id], h3[id]').forEach((heading) => {
        if (heading.querySelector('[data-permalink]')) return;
        const link = document.createElement('a');
        link.href = '#' + encodeURIComponent(heading.id);
        link.dataset.permalink = '';
        link.dataset.astroReload = '';
        link.setAttribute('aria-label', labels.permalink(heading.textContent ?? ''));
        link.textContent = '#';
        link.className = 'absolute top-0 right-0 inline-flex min-h-8 min-w-8 items-center justify-center text-blue-300 no-underline hover:underline';
        heading.append(link);
    });

    function copy(button: HTMLButtonElement, status: HTMLElement, value: () => string, success: string, failure: string) {
        button.addEventListener('click', async () => {
            status.textContent = '';
            try {
                await navigator.clipboard.writeText(value());
                if (!signal.aborted) status.textContent = success;
            } catch {
                if (!signal.aborted) status.textContent = failure;
            }
        }, { signal });
    }

    body.querySelectorAll('table').forEach((table) => {
        const region = document.createElement('div');
        region.className = 'overflow-x-auto';
        region.tabIndex = 0;
        region.setAttribute('role', 'region');
        region.setAttribute('aria-label', table.caption?.textContent || labels.table);
        table.before(region);
        region.append(table);
        signal.addEventListener('abort', () => region.replaceWith(table), { once: true });
    });

    body.querySelectorAll('pre').forEach((pre) => {
        const code = pre.querySelector('code');
        if (!code) return;
        const bar = document.createElement('div');
        bar.className = 'not-prose mt-6 flex flex-wrap items-center justify-end gap-3 rounded-t-lg bg-slate-800 px-3 text-sm';
        const status = document.createElement('span');
        status.setAttribute('role', 'status');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'min-h-11 text-blue-200 hover:underline';
        button.textContent = labels.copyCode;
        const language = document.createElement('span');
        language.className = 'mr-auto font-mono text-slate-300';
        language.textContent = pre.dataset.language ?? '';
        bar.append(language, status, button);
        pre.before(bar);
        copy(button, status, () => code.textContent ?? '', labels.codeCopied, labels.codeError);
        signal.addEventListener('abort', () => bar.remove(), { once: true });
    });

    const panel = article.querySelector<HTMLElement>('[data-share-panel]');
    const link = panel?.querySelector<HTMLButtonElement>('[data-copy-link]');
    const share = panel?.querySelector<HTMLButtonElement>('[data-share]');
    const status = panel?.querySelector<HTMLElement>('[data-copy-status]');
    if (panel && link && share && status) {
        link.hidden = false;
        const url = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.href;
        copy(link, status, () => url, labels.copied, labels.copyFailed);
        if (typeof navigator.share === 'function') {
            share.hidden = false;
            share.addEventListener('click', async () => {
                try {
                    await navigator.share({ title: document.title, url });
                } catch (error) {
                    if (!signal.aborted && !(error instanceof DOMException && error.name === 'AbortError')) {
                        status.textContent = labels.shareFailed;
                    }
                }
            }, { signal });
        }
    }

    const contents = article.querySelector<HTMLElement>('#article-contents');
    article.querySelector('a[href="#article-contents"]')?.addEventListener('click', () => {
        const details = contents?.closest('details');
        if (details) details.open = true;
    }, { signal });

    const progress = article.querySelector<HTMLElement>('[data-progress]');
    const nav = article.querySelector<HTMLElement>('[data-section-nav]');
    const sections = Array.from(nav?.querySelectorAll<HTMLAnchorElement>('a') ?? [], link => ({
        link, heading: document.getElementById(link.getAttribute('href')?.slice(1) ?? ''),
    }));
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (progress || nav) {
        let frame = 0;
        let active: HTMLAnchorElement | undefined;
        const update = () => {
            frame = 0;
            if (progress && !reducedMotion.matches) {
                const { top, height } = body.getBoundingClientRect();
                const ratio = Math.min(1, Math.max(0, (innerHeight - top) / Math.max(height, 1)));
                progress.style.scale = `${ratio} 1`;
            }
            if (!nav?.offsetWidth) return;
            const threshold = Math.max(100, innerHeight * 0.25);
            let current: HTMLAnchorElement | undefined;
            for (const { link, heading } of sections) {
                if (!heading) continue;
                if (heading.getBoundingClientRect().top > threshold) break;
                current = link;
            }
            if (active === current) return;
            active?.removeAttribute('aria-current');
            active = current;
            active?.setAttribute('aria-current', 'location');
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const observer = new ResizeObserver(schedule);
        observer.observe(body);
        signal.addEventListener('abort', () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        }, { once: true });
        window.addEventListener('scroll', schedule, { passive: true, signal });
        window.addEventListener('resize', schedule, { signal });
        update();
    }
}

document.addEventListener('astro:page-load', initializeArticle);
document.addEventListener('astro:before-swap', () => controller?.abort());
