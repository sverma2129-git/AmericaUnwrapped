import type { Metadata } from 'next';

/** Where the site lives, so link previews get absolute URLs. */
export const SITE_ORIGIN = process.env.GITHUB_ACTIONS ? 'https://sverma2129-git.github.io' : 'http://localhost:3000';
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * The link preview shown when a page is shared in Google Classroom, a group chat or social media.
 * `card` names an image in public/og (1200×630): 'site', 'study-guide' or a chapter id.
 */
export function socialMeta(title: string, description: string, card = 'site'): Pick<Metadata, 'openGraph' | 'twitter'> {
  const image = `${BASE_PATH}/og/${card}.jpg`;
  return {
    openGraph: {
      title,
      description,
      siteName: 'America Unwrapped',
      type: 'website',
      locale: 'en_US',
      images: [{ url: image, width: 1200, height: 630, alt: `${title}. America Unwrapped` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

/** The full address of a page on the live site, such as https://…/AmericaUnwrapped/vietnam. */
export const siteUrl = (path: string) => `${SITE_ORIGIN}${BASE_PATH}${path === '/' ? '/' : path}`;

/**
 * Tells search engines which address is the real one for a page. Next resolves the path against
 * metadataBase but does not add the base path, so it is added here.
 */
export function canonical(path: string): Pick<Metadata, 'alternates'> {
  return { alternates: { canonical: `${BASE_PATH}${path}` } };
}

/** Structured data for search engines, rendered as a JSON-LD script tag. */
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\u003c');
}
