import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '../../../../components/SiteHeader';
import Footer from '../../../../components/Footer';
import SkpVersionCheckerClient from '../../../../components/SkpVersionCheckerClient';
import {
  SITE_NAME,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '../../../../lib/site';

export const metadata: Metadata = {
  title: 'Free SketchUp (.SKP) File Version Checker Online — Zero Upload',
  description:
    'Check which SketchUp version created any .skp file instantly without opening SketchUp or uploading your model. 100% browser-local header inspection + SketchUp 8 to 2026 compatibility chart.',
  keywords: [
    'sketchup file version checker',
    'check skp file version online',
    'what version of sketchup is this file',
    'skp header inspector',
    'sketchup version detector free',
  ],
  alternates: {
    canonical: absoluteUrl('/tools/sketchup-version-checker'),
  },
  openGraph: {
    title: 'Free SketchUp (.SKP) File Version Checker Online — Zero Upload',
    description:
      'Identify the SketchUp release (2026, 2025, 2024, 2021+ versionless vs 2017–2020 legacy) locally in your browser in milliseconds.',
    url: absoluteUrl('/tools/sketchup-version-checker'),
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
};

const CHECKER_FAQS = [
  {
    q: 'How do I check what version of SketchUp a .skp file is without opening SketchUp?',
    a: 'Drop the .skp file into the Aoidos SKP Version Checker above. It reads the first 8 KB header directly inside your browser—no upload required—and detects whether the file uses Trimble’s 2021–2026 versionless ZIP container or a legacy 2017–2020 binary header.',
  },
  {
    q: 'Is my 3D model uploaded to a server during version checking?',
    a: 'No. The SKP Version Checker runs 100% client-side in your browser RAM. Even confidential 500 MB+ architectural models are inspected locally in under 10 milliseconds with zero network upload.',
  },
  {
    q: 'What should I do if the file is SketchUp 2021–2026 and I have SketchUp 2020 or 2017?',
    a: 'Click the "Downconvert This File Now" button after inspection to open our SketchUp Version Converter and rewrite the native .skp schema for SketchUp 2020, 2017 Make, or SketchUp 8.',
  },
];

const COMPAT_ROWS = [
  ['SketchUp 2026', '26.x', 'Versionless ZIP (PK)', '2021 – 2026', 'Needs downconvert for ≤2020'],
  ['SketchUp 2025', '25.x', 'Versionless ZIP (PK)', '2021 – 2026', 'Needs downconvert for ≤2020'],
  ['SketchUp 2024', '24.x', 'Versionless ZIP (PK)', '2021 – 2026', 'Desktop legacy Save-As removed'],
  ['SketchUp 2021–2023', '21.x – 23.x', 'Versionless ZIP (PK)', '2021 – 2026', 'First versionless SKP format'],
  ['SketchUp 2020', '20.x', 'Legacy Binary (OLE)', '2020 – 2026', 'Last classic perpetual schema'],
  ['SketchUp 2018–2019', '18.x – 19.x', 'Legacy Binary (OLE)', 'Same year – 2026', 'Legacy layers & sections'],
  ['SketchUp Make 2017', '17.2', 'Legacy Binary (OLE)', '2017 – 2026', 'Final free desktop SketchUp'],
  ['SketchUp 8', '8.0', 'Legacy Binary (OLE)', '8 – 2026', 'Universal legacy CAD baseline'],
];

export default function SkpVersionCheckerPage() {
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Aoidos Free SKP File Version Checker',
    url: absoluteUrl('/tools/sketchup-version-checker'),
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Aoidos', path: '/' },
    { name: 'Tools', path: '/tools/sketchup-version-checker' },
    { name: 'SKP Version Checker', path: '/tools/sketchup-version-checker' },
  ]);
  const faqJsonLd = buildFaqJsonLd(CHECKER_FAQS);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <SiteHeader active="checker" />

      <main className="flex-1">
        <section className="border-b border-border/80 bg-blueprint-grid py-12 md:py-16">
          <div className="container max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              100% Free · Client-Side · Zero Upload
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              SketchUp (.SKP) File Version Checker
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Instantly check which SketchUp version created any .skp model directly inside your browser—no SketchUp installation, no login, and no file upload required.
            </p>
          </div>

          <div className="container mt-8">
            <SkpVersionCheckerClient />
          </div>
        </section>

        {/* Reference Table (High GEO / Backlink Value) */}
        <section className="container py-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              SketchUp File Format &amp; Version Compatibility Matrix (2013–2026)
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Use this engineering table to verify whether your colleague or client can open your .skp file without downconverting first.
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead className="border-b border-border bg-muted/60 font-mono-tech text-[11px] uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3.5">Release</th>
                    <th className="px-4 py-3.5">Header Build</th>
                    <th className="px-4 py-3.5">Container Type</th>
                    <th className="px-4 py-3.5">Opens Natively In</th>
                    <th className="px-4 py-3.5">Compatibility Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {COMPAT_ROWS.map((row) => (
                    <tr key={row[0]} className="hover:bg-muted/30">
                      <td className="px-4 py-3 font-bold text-foreground">{row[0]}</td>
                      <td className="px-4 py-3 font-mono-tech text-primary">{row[1]}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row[2]}</td>
                      <td className="px-4 py-3 font-medium text-foreground">{row[3]}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-accent/40 p-6">
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Need to open a 2024–2026 file in SketchUp 2020 or 2017?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Convert your .skp file online in 3 seconds with native textures, scenes, and components preserved.
                </p>
              </div>
              <Link
                href="/skp-converter"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm hover:opacity-95"
              >
                <span>Open SKP Version Converter</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="container pb-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {CHECKER_FAQS.map((item) => (
                <article key={item.q} className="cad-card rounded-2xl p-5">
                  <h3 className="font-heading text-base font-bold text-foreground">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.a}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
