import { SITE_LOCALE } from '@/lib/site.ts';
import { TEXTS_GENERAL } from '@/lib/texts.ts';
import { BLOG_SORT_OPTIONS, type BlogSortOption } from '@/lib/blog/sort.ts';

type View = 'grid' | 'list';
interface SearchState {
    category: string | null;
    search: string;
    sort: BlogSortOption;
    view: View;
}
interface SearchPost {
    element: HTMLElement;
    category: string;
    title: string;
    searchText: string;
    date: number;
    readTime: number;
}

function normalizeSearch(value: string): string {
    return value.toLocaleLowerCase(SITE_LOCALE.sort).normalize('NFD')
        .replace(/n\u0303|\p{M}/gu, (mark) => mark === 'n\u0303' ? 'ñ' : '')
        .trim();
}
let controller: AbortController | undefined;

function initializeSearch() {
    controller?.abort();
    const input = document.querySelector<HTMLInputElement>('#searchInput');
    const container = document.querySelector<HTMLElement>('#postsContainer');
    const sort = document.querySelector<HTMLDetailsElement>('#sortSelect');
    const sortValue = sort?.querySelector<HTMLElement>('#sortValue');
    const summary = sort?.querySelector('summary');
    if (!sortValue || !summary) return;
    const noResults = document.querySelector<HTMLElement>('#noResults');
    const status = document.querySelector<HTMLElement>('#searchStatus');
    const grid = document.querySelector<HTMLButtonElement>('#gridView');
    const list = document.querySelector<HTMLButtonElement>('#listView');
    const category = document.querySelector<HTMLSelectElement>('#categorySelect');
    const more = document.querySelector<HTMLButtonElement>('#morePosts');
    const reset = document.querySelector<HTMLButtonElement>('#resetFilters');
    if (!more || !category || !reset || !input || !container || !sort || !noResults || !status || !grid || !list) return;

    const params = new URLSearchParams(location.search);
    const batchSize = 18;
    let page = Math.max(1, Number.parseInt(params.get('page') ?? '', 10) || 1);
    const state: SearchState = {
        category: params.get('category') || null,
        search: params.get('q') ?? '',
        sort: BLOG_SORT_OPTIONS.find(({ value }) => value === params.get('sort')) ?? BLOG_SORT_OPTIONS[0],
        view: params.get('view') === 'list' ? 'list' : 'grid',
    };
    controller = new AbortController();
    const { signal } = controller;
    const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('.category-filter'));
    const posts: SearchPost[] = Array.from(container.querySelectorAll<HTMLElement>('.post-card')).map((element) => ({
        element,
        category: element.dataset.category ?? '',
        title: element.dataset.title ?? '',
        searchText: normalizeSearch([
            element.dataset.title, element.dataset.description, element.dataset.category, element.dataset.tags,
        ].join(' ')),
        date: Number(element.dataset.date) || 0,
        readTime: Number(element.dataset.readtime) || 0,
    }));
    if (!filters.some((button) => button.getAttribute('data-category') === state.category)) state.category = null;
    input.value = state.search;
    const options = Array.from(sort.querySelectorAll('button'));
    const updateSort = () => {
        sortValue.textContent = state.sort.label;
        options.forEach(button => button.setAttribute('aria-pressed', String(button.value === state.sort.value)));
    };
    updateSort();

    function syncUrl() {
        const url = new URL(location.href);
        const values = {
            page: page > 1 ? String(page) : null,
            q: state.search, category: state.category,
            sort: state.sort === BLOG_SORT_OPTIONS[0] ? null : state.sort.value,
            view: state.view === 'grid' ? null : state.view,
        };
        for (const [key, value] of Object.entries(values)) {
            if (value) url.searchParams.set(key, value);
            else url.searchParams.delete(key);
        }
        if (url.href !== location.href) history.replaceState(history.state, '', url);
    }

    function updateFilters() {
        if (category) category.value = state.category ?? '';
        filters.forEach((button) => {
            const active = button.getAttribute('data-category') === state.category;
            button.setAttribute('aria-pressed', String(active));
        });
    }

    function updateView() {
        if (!container || !grid || !list) return;
        const isGrid = state.view === 'grid';
        container.dataset.view = state.view;
        grid.setAttribute('aria-pressed', String(isGrid));
        list.setAttribute('aria-pressed', String(!isGrid));
    }

    function render({ reorder = false, announce = false, restart = false } = {}) {
        if (restart) page = 1;
        if (!container || !noResults || !status) return;
        if (reorder) {
            posts.sort(state.sort.compare);
            const fragment = document.createDocumentFragment();
            posts.forEach((post) => fragment.append(post.element));
            container.append(fragment);
        }
        const query = normalizeSearch(state.search);
        let visible = 0;
        posts.forEach((post) => {
            const matches = (state.category === null || state.category === post.category) && post.searchText.includes(query);
            post.element.hidden = !matches || visible >= page * batchSize;
            if (matches) visible++;
        });
        if (more) more.hidden = visible <= page * batchSize;
        if (reset) reset.hidden = !state.category && !state.search;
        noResults.hidden = visible > 0;
        container.hidden = visible === 0;
        if (announce) {
            const message = visible === 0 ? TEXTS_GENERAL.blog.empty.title : TEXTS_GENERAL.blog.search.resultCount(visible);
            if (status.textContent !== message) status.textContent = message;
        }
    }

    more.addEventListener('click', () => {
        const last = posts.filter(({ element }) => !element.hidden).at(-1);
        if (!last) return;
        page++;
        render();
        syncUrl();
        const firstNew = posts.slice(posts.indexOf(last) + 1).find(({ element }) => !element.hidden);
        firstNew?.element.querySelector('a')?.focus();
    }, { signal });
    reset.addEventListener('click', () => {
        state.search = input.value = '';
        state.category = null;
        updateFilters();
        render({ announce: true, restart: true });
        syncUrl();
        input.focus();
    }, { signal });
    category.addEventListener('change', () => {
        state.category = category.value || null;
        updateFilters();
        render({ announce: true, restart: true });
        syncUrl();
    }, { signal });
    input.addEventListener('input', () => {
        state.search = input.value;
        render({ announce: true, restart: true });
        syncUrl();
    }, { signal });
    const closeSort = () => {
        sort.open = false;
        summary.focus();
    };
    options.forEach(button => button.addEventListener('click', () => {
        const option = BLOG_SORT_OPTIONS.find(({ value }) => value === button.value);
        if (option && option !== state.sort) {
            state.sort = option;
            updateSort();
            syncUrl();
            render({ reorder: true });
        }
        closeSort();
    }, { signal }));
    sort.addEventListener('keydown', event => {
        if (event.key === 'Escape' && sort.open) {
            event.preventDefault();
            closeSort();
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            sort.open = true;
            const current = options.findIndex(button => button === event.target);
            const step = event.key === 'ArrowDown' ? 1 : -1;
            const next = current < 0
                ? options.find(button => button.value === state.sort.value)
                : options[(current + step + options.length) % options.length];
            next?.focus();
        }
    }, { signal });
    sort.addEventListener('focusout', event => {
        if (event.relatedTarget instanceof Node && !sort.contains(event.relatedTarget)) sort.open = false;
    }, { signal });
    document.addEventListener('click', event => {
        if (event.target instanceof Node && !sort.contains(event.target)) sort.open = false;
    }, { signal });
    filters.forEach((button) => button.addEventListener('click', () => {
        state.category = button.getAttribute('data-category');
        updateFilters();
        render({ announce: true, restart: true });
        syncUrl();
    }, { signal }));
    grid.addEventListener('click', () => { state.view = 'grid'; updateView(); syncUrl(); }, { signal });
    list.addEventListener('click', () => { state.view = 'list'; updateView(); syncUrl(); }, { signal });
    updateFilters();
    updateView();
    // El HTML inicial ya está ordenado por fecha descendente.
    render({ reorder: state.sort !== BLOG_SORT_OPTIONS[0], announce: true });
}

document.addEventListener('astro:page-load', initializeSearch);
document.addEventListener('astro:before-swap', () => controller?.abort());
