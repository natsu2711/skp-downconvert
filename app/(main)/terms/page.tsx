import React from 'react';
import type { Metadata } from 'next';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { SUPPORT_EMAIL, absoluteUrl } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Aoidos (aoidos.org) Terms of Service covering acceptable use, intellectual property ownership, service availability, and trademark notice.',
  alternates: { canonical: absoluteUrl('/terms') },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="container max-w-3xl flex-1 py-14 space-y-6 text-sm leading-7 text-muted-foreground">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
          Effective Date: December 6, 2026
        </p>
        <h1 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
          Terms of Service
        </h1>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">1. Service Scope</h2>
          <p>
            Aoidos provides online file-format conversion, header inspection, and audio processing utilities on an “as-available” basis. You retain 100% ownership and copyright over all files you upload and download.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">2. Acceptable Use</h2>
          <p>
            You agree to upload only files you have the legal right to process and not to abuse automated endpoints, bypass daily quota controls, or attempt denial-of-service attacks against our conversion infrastructure.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">3. Independent Trademark Disclaimer</h2>
          <p>
            Aoidos is an independent software utility studio and is not affiliated with, endorsed by, or sponsored by Trimble Inc. SketchUp is a registered trademark of Trimble Inc. Always keep a backup copy of your original source files before converting.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">4. Contact</h2>
          <p>
            For legal or account inquiries, contact{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-primary underline">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
