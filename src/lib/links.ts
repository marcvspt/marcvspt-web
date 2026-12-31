import { TEXTS_GENERAL } from '@/lib/texts.ts';
import type { LinkItem, SocialLinkItem } from '@/lib/types/site.ts';

export function getArticleShareLinks(url: string, title: string) {
    return [
        {
            id: 'twitter',
            label: TEXTS_GENERAL.post.shareX,
            href: `https://twitter.com/intent/tweet?${new URLSearchParams({ text: title, url })}`,
        },
        {
            id: 'facebook',
            label: TEXTS_GENERAL.post.shareFacebook,
            href: `https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({ u: url })}`,
        },
        {
            id: 'linkedin',
            label: TEXTS_GENERAL.social.linkedin.name,
            href: `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url })}`,
        },
    ] as const;
}

const CONTACT_EMAIL = 'marcvspt@gmail.com';

export const LEGAL_CONTACT = {
    name: TEXTS_GENERAL.legal.controllerName,
    email: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    reviewed: '2026-12-31',
} as const;

export const CLOUDFLARE_COOKIES = 'https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/';
export const PRIVACY_RESOURCES: LinkItem[] = [
    { id: 'cloudflare', label: TEXTS_GENERAL.legal.cloudflare, href: 'https://www.cloudflare.com/cloudflare-customer-dpa/' },
    { id: 'netlify', label: TEXTS_GENERAL.legal.netlify, href: 'https://www.netlify.com/pdf/netlify-dpa.pdf/' },
    { id: 'google', label: TEXTS_GENERAL.legal.google, href: 'https://policies.google.com/privacy/frameworks?hl=es' },
];

export const SOCIAL_DATA: SocialLinkItem[] = [
    { id: 'linkedin', label: TEXTS_GENERAL.social.linkedin.name, href: 'https://www.linkedin.com/in/marcopat01/' },
    { id: 'github', label: TEXTS_GENERAL.social.github.name, href: 'https://github.com/marcvspt' },
    { id: 'hackthebox', label: TEXTS_GENERAL.social.hackthebox.name, href: 'https://app.hackthebox.com/profile/935643' },
    { id: 'twitter', label: TEXTS_GENERAL.social.twitter.name, href: 'https://x.com/marcvspt' },
    { id: 'contact', label: TEXTS_GENERAL.social.contact.name, href: LEGAL_CONTACT.href },
];

const RESOURCE_URLS = {
    adventsec: 'https://adventsec.com',
    cyberThreat: 'https://ctai.marcvspt.tech/',
    oprp: 'https://oprp.marcvspt.tech/',
    hackTricks: 'https://book.hacktricks.wiki/',
};

export const EXTERNAL_RESOURCES: LinkItem[] = [
    { id: 'cyber-threat', label: TEXTS_GENERAL.resources.cyberThreat.name, href: RESOURCE_URLS.cyberThreat },
    { id: 'open-prp', label: TEXTS_GENERAL.resources.oprp.name, href: RESOURCE_URLS.oprp },
    { id: 'hack-tricks', label: TEXTS_GENERAL.resources.hackTricks.name, href: RESOURCE_URLS.hackTricks },
];

export const HEADER_RESOURCES: LinkItem[] = [
    { id: 'adventsec', label: TEXTS_GENERAL.header.adventsec, href: RESOURCE_URLS.adventsec },
];

export const SUPPORT_LINKS: LinkItem[] = [
    { id: 'buy-me-a-coffee', label: TEXTS_GENERAL.header.buyMeACoffee, href: 'https://buymeacoffee.com/marcvspt' },
    { id: 'github-sponsors', label: TEXTS_GENERAL.header.githubSponsors, href: 'https://github.com/sponsors/marcvspt' },
];

export const LICENSE_LINK: LinkItem = {
    id: 'license',
    label: TEXTS_GENERAL.footer.licenseName,
    href: 'https://github.com/marcvspt/marcvspt-web/blob/master/LICENSE',
};
