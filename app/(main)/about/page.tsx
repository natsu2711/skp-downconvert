import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { SITE_NAME, SUPPORT_EMAIL, absoluteUrl } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'About Aoidos — Independent CAD & Audio Utility Studio',
  description:
    'Learn about Aoidos (aoidos.org), our privacy-first 60-minute auto-purge architecture, and our browser utilities for architects and audio creators.',
  alternates: { canonical: absoluteUrl('/about') },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="container max-w-3xl flex-1 py-14 space-y-6">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
          About {SITE_NAME}
        </p>
        <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
          Fast, Privacy-First Browser Utilities Built for Real Production Deadlines
        </h1>
        <p className="text-sm leading-7 text-muted-foreground sm:text-base">
          Aoidos (aoidos.org) is an independent web utility studio focused on solving sharp file-compatibility and audio-processing bottlenecks without forcing heavy desktop subscriptions or platform-locked plugins.
        </p>
        <div className="cad-card rounded-2xl p-6 space-y-3 text-sm leading-7 text-muted-foreground">
          <h2 className="font-heading text-lg font-bold text-foreground">Our Engineering Principles</h2>
          <p>• <strong className="text-foreground">Privacy by architecture:</strong> Local tools (like our SKP Version Checker) never upload your file. Cloud processing nodes automatically purge temporary files within 60 minutes.</p>
          <p>• <strong className="text-foreground">Cross-platform by default:</strong> Every utility runs cleanly on macOS (Apple Silicon &amp; Intel), Windows, and Linux browsers.</p>
          <p>• <strong className="text-foreground">Transparent pricing:</strong> Free daily access for lightweight tasks, with predictable pay-as-you-go packs and unlimited passes for studio workloads.</p>
        </div>
        <p className="text-sm text-muted-foreground">
          Questions or enterprise requests? Email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-primary underline">
            {SUPPORT_EMAIL}
          </a>{' '}
          or explore our{' '}
          <Link href="/skp-converter" className="font-bold text-primary underline">
            SKP Version Converter
          </Link>
          .
        </p>
      </main>
      <Footer />
    </div>
  );
}
