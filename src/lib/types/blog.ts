import type { CollectionEntry } from 'astro:content';

export type BlogPostEntry = CollectionEntry<'blog'>;
export type BlogPostData = BlogPostEntry['data'];
export type BlogPostFrontmatter = BlogPostData;
export type BlogPostCard = BlogPostData & { slug: string };

interface PostLink {
    id: string;
    title: string;
}

export interface PostNavigation {
    archive?: string;
    older?: PostLink;
    newer?: PostLink;
    related: PostLink[];
}
