import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { GUIDES } from '../../../lib/guides';
import { SITE_NAME, absoluteUrl, buildBreadcrumbJsonLd } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'SketchUp Compatibility Guides & Version Error Fixes (2026)',
  description:
    'Step-by-step engineering guides to fix "This file was created in a newer version of SketchUp", macOS alternatives to Eneroth Open Newer Version, and SKP format history.',
  alternates: {
    canonical: absoluteUrl('/guides'),
  },
  openGraph: {
    title: 'SketchUp Compatibility Guides & Version Error Fixes',
    description:
      'Proven tutorials for opening SketchUp 2026/2025/2024 files in SketchUp 2020 and Make 2017 on macOS and Windows.',
    url: absoluteUrl('/guides'),
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function GuidesIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Aoidos', path: '/' },
    { name: 'Guides', path: '/guides' },
  ]);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader active="guides" />

      <main className="flex-1">
        <section className="border-b border-border/80 bg-blueprint-grid py-14">
          <div className="container max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-primary/25 bg-accent px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
              Engineering Playbooks
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              SketchUp Version Compatibility &amp; Troubleshooting Guides
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Actionable tutorials written for architects, woodworkers, interior studios, and Mac users dealing with SketchUp version lock errors.
            </p>
          </div>
        </section>

        <section className="container py-14">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="cad-card group flex flex-col justify-between rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-xs text-muted-foreground">
                    <span className="rounded bg-accent px-2.5 py-0.5 font-bold uppercase text-accent-foreground">
                      {guide.category}
                    </span>
                    <span>
                      {guide.readTime} · Updated {guide.updatedAt}
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-bold leading-snug text-foreground group-hover:text-primary">
                    {guide.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    {guide.heroSummary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Read Full Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
