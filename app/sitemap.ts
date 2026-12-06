import { MetadataRoute } from 'next';
import { NON_DEFAULT_LOCALES, buildHrefLangAlternates } from '../lib/i18n';
import { ALL_SKP_PAIRS } from '../lib/skp-pairs';
import { GUIDES } from '../lib/guides';
import { VOCAL_WORKFLOWS } from '../lib/vocal-workflows';
import { SITE_URL } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const hrefLangs = buildHrefLangAlternates(SITE_URL);

  const corePages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/skp-converter`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
      alternates: { languages: hrefLangs },
    },
    {
      url: `${SITE_URL}/tools/sketchup-version-checker`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/vocal-remover`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  const localizedSkpPages: MetadataRoute.Sitemap = NON_DEFAULT_LOCALES.map(
    (locale) => ({
      url: `${SITE_URL}/${locale}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: { languages: hrefLangs },
    })
  );

  const skpPairPages: MetadataRoute.Sitemap = ALL_SKP_PAIRS.map((pair) => ({
    url: `${SITE_URL}/convert/${pair.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: pair.tier === 'core' ? 0.85 : 0.75,
  }));

  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const vocalPages: MetadataRoute.Sitemap = VOCAL_WORKFLOWS.map((w) => ({
    url: `${SITE_URL}/vocal-remover/${w.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const trustPages: MetadataRoute.Sitemap = [
    '/about',
    '/privacy',
    '/terms',
    '/refund-policy',
    '/contact',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.4,
  }));

  return [
    ...corePages,
    ...localizedSkpPages,
    ...skpPairPages,
    ...guidePages,
    ...vocalPages,
    ...trustPages,
  ];
}
