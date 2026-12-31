import { SITE_DATA } from '@/lib/site.ts';
import { TEXTS_GENERAL } from '@/lib/texts.ts';
import type { LinkItem, SitePage } from '@/lib/types/site.ts';

export const SITE_PAGES = {
    Home: { id: 'home', ...TEXTS_GENERAL.pages.Home, description: SITE_DATA.description, href: '/' },
    Blog: { id: 'blog', ...TEXTS_GENERAL.pages.Blog, href: '/blog/' },
    About: { id: 'about', ...TEXTS_GENERAL.pages.About, href: '/about/' },
    Legal: { id: 'legal', ...TEXTS_GENERAL.pages.Legal, href: '/legal/' },
} satisfies Record<'Home' | 'Blog' | 'About' | 'Legal', SitePage>;

export const MAIN_NAVIGATION: LinkItem[] = [SITE_PAGES.Home, SITE_PAGES.Blog, SITE_PAGES.About];

const legalIds = ['terms', 'privacy', 'cookies'] as const;
export const LEGAL_LINKS = legalIds.map(id => ({
    id, label: TEXTS_GENERAL.legal[id], href: SITE_PAGES.Legal.href + '#' + id,
}));
