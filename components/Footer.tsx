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

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-border bg-card py-10 text-xs text-muted-foreground">
      <div className="container space-y-6">
        {/* Crawl-friendly language directory */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-border/70 pb-6 sm:justify-start">
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-foreground">
            Languages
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
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white">
              <BrandCubeMark className="h-4 w-4" />
            </span>
            <div>
              <span className="font-heading text-sm font-bold text-foreground">
                SKP Downconvert
              </span>
              <span className="ml-2 font-mono-tech text-[11px]">
                © {new Date().getFullYear()}
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Systems Operational
            </span>
          </div>

          <p className="text-center sm:text-right">
            Independent CAD utility. Not affiliated with Trimble Inc. SketchUp is a
            registered trademark of Trimble Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
