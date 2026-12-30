import type { Metadata } from 'next';

export const SITE_URL = 'https://www.barcelonataxitransfer.com';
export const SEO_LOCALES = ['en', 'es', 'de', 'ar', 'zh', 'fr', 'it'] as const;

/**
 * Next.js replaces the parent openGraph object instead of merging it, so the
 * shared fields must be repeated here or subpages lose their share image.
 */
const OG_DEFAULTS = {
  siteName: 'Barcelona Taxi Transfer',
  type: 'website' as const,
  images: [
    {
      url: '/logo.png',
      width: 800,
      height: 800,
      alt: 'Barcelona Taxi Transfer Logo',
    },
  ],
};

/**
 * Self-referencing canonical + full hreflang set for one page path.
 * `path` is the locale-less path, e.g. '/airport-transfers' ('' for home).
 * Title/description are inherited from the locale layout until per-page
 * SEO copy is approved and added here.
 */
export function pageAlternates(locale: string, path: string): Metadata {
  const languages: Record<string, string> = {};
  for (const l of SEO_LOCALES) {
    languages[l] = `/${l}${path}`;
  }
  languages['x-default'] = `/en${path}`;

  return {
    alternates: {
      canonical: `/${locale}${path}`,
      languages,
    },
    openGraph: {
      ...OG_DEFAULTS,
      locale,
      url: `${SITE_URL}/${locale}${path}`,
    },
  };
}
