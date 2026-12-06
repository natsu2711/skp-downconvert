import React from 'react';
import type { Metadata } from 'next';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { SUPPORT_EMAIL, absoluteUrl } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'Refund Policy — Failed Conversion Protection',
  description:
    'Aoidos Refund Policy: zero-risk credit protection for failed conversions and fair 7-day refund terms for unused credit packs and passes.',
  alternates: { canonical: absoluteUrl('/refund-policy') },
};

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="container max-w-3xl flex-1 py-14 space-y-6 text-sm leading-7 text-muted-foreground">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
          Fair &amp; Transparent Billing
        </p>
        <h1 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
          Refund Policy
        </h1>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">1. Failed Conversions Are Never Charged</h2>
          <p>
            If a file fails to convert or cannot be opened cleanly in your chosen target SketchUp release, email us within 7 days with your order email and we will restore your credit or issue a full refund.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">2. Unused Packs &amp; Passes</h2>
          <p>
            Unused 5-File Credit Packs, Monthly Pro passes, or Annual Pro passes purchased within the past 7 days are eligible for a 100% refund upon request—no complicated forms required.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">3. How to Request a Refund</h2>
          <p>
            Email{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-primary underline">
              {SUPPORT_EMAIL}
            </a>{' '}
            with your account email address. Refunds are processed back to your original Stripe payment method within 3–5 business days.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
