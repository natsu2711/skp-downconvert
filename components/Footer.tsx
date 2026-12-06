'use client';

import React from 'react';
import Link from 'next/link';
import {
  ALL_LOCALES,
  LOCALE_META,
  Locale,
  getLocalePath,
} from '../lib/i18n';
import { BrandCubeMark } from './Navbar';

export default function Footer({ locale = 'en' }: { locale?: Locale }) {
  return (
    <footer className="border-t border-border bg-card py-12 text-xs text-muted-foreground">
      <div className="container space-y-8">
        {/* Multi-Tool & Resource Directory (Internal PageRank Hub) */}
        <div className="grid gap-8 border-b border-border/70 pb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-cta text-white shadow-sm">
                <BrandCubeMark className="h-4 w-4" />
              </span>
              <div>
                <span className="font-heading text-sm font-extrabold text-foreground">
                  Aoidos<span className="text-primary">.org</span>
                </span>
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-muted-foreground">
                  Online Utility Studio
                </p>
              </div>
            </Link>
            <p className="leading-6 text-muted-foreground">
              Fast, private browser utilities for 3D architects, engineers, and audio creators. All uploaded files are auto-purged within 60 minutes.
            </p>
          </div>

          <div>
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-foreground">
              Online Tools
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/skp-converter" className="hover:text-primary">
                  SKP Version Converter
                </Link>
              </li>
              <li>
                <Link href="/tools/sketchup-version-checker" className="hover:text-primary">
                  Free SKP Version Checker
                </Link>
              </li>
              <li>
                <Link href="/vocal-remover" className="hover:text-primary">
                  VocalSplit AI Vocal Remover
                </Link>
              </li>
              <li>
                <Link href="/convert/sketchup-2026-to-2020" className="hover:text-primary">
                  SketchUp 2026 to 2020
                </Link>
              </li>
              <li>
                <Link href="/convert/sketchup-2026-to-2017" className="hover:text-primary">
                  SketchUp 2026 to 2017 Make
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-foreground">
              Guides &amp; Fixes
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/guides" className="hover:text-primary">
                  All SketchUp Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/fix-file-created-in-newer-version-of-sketchup"
                  className="hover:text-primary"
                >
                  Fix “Newer Version of SketchUp”
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/eneroth-open-newer-version-mac-alternative"
                  className="hover:text-primary"
                >
                  Eneroth Mac Alternative
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/sketchup-save-as-older-version-missing-fix"
                  className="hover:text-primary"
                >
                  Save As Older Version Missing
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/sketchup-version-history-and-file-format-guide"
                  className="hover:text-primary"
                >
                  SKP Version History Chart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-foreground">
              Trust &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Aoidos
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary">
                  Privacy Policy (60-Min Purge)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-primary">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Crawl-friendly language directory */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-b border-border/70 pb-6 sm:justify-start">
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-foreground">
            SKP Converter Languages
          </span>
          {ALL_LOCALES.map((loc) => (
            <Link
              key={loc}
              href={getLocalePath(loc)}
              className={`rounded-md px-2 py-1 transition-colors hover:bg-muted hover:text-primary ${
                loc === locale
                  ? 'bg-accent font-bold text-accent-foreground'
                  : 'font-medium'
              }`}
            >
              {LOCALE_META[loc].nativeName}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-heading text-xs font-bold text-foreground">
              © {new Date().getFullYear()} Aoidos (aoidos.org)
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Systems Operational
            </span>
          </div>

          <p className="text-center sm:text-right">
            Independent web utility studio. Not affiliated with Trimble Inc. SketchUp is a
            registered trademark of Trimble Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
