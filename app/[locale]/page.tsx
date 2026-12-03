import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SkpConverterPage from '../../components/SkpConverterPage';
import {
  DICTIONARY,
  LOCALE_META,
  NON_DEFAULT_LOCALES,
  Locale,
  buildHrefLangAlternates,
} from '../../lib/i18n';

interface Props {
  params: { locale: string };
}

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
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || 'https://skp-downconvert.vercel.app';

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: copy.keywords,
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: buildHrefLangAlternates(baseUrl),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: `${baseUrl}/${locale}`,
      siteName: 'SKP Downconvert',
      locale: LOCALE_META[locale].hrefLang,
      type: 'website',
    },
  };
}

export default function LocalizedHomePage({ params }: Props) {
  if (!isSupportedNonDefaultLocale(params.locale)) {
    notFound();
  }

  return <SkpConverterPage locale={params.locale} />;
}
