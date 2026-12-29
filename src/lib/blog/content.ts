import { getCollection } from 'astro:content';
import { ASTRO_EXPLICIT_DEVELOPMENT, DEV_BLOG_PREVIEW, NODE_ENV } from 'astro:env/server';
import { TEXTS_GENERAL } from '@/lib/texts.ts';
import { canPreview, selectPosts, statusAt } from '@/lib/blog/publication.ts';
import type { BlogPostCard, BlogPostData, BlogPostEntry } from '@/lib/types/blog.ts';

// Todas las rutas de una compilación usan el mismo instante de corte.
const cutoff = Date.now();
const editorialView = canPreview(import.meta.env.DEV, import.meta.env.MODE,
    NODE_ENV, ASTRO_EXPLICIT_DEVELOPMENT, DEV_BLOG_PREVIEW);

export function publicationStatus(data: BlogPostData) {
    return statusAt(data, cutoff);
}

export async function getPublishedPosts({ report = false, preview = false } = {}): Promise<BlogPostEntry[]> {
    const entries = await getCollection('blog');
    const { posts, drafts, scheduled, nextDate } = selectPosts(entries, cutoff, editorialView, preview);
    if (report) {
        console.info(TEXTS_GENERAL.blog.buildSummary(entries.length - scheduled - drafts, scheduled, drafts, nextDate));
    }
    return posts;
}

export async function getPublishedPostCards(): Promise<BlogPostCard[]> {
    return (await getPublishedPosts({ preview: true })).map((post) => ({ ...post.data, slug: post.id }));
}

export function getArchives<T extends Pick<BlogPostCard, 'category'>>(posts: T[]) {
    const categories = new Set(posts.map(({ category }) => category));
    return [...categories].map((category) => ({
        category,
        posts: posts.filter((post) => post.category === category),
    })).filter((archive) => archive.posts.length >= 3);
}
