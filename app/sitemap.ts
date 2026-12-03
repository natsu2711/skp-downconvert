import { MetadataRoute } from 'next';
import { NON_DEFAULT_LOCALES, buildHrefLangAlternates } from '../lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || 'https://skp-downconvert.vercel.app';
  const now = new Date();
  const hrefLangs = buildHrefLangAlternates(baseUrl);

  const slugs = [
    'sketchup-2026-to-2020',
    'sketchup-2026-to-2017',
    'sketchup-2025-to-2020',
    'sketchup-2025-to-2017',
    'sketchup-2024-to-2020',
    'sketchup-2024-to-2017',
    'sketchup-2026-to-2022',
    'sketchup-2025-to-2022',
  ];

  const localizedPages = NON_DEFAULT_LOCALES.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
    alternates: {
      languages: hrefLangs,
    },
  }));

  const subPages = slugs.map((slug) => ({
    url: `${baseUrl}/convert/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: 1.0,
      alternates: {
        languages: hrefLangs,
      },
    },
    ...localizedPages,
    ...subPages,
  ];
}
