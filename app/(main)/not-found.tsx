import React from 'react';
import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="container flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
          HTTP 404 · Page Not Found
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
          We couldn’t find that tool or conversion pair
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">
          The URL you requested does not match a valid tool or SketchUp version pair. Jump directly into one of our live utilities below:
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/skp-converter"
            className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm hover:opacity-95"
          >
            Open SKP Version Converter
          </Link>
          <Link
            href="/tools/sketchup-version-checker"
            className="rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold text-foreground hover:border-primary"
          >
            Free SKP Version Checker
          </Link>
          <Link
            href="/vocal-remover"
            className="rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold text-foreground hover:border-primary"
          >
            VocalSplit AI Remover
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
