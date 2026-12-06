import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HtmlShell from '../../components/HtmlShell';
import { LOCALE_META, NON_DEFAULT_LOCALES, Locale } from '../../lib/i18n';
import { SITE_URL } from '../../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

function isSupportedNonDefaultLocale(
  value: string
): value is Exclude<Locale, 'en'> {
  return (NON_DEFAULT_LOCALES as string[]).includes(value);
}

export default function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isSupportedNonDefaultLocale(params.locale)) {
    notFound();
  }

  const htmlLang = LOCALE_META[params.locale].hrefLang;
  return <HtmlShell lang={htmlLang}>{children}</HtmlShell>;
}
