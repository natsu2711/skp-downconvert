import React from 'react';
import type { Metadata } from 'next';
import SkpConverterPage from '../../../components/SkpConverterPage';
import { buildHrefLangAlternates } from '../../../lib/i18n';
import { LOCALIZED_MARKETING } from '../../../lib/i18n-sections';
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
} from '../../../lib/site';

export const metadata: Metadata = {
  title: 'SketchUp Version Converter Online — Downconvert .SKP (2026 to 2017/2020)',
  description:
    'Convert newer SketchUp (.skp) files (2026, 2025, 2024, 2023) to older versions (2020, 2019, 2018, 2017 Make, SketchUp 8) online in 3 seconds. Works on Mac & Windows without SketchUp Pro.',
  keywords: [
    'convert sketchup to older version online',
    'sketchup version converter',
    'downconvert skp online',
    'open sketchup 2026 in sketchup 2020',
    'convert skp to 2017 online',
    'this file was created in a newer version of sketchup fix',
  ],
  alternates: {
    canonical: absoluteUrl('/skp-converter'),
    languages: buildHrefLangAlternates(SITE_URL),
  },
  openGraph: {
    title: 'SketchUp Version Converter Online | Downconvert .SKP (2026 to 2017)',
    description:
      'Instantly convert SketchUp 2026/2025/2024 .skp files to SketchUp 2020 or 2017 Make online with textures, scenes, and components intact.',
    url: absoluteUrl('/skp-converter'),
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
};

export default function SkpConverterMainPage() {
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Aoidos SketchUp Version Converter',
    url: absoluteUrl('/skp-converter'),
    applicationCategory: 'DesignApplication',
    operatingSystem: 'All',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Daily Tier (1 conversion/day up to 20 MB)',
        price: '0.00',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: '5-File Credit Pack (Up to 200 MB, Never Expires)',
        price: '4.90',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: 'Monthly Pro Unlimited (30 Days)',
        price: '9.90',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: 'Annual Pro Unlimited (365 Days)',
        price: '24.90',
        priceCurrency: 'USD',
      },
    ],
  };

  const faqJsonLd = buildFaqJsonLd(LOCALIZED_MARKETING.en.faqs);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Aoidos', path: '/' },
    { name: 'SKP Version Converter', path: '/skp-converter' },
  ]);
  const howToJsonLd = buildHowToJsonLd({
    name: 'How to Convert a SketchUp File to an Older Version Online',
    description:
      'Downconvert SketchUp 2026, 2025, or 2024 .skp files to SketchUp 2020 or 2017 Make directly in your browser.',
    steps: [
      {
        name: 'Upload your .skp model',
        text: 'Drag and drop your SketchUp 2021–2026 file (up to 200 MB) into the workspace for instant free version header inspection.',
      },
      {
        name: 'Pick your target legacy release',
        text: 'Select SketchUp 2020, SketchUp Make 2017, 2018, 2019, or SketchUp 8 to match the opening machine.',
      },
      {
        name: 'Convert and download editable SKP',
        text: 'Click Convert to rewrite the native SKP schema in seconds with materials, components, tags, and camera scenes preserved.',
      },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <SkpConverterPage locale="en" />
    </>
  );
}
