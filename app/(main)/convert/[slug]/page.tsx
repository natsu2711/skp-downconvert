import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SkpConverterPage from '../../../../components/SkpConverterPage';
import { ALL_SKP_PAIRS, getSkpPairBySlug } from '../../../../lib/skp-pairs';
import {
  SITE_NAME,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '../../../../lib/site';

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return ALL_SKP_PAIRS.map((pair) => ({ slug: pair.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pair = getSkpPairBySlug(params.slug);
  if (!pair) {
    return { title: 'Not Found' };
  }

  const targetLabel =
    pair.target === '2017'
      ? 'SketchUp 2017 Make'
      : pair.target === '8'
      ? 'SketchUp 8'
      : `SketchUp ${pair.target}`;

  const title = `Convert SketchUp ${pair.source} to ${pair.target} Online — Free .SKP Downconverter`;
  const description = `Fix "created in a newer version of SketchUp" error: convert SketchUp ${pair.source} (.skp) to ${targetLabel} online in 3 seconds on Mac or Windows. Native materials, scenes & components intact.`;

  return {
    title,
    description,
    keywords: [
      `convert sketchup ${pair.source} to ${pair.target}`,
      `sketchup ${pair.source} to ${pair.target} online`,
      `open sketchup ${pair.source} in ${pair.target}`,
      `downconvert skp ${pair.source} to ${pair.target}`,
      `save sketchup ${pair.source} as ${pair.target}`,
    ],
    alternates: {
      canonical: absoluteUrl(`/convert/${pair.slug}`),
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/convert/${pair.slug}`),
      siteName: SITE_NAME,
      type: 'website',
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
  };
}

export default function ConvertSlugPage({ params }: Props) {
  const pair = getSkpPairBySlug(params.slug);
  if (!pair) {
    notFound();
  }

  const targetLabel =
    pair.target === '2017'
      ? 'SketchUp 2017 Make'
      : pair.target === '8'
      ? 'SketchUp 8'
      : `SketchUp ${pair.target}`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Aoidos', path: '/' },
    { name: 'SKP Converter', path: '/skp-converter' },
    { name: `SketchUp ${pair.source} to ${pair.target}`, path: `/convert/${pair.slug}` },
  ]);

  const faqJsonLd = buildFaqJsonLd(pair.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SkpConverterPage
        locale="en"
        presetSource={pair.source}
        presetTarget={pair.target}
        pairConfig={pair}
        breadcrumbLabel={`SketchUp ${pair.source} to ${pair.target}`}
        customH1={`Convert SketchUp ${pair.source} to ${targetLabel}`}
        customSubtitle={`Downconvert SketchUp ${pair.source} (.skp) files into editable ${targetLabel} models online—works on macOS & Windows with materials and scenes preserved.`}
      />
    </>
  );
}
