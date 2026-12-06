import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Box,
  FileSearch,
  AudioWaveform,
  BookOpen,
  ShieldCheck,
  Zap,
  Globe,
} from 'lucide-react';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import { SITE_NAME, SITE_URL, absoluteUrl } from '../../lib/site';
import { POPULAR_PAIR_GROUPS } from '../../lib/skp-pairs';
import { GUIDES } from '../../lib/guides';

export const metadata: Metadata = {
  title: 'Aoidos — Free Online SketchUp Version Converter, SKP Checker & AI Vocal Remover',
  description:
    'Aoidos (aoidos.org) is a fast, privacy-first online utility studio. Downconvert SketchUp 2026/2025/2024 .skp files to 2020/2017, inspect .skp headers locally, and isolate audio vocals online.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Aoidos — Fast, Private Online File & Audio Studio Utilities',
    description:
      'Convert newer SketchUp (.skp) files to older versions, check .skp version headers locally without upload, and isolate vocals from songs or podcasts online.',
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
};

export default function AoidosHubHomePage() {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Independent online file conversion, CAD compatibility, and neural audio utility studio.',
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Aoidos Online Utilities',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'SketchUp Version Converter Online (2026 to 2017)',
        url: absoluteUrl('/skp-converter'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Free SKP File Version Checker (Client-Side)',
        url: absoluteUrl('/tools/sketchup-version-checker'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'VocalSplit AI — Online Vocal Remover & Stem Isolator',
        url: absoluteUrl('/vocal-remover'),
      },
    ],
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <SiteHeader active="hub" />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/80 bg-blueprint-grid py-16 md:py-22">
          <div className="container max-w-5xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/90 px-3.5 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-primary shadow-sm">
              <span className="h-2 w-2 rounded-full bg-cta" />
              Aoidos · Fast Browser Utilities
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl md:leading-[1.06]">
              Precision Online Tools for{' '}
              <span className="bg-gradient-to-r from-primary to-cta bg-clip-text text-transparent">
                3D CAD &amp; Audio Creators
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Convert newer SketchUp (.skp) models to older releases without SketchUp Pro, inspect .skp headers locally with zero upload, or isolate clean vocals and dialogue from any track.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/skp-converter"
                className="inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-sm font-bold text-cta-foreground shadow-md shadow-cta/25 transition-all hover:-translate-y-0.5 hover:bg-cta-hover"
              >
                <span>Open SKP Version Converter</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/tools/sketchup-version-checker"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3.5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <FileSearch className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Free SKP Version Checker</span>
              </Link>
              <Link
                href="/vocal-remover"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3.5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <AudioWaveform className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>VocalSplit AI Studio</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Core Utility Suite */}
        <section className="container py-16">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
                Flagship Studio Suite
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Choose a Browser Utility
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Zero software installs · Works on macOS, Windows &amp; Linux · 60-minute auto-purge
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* Tool 1: SKP Converter */}
            <article className="cad-card flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/25">
                    <Box className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-cta/10 px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase text-cta">
                    Most Popular
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  SketchUp Version Converter
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Downconvert SketchUp 2026, 2025, 2024, 2023, 2022, or 2021 .skp models to SketchUp 2020, 2017 Make, or SketchUp 8 in seconds while preserving textures, scenes, and components.
                </p>
                <ul className="mt-4 space-y-1.5 font-mono-tech text-xs text-muted-foreground">
                  <li>• 45 direct version-pair presets</li>
                  <li>• 10 languages · Up to 200 MB models</li>
                  <li>• Works on macOS &amp; Windows</li>
                </ul>
              </div>
              <Link
                href="/skp-converter"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground transition-opacity hover:opacity-95"
              >
                <span>Launch SKP Converter</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            {/* Tool 2: Free SKP Version Checker */}
            <article className="cad-card flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/25">
                    <FileSearch className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                    100% Free · No Login
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  SKP File Version Checker
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Instantly identify which SketchUp version created any .skp file without uploading it. Parses binary OLE and 2021+ versionless ZIP headers locally in browser memory.
                </p>
                <ul className="mt-4 space-y-1.5 font-mono-tech text-xs text-muted-foreground">
                  <li>• Zero file upload (100% local privacy)</li>
                  <li>• Detects exact internal schema header</li>
                  <li>• Includes 2013–2026 compatibility chart</li>
                </ul>
              </div>
              <Link
                href="/tools/sketchup-version-checker"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/40 bg-accent text-sm font-bold text-accent-foreground transition-colors hover:bg-primary hover:text-white"
              >
                <span>Check .SKP Version Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            {/* Tool 3: VocalSplit AI */}
            <article className="cad-card flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm shadow-violet-600/25">
                    <AudioWaveform className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-violet-500/10 px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase text-violet-600 dark:text-violet-300">
                    Neural Audio DSP
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  VocalSplit AI Remover
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Separate lead vocals, spoken dialogue, and instrumental tracks from MP3, WAV, MP4, or MOV files with live A/B DAW previewing and neural stem separation.
                </p>
                <ul className="mt-4 space-y-1.5 font-mono-tech text-xs text-muted-foreground">
                  <li>• Clean podcast &amp; interview noise</li>
                  <li>• Extract acapellas or karaoke tracks</li>
                  <li>• Direct MP4/MOV video audio support</li>
                </ul>
              </div>
              <Link
                href="/vocal-remover"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-bold text-foreground transition-colors hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300"
              >
                <span>Open VocalSplit AI</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>

        {/* Direct High-Intent SKP Version Shortcuts */}
        <section className="border-y border-border/80 bg-muted/35 py-14">
          <div className="container">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
                  Popular SketchUp Version Pairs
                </p>
                <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  Jump Straight to Your Exact Version Pair
                </h2>
              </div>
              <Link
                href="/skp-converter"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                <span>View Full Converter Workspace</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {POPULAR_PAIR_GROUPS.map((group) => (
                <div key={group.source} className="cad-card rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {group.source}
                    </h3>
                    <span className="rounded bg-primary/10 px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase text-primary">
                      {group.badge}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {group.links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-lg border border-border bg-background px-2.5 py-2 font-mono-tech text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Engineering Troubleshooting Guides */}
        <section className="container py-16">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-cta">
                Troubleshooting Playbooks
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Fix SketchUp Version Errors Fast
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              <span>Browse All Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="cad-card group flex flex-col justify-between rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-muted-foreground">
                    <span className="rounded bg-accent px-2 py-0.5 font-bold uppercase text-accent-foreground">
                      {guide.category}
                    </span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-base font-bold leading-snug text-foreground group-hover:text-primary">
                    {guide.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-6 text-muted-foreground">
                    {guide.heroSummary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Read Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Trust Pillars */}
        <section className="border-t border-border/80 bg-card/50 py-12">
          <div className="container grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  NDA-Safe 60-Minute Auto-Purge
                </h3>
                <p className="mt-1 text-xs leading-6 text-muted-foreground">
                  All cloud files travel over TLS 1.3 and are permanently purged within 60 minutes. Local header checks never leave your browser.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Zap className="mt-0.5 h-6 w-6 shrink-0 text-cta" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  Dedicated Cloud Compute Nodes
                </h3>
                <p className="mt-1 text-xs leading-6 text-muted-foreground">
                  Heavy CAD schema re-serialization and neural audio separation run on dedicated servers without slowing down your laptop.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Globe className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  True Cross-Platform Compatibility
                </h3>
                <p className="mt-1 text-xs leading-6 text-muted-foreground">
                  Runs identically in Safari, Chrome, Edge, and Firefox across macOS (Apple Silicon &amp; Intel), Windows, and Linux.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
