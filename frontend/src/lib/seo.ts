import type { Metadata } from 'next';

export const SITE_URL = 'https://www.barcelonataxitransfer.com';
export const SEO_LOCALES = ['en', 'es', 'de', 'ar', 'zh', 'fr', 'it'] as const;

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
      url: `${SITE_URL}/${locale}${path}`,
    },
  };
}
