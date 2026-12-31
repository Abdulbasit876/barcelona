import type { Metadata } from 'next';
import { pageAlternates, serviceJsonLd } from '../../../lib/seo';

export function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Metadata {
  return {
    ...pageAlternates(locale, '/cruise-port-transfers'),
  };
}

export default function Layout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(locale, '/cruise-port-transfers')) }}
      />
      {children}
    </>
  );
}
