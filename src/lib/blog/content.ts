import { getCollection } from 'astro:content';
import { TEXTS_GENERAL } from '@/lib/texts.ts';
import type { BlogPostCard, BlogPostData, BlogPostEntry } from '@/lib/types/blog.ts';

// Todas las rutas de una compilación usan el mismo instante de corte.
const cutoff = Date.now();
const editorialView = import.meta.env.DEV && import.meta.env.MODE === 'development'
    && process.env.NODE_ENV === 'development'
    && process.env.ASTRO_EXPLICIT_DEVELOPMENT === 'true';

export function publicationStatus(data: BlogPostData) {
    if (data.draft) return 'draft';
    if (data.publishedAt.getTime() > cutoff) return 'scheduled';
    return 'published';
}

export async function getPublishedPosts({ report = false, preview = false } = {}): Promise<BlogPostEntry[]> {
    const entries = await getCollection('blog');
    const posts: BlogPostEntry[] = [];
    let drafts = 0;
    let scheduled = 0;
    let next = Infinity;
    for (const entry of entries) {
        const status = publicationStatus(entry.data);
        if (status === 'draft') drafts++;
        if (status === 'scheduled') {
            scheduled++;
            next = Math.min(next, entry.data.publishedAt.getTime());
        }
        if (status === 'published' || (preview && editorialView)) posts.push(entry);
    }
    if (report) {
        const nextDate = scheduled ? new Date(next).toISOString().slice(0, 10) : undefined;
        console.info(TEXTS_GENERAL.blog.buildSummary(entries.length - scheduled - drafts, scheduled, drafts, nextDate));
    }
    return posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getPublishedPostCards(): Promise<BlogPostCard[]> {
    return (await getPublishedPosts({ preview: true })).map((post) => ({ ...post.data, slug: post.id }));
}

export function getArchives(posts: BlogPostCard[]) {
    const categories = new Set(posts.map(({ category }) => category));
    return [...categories].map((category) => ({
        category,
        posts: posts.filter((post) => post.category === category),
    })).filter((archive) => archive.posts.length >= 3);
}
