import type { Metadata } from 'next';
import { pageAlternates } from '../../../lib/seo';

export function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Metadata {
  return {
    ...pageAlternates(locale, '/cancellation-refund-policy'),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
