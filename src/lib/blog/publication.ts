type Publication = { draft: boolean; publishedAt: Date };

export function statusAt(data: Publication, cutoff: number) {
    if (data.draft) return 'draft';
    return data.publishedAt.getTime() > cutoff ? 'scheduled' : 'published';
}

export function canPreview(dev: boolean, mode: string, env: string, explicit: boolean, enabled: boolean) {
    return dev && mode === 'development' && env === 'development' && explicit && enabled;
}

export function selectPosts<T extends { data: Publication }>(
    entries: readonly T[], cutoff: number, editorialView: boolean, preview: boolean,
) {
    let drafts = 0;
    let scheduled = 0;
    let next = Infinity;
    const posts = entries.filter(({ data }) => {
        const status = statusAt(data, cutoff);
        if (status === 'draft') drafts++;
        if (status === 'scheduled') {
            scheduled++;
            next = Math.min(next, data.publishedAt.getTime());
        }
        return status === 'published' || (preview && editorialView);
    });
    posts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
    return { posts, drafts, scheduled, nextDate: scheduled ? new Date(next).toISOString().slice(0, 10) : undefined };
}
