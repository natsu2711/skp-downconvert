import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import SiteHeader from '../../../../components/SiteHeader';
import Footer from '../../../../components/Footer';
import { GUIDES, getGuideBySlug } from '../../../../lib/guides';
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
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug);
  if (!guide) return { title: 'Not Found' };

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: guide.keywords,
    alternates: {
      canonical: absoluteUrl(`/guides/${guide.slug}`),
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: absoluteUrl(`/guides/${guide.slug}`),
      siteName: SITE_NAME,
      type: 'article',
      publishedTime: guide.updatedAt,
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
  };
}

export default function GuideDetailPage({ params }: Props) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.updatedAt,
    dateModified: guide.updatedAt,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: { '@type': 'Organization', name: SITE_NAME },
    mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Aoidos', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: guide.category, path: `/guides/${guide.slug}` },
  ]);

  const faqJsonLd = buildFaqJsonLd(guide.faqs);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <SiteHeader active="guides" />

      <main className="flex-1">
        <article className="container max-w-4xl py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Link href="/" className="hover:text-primary">
              Aoidos
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/guides" className="hover:text-primary">
              Guides
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-foreground">{guide.category}</span>
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-3 font-mono-tech text-xs text-muted-foreground">
            <span className="rounded-full bg-accent px-3 py-1 font-bold uppercase text-accent-foreground">
              {guide.category}
            </span>
            <span>{guide.readTime}</span>
            <span>· Updated {guide.updatedAt}</span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl md:leading-[1.12]">
            {guide.title}
          </h1>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            {guide.heroSummary}
          </p>

          {/* Inline Fast-Action CTA Banner */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-gradient-to-r from-accent/70 to-card p-5">
            <div>
              <p className="font-heading text-base font-bold text-foreground">
                Need your .skp file converted right now?
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Works on macOS &amp; Windows · Preserves textures, scenes &amp; components · 60-min auto-purge
              </p>
            </div>
            <Link
              href={guide.ctaHref}
              className="inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-2.5 text-sm font-bold text-cta-foreground shadow-sm hover:bg-cta-hover"
            >
              <span>{guide.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Article Body Sections */}
          <div className="mt-10 space-y-10">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-7 text-muted-foreground sm:text-base">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2.5 rounded-xl border border-border bg-card p-5 text-sm text-foreground">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="rounded-xl border border-primary/30 bg-accent/40 p-4">
                    <p className="font-heading text-sm font-bold text-foreground">
                      {sec.callout.title}
                    </p>
                    <p className="mt-1 text-xs leading-6 text-muted-foreground sm:text-sm">
                      {sec.callout.body}{' '}
                      <Link
                        href="/tools/sketchup-version-checker"
                        className="font-bold text-primary underline"
                      >
                        Open Free SKP Version Checker →
                      </Link>
                    </p>
                  </div>
                )}
              </section>
            ))}

            {guide.comparisonTable && (
              <section className="space-y-3">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  Quick Method Comparison
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                    <thead className="border-b border-border bg-muted/60 font-mono-tech text-[11px] uppercase tracking-wider text-muted-foreground">
                      <tr>
                        {guide.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-4 py-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {guide.comparisonTable.rows.map((row) => (
                        <tr key={row[0]} className="hover:bg-muted/25">
                          {row.map((cell, idx) => (
                            <td
                              key={`${row[0]}-${idx}`}
                              className={`px-4 py-3 ${
                                idx === 0
                                  ? 'font-bold text-foreground'
                                  : 'text-muted-foreground'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* FAQs */}
            <section className="space-y-4 border-t border-border pt-8">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {guide.faqs.map((faq) => (
                  <div key={faq.q} className="cad-card rounded-xl p-5">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {faq.q}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Direct Pairs */}
            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-heading text-lg font-bold text-foreground">
                Direct Conversion Tools Mentioned in This Guide
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {guide.relatedPairs.map((pair) => (
                  <Link
                    key={pair.href}
                    href={pair.href}
                    className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 font-mono-tech text-xs font-bold text-foreground hover:border-primary hover:text-primary"
                  >
                    <span>{pair.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
