import type { ReactNode } from 'react';
import { isLocale } from '@/i18n/locales';
import { RootDocument } from '@/screens/document';
import { localeParams } from '@/screens/pages';

export { viewport } from '@/screens/document';
export const dynamicParams = false;
export const generateStaticParams = localeParams;

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <RootDocument locale={isLocale(locale) ? locale : undefined}>{children}</RootDocument>;
}
