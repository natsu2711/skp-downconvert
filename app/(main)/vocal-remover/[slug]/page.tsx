import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import VocalStudioPage from '../../../../components/vocal/VocalStudioPage';
import {
  VOCAL_WORKFLOWS,
  getVocalWorkflowBySlug,
} from '../../../../lib/vocal-workflows';
import { SITE_NAME, absoluteUrl, buildBreadcrumbJsonLd } from '../../../../lib/site';

interface PageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return VOCAL_WORKFLOWS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const data = getVocalWorkflowBySlug(params.slug);
  if (!data) return { title: 'Not Found' };

  return {
    title: data.title,
    description: data.desc,
    alternates: {
      canonical: absoluteUrl(`/vocal-remover/${data.slug}`),
    },
    openGraph: {
      title: data.title,
      description: data.desc,
      url: absoluteUrl(`/vocal-remover/${data.slug}`),
      siteName: SITE_NAME,
      type: 'website',
    },
  };
}

export default function VocalWorkflowSlugPage({ params }: PageProps) {
  const data = getVocalWorkflowBySlug(params.slug);
  if (!data) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Aoidos', path: '/' },
    { name: 'VocalSplit AI', path: '/vocal-remover' },
    { name: data.h1, path: `/vocal-remover/${data.slug}` },
  ]);

  return (
    <div className="min-h-dvh bg-[#070b14] text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <VocalStudioPage
        customH1={data.h1}
        customAccentH1={data.accentH1}
        customSubtitle={data.desc}
        badgeText={data.badge}
        defaultAuditMode={data.mode}
      />
    </div>
  );
}
