import React from 'react';
import type { Metadata } from 'next';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { SUPPORT_EMAIL, absoluteUrl } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy — 60-Minute Auto-Purge & Zero Training',
  description:
    'Aoidos Privacy Policy: how we encrypt uploads over TLS 1.3, purge temporary .skp and audio files within 60 minutes, and protect user account data.',
  alternates: { canonical: absoluteUrl('/privacy') },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="container max-w-3xl flex-1 py-14 space-y-6 text-sm leading-7 text-muted-foreground">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
          Effective Date: December 6, 2026
        </p>
        <h1 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
          Privacy Policy
        </h1>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">1. Uploaded Files &amp; 60-Minute Auto-Purge</h2>
          <p>
            Files uploaded to Aoidos utilities (including .skp 3D models and audio/video files) are processed exclusively to complete your requested conversion or stem separation. All temporary source and output files are stored ephemerally and automatically deleted from our processing nodes within 60 minutes. We never sell, publish, or train AI models on user files.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">2. Local Client-Side Tools</h2>
          <p>
            Our SKP File Version Checker inspects only the binary file header locally inside your browser memory. The file is never transmitted to our servers.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">3. Account &amp; Payment Data</h2>
          <p>
            When you sign in via Supabase Auth or purchase credits/passes via Stripe, we store only your email address, plan status, credit balance, and non-sensitive conversion metadata (file size, version pair, timestamps). Payment card details are handled directly by Stripe and never touch Aoidos servers.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-foreground">4. Data Deletion Requests</h2>
          <p>
            To delete your account or request data export at any time, contact{' '}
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
