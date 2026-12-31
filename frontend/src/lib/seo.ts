import type { Metadata } from 'next';
import { SEO_COPY } from './seo-copy';

export const SITE_URL = 'https://www.barcelonataxitransfer.com';
export const SITE_NAME = 'Barcelona Taxi Transfer';
export const SEO_LOCALES = ['en', 'es', 'de', 'ar', 'zh', 'fr', 'it'] as const;

/** Open Graph wants language_TERRITORY codes, not the URL locale. */
const OG_LOCALES: Record<string, string> = {
  en: 'en_GB',
  es: 'es_ES',
  de: 'de_DE',
  ar: 'ar_AR',
  zh: 'zh_CN',
  fr: 'fr_FR',
  it: 'it_IT',
};

const SHARE_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

/**
 * Full metadata for one page path: title, description, self-referencing
 * canonical, hreflang set, Open Graph and Twitter card.
 * `path` is the locale-less path, e.g. '/airport-transfers' ('' for home).
 * Next.js replaces nested objects instead of merging them, so each page gets
 * the complete openGraph and twitter objects from here.
 */
export function pageAlternates(locale: string, path: string): Metadata {
  const { title, description } = (SEO_COPY[locale] ?? SEO_COPY.en)[path] ?? SEO_COPY.en[''];
  const languages: Record<string, string> = {};
  for (const l of SEO_LOCALES) {
    languages[l] = `/${l}${path}`;
  }
  languages['x-default'] = `/en${path}`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages,
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: `${SITE_URL}/${locale}${path}`,
      locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
      alternateLocale: SEO_LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SHARE_IMAGE],
    },
  };
}

const eur = (spec: Record<string, unknown>) => ({ priceCurrency: 'EUR', ...spec });

/** Prices confirmed by the client on 2026-12-31. Keep in step with the admin pricing settings. */
const SERVICE_OFFERS: Record<string, { type: string; offers: Record<string, unknown>[] }> = {
  '/airport-transfers': {
    type: 'Airport transfer',
    offers: [{ priceSpecification: eur({ '@type': 'PriceSpecification', minPrice: 35 }) }],
  },
  '/cruise-port-transfers': {
    type: 'Cruise port transfer',
    offers: [
      eur({ name: 'Economy car, 1-4 passengers', price: 42 }),
      eur({ name: 'Van, 5-8 passengers', price: 70 }),
    ],
  },
  '/sants-station-transfers': {
    type: 'Train station transfer',
    offers: [
      eur({ name: 'Economy car, 1-4 passengers', price: 32 }),
      eur({ name: 'Van, 5-8 passengers', price: 45 }),
    ],
  },
  '/city-transfers': {
    type: 'City transfer',
    offers: [{ priceSpecification: eur({ '@type': 'PriceSpecification', minPrice: 25 }) }],
  },
  '/city-tours': {
    type: 'Private city tour',
    offers: [
      { priceSpecification: eur({ '@type': 'UnitPriceSpecification', price: 65, unitCode: 'HUR' }) },
    ],
  },
};

/** Service schema for one service page. */
export function serviceJsonLd(locale: string, path: string) {
  const { type, offers } = SERVICE_OFFERS[path];
  const { title, description } = (SEO_COPY[locale] ?? SEO_COPY.en)[path];
  const url = `${SITE_URL}/${locale}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: title,
    description,
    serviceType: type,
    url,
    areaServed: { '@type': 'City', name: 'Barcelona' },
    provider: { '@id': `${SITE_URL}/#organization` },
    offers: offers.map((offer) => ({ '@type': 'Offer', url, ...offer })),
  };
}

/** Organization and WebSite only: no fares, ratings, licence or contact claims. */
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: [...SEO_LOCALES],
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}
