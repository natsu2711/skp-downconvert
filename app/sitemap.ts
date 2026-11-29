import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || 'https://skp-downconvert.vercel.app';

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

  const subPages = slugs.map((slug) => ({
    url: `${baseUrl}/convert/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    ...subPages,
  ];
}
