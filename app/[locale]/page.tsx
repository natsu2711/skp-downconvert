import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SkpConverterPage from '../../components/SkpConverterPage';
import {
  DICTIONARY,
  LOCALE_META,
  NON_DEFAULT_LOCALES,
  Locale,
  buildHrefLangAlternates,
} from '../../lib/i18n';
import { LOCALIZED_MARKETING } from '../../lib/i18n-sections';
import { SITE_NAME, SITE_URL, buildFaqJsonLd } from '../../lib/site';

interface Props {
  params: { locale: string };
}

export const dynamicParams = false;

function isSupportedNonDefaultLocale(
  value: string
): value is Exclude<Locale, 'en'> {
  return (NON_DEFAULT_LOCALES as string[]).includes(value);
}

export async function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!isSupportedNonDefaultLocale(params.locale)) {
    return {};
  }

  const locale = params.locale;
  const copy = DICTIONARY[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: copy.keywords,
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: buildHrefLangAlternates(SITE_URL),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: `${SITE_URL}/${locale}`,
      siteName: SITE_NAME,
      locale: LOCALE_META[locale].hrefLang,
      type: 'website',
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
  };
}

export default function LocalizedHomePage({ params }: Props) {
  if (!isSupportedNonDefaultLocale(params.locale)) {
    notFound();
  }

  const faqJsonLd = buildFaqJsonLd(LOCALIZED_MARKETING[params.locale].faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SkpConverterPage locale={params.locale} />
    </>
  );
}
