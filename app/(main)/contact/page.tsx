import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { SUPPORT_EMAIL, absoluteUrl } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'Contact Support',
  description:
    'Contact Aoidos (aoidos.org) support for SketchUp conversion assistance, large BIM file requests, billing questions, or bug reports.',
  alternates: { canonical: absoluteUrl('/contact') },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="container max-w-3xl flex-1 py-14 space-y-6">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
          Support &amp; Feedback
        </p>
        <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
          Contact Aoidos Support
        </h1>
        <p className="text-sm leading-7 text-muted-foreground sm:text-base">
          Need help converting a complex architectural model, requesting a refund, or suggesting a new browser utility? Reach our engineering team directly:
        </p>
        <div className="cad-card rounded-2xl p-6 space-y-3 text-sm">
          <div>
            <span className="font-mono-tech text-xs font-bold uppercase text-muted-foreground">
              Email Support
            </span>
            <p className="mt-1 text-base font-bold text-primary">
              <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>
          <p className="text-xs leading-6 text-muted-foreground">
            Typical response time: under 24 hours on business days. For SketchUp troubleshooting, please include your source version, target version, and approximate file size.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/guides"
            className="rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-bold text-foreground hover:border-primary"
          >
            Browse Troubleshooting Guides
          </Link>
          <Link
            href="/refund-policy"
            className="rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-bold text-foreground hover:border-primary"
          >
            View Refund Policy
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
