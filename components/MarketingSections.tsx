'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Compass,
  Sofa,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  ExternalLink,
  Layers,
  Lock,
  Globe,
  Zap,
  ChevronDown,
  AlertTriangle,
  FileSearch,
  BookOpen,
} from 'lucide-react';
import { Locale, LocaleCopy } from '../lib/i18n';
import { LOCALIZED_MARKETING } from '../lib/i18n-sections';
import {
  POPULAR_PAIR_GROUPS,
  SKP_VERSIONS,
  SkpPairConfig,
  getRelatedSkpPairs,
} from '../lib/skp-pairs';

const TIMELINE_YEARS = [
  '8',
  '2017',
  '2018',
  '2019',
  '2020',
  '2021',
  '2022',
  '2023',
  '2024',
  '2025',
  '2026',
];

interface MarketingSectionsProps {
  locale?: Locale;
  t: LocaleCopy;
  pairConfig?: SkpPairConfig;
  onCheckout: (plan: string) => void;
  onOpenAuth?: () => void;
}

export default function MarketingSections({
  locale = 'en',
  t,
  pairConfig,
  onCheckout,
  onOpenAuth,
}: MarketingSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const m = LOCALIZED_MARKETING[locale] || LOCALIZED_MARKETING.en;
  const activeFaqs = pairConfig
    ? pairConfig.faqs.map((item, idx) => ({
        num: `0${idx + 1}`,
        q: item.q,
        a: item.a,
      }))
    : m.faqs;

  const relatedPairs = pairConfig ? getRelatedSkpPairs(pairConfig, 6) : [];
  const srcInfo = pairConfig ? SKP_VERSIONS[pairConfig.source] : null;
  const tgtInfo = pairConfig ? SKP_VERSIONS[pairConfig.target] : null;

  return (
    <>
      {/* Pair-Specific High-Information-Gain Technical Breakdown (Anti-Doorway SEO Moat) */}
      {pairConfig && srcInfo && tgtInfo && (
        <section className="container py-12">
          <div className="cad-card overflow-hidden rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cta/30 bg-cta/10 px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-cta">
                  Technical Compatibility Spec · v{srcInfo.majorNumber} → v{tgtInfo.majorNumber}
                </span>
                <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  SketchUp {pairConfig.source} to SketchUp {pairConfig.target} Schema Breakdown
                </h2>
              </div>
              <Link
                href="/tools/sketchup-version-checker"
                className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-accent px-3.5 py-2 text-xs font-bold text-accent-foreground transition-colors hover:bg-primary hover:text-white"
              >
                <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                Check .SKP Version Free
              </Link>
            </div>

            {/* Exact Error Dialog Box */}
            <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Error Dialog Resolved By This Converter
                  </p>
                  <p className="mt-1 font-mono-tech text-xs leading-6 text-foreground sm:text-sm">
                    “{pairConfig.exactErrorText}”
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              {pairConfig.keyChallenge}
            </p>

            {/* Source vs Target Engineering Comparison */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-background/70 p-5">
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-primary">
                  Source: SketchUp {srcInfo.year} (Schema {srcInfo.majorNumber} · {srcInfo.formatType})
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {srcInfo.releaseHighlight}
                </p>
                <h3 className="mt-4 font-heading text-sm font-bold text-foreground">
                  Preserved 100% Natively
                </h3>
                <ul className="mt-2 space-y-2 text-xs text-muted-foreground sm:text-sm">
                  {pairConfig.preservedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-background/70 p-5">
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-cta">
                  Target: SketchUp {tgtInfo.year} (Schema {tgtInfo.majorNumber} · {tgtInfo.formatType})
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {tgtInfo.releaseHighlight}
                </p>
                <h3 className="mt-4 font-heading text-sm font-bold text-foreground">
                  Automatic Backward Compatibility Adjustments
                </h3>
                <ul className="mt-2 space-y-2 text-xs text-muted-foreground sm:text-sm">
                  {pairConfig.adjustedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Sparkles
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contextual 6-Way Internal Links */}
            {relatedPairs.length > 0 && (
              <div className="mt-7 border-t border-border pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-foreground">
                    Related SketchUp Version Converters
                  </h3>
                  <Link
                    href="/guides/fix-file-created-in-newer-version-of-sketchup"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Read Full Error Fix Guide
                  </Link>
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedPairs.map((rp) => (
                    <Link
                      key={rp.slug}
                      href={`/convert/${rp.slug}`}
                      className="group flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 font-mono-tech text-xs font-bold text-foreground transition-colors hover:border-primary hover:bg-accent/50 hover:text-primary"
                    >
                      <span>
                        SketchUp {rp.source} → {rp.target}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bento Grid: Localized Engineering Advantages */}
      <section className="container py-14 md:py-18">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-accent px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
            {m.bentoBadge}
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-4xl">
            {m.bentoHeading}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          <article className="cad-card relative overflow-hidden rounded-2xl p-6 md:col-span-7 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              {m.bentoCards[0].title}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              {m.bentoCards[0].desc}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {m.bentoCards[0].pills.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-lg border border-primary/20 bg-accent/60 px-2.5 py-1 text-xs font-semibold text-accent-foreground"
                >
                  <Check className="h-3 w-3" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </article>

          <article className="cad-card relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-emerald-500/[0.06] p-6 md:col-span-5 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/25">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              {m.bentoCards[1].title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {m.bentoCards[1].desc}
            </p>
            <p className="mt-4 font-mono-tech text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {m.bentoCards[1].footer}
            </p>
          </article>

          <article className="cad-card relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-cta/[0.06] p-6 md:col-span-5 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cta text-white shadow-sm shadow-cta/25">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              {m.bentoCards[2].title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {m.bentoCards[2].desc}
            </p>
          </article>

          <article className="cad-card relative overflow-hidden rounded-2xl p-6 md:col-span-7 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground shadow-sm">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              {m.bentoCards[3].title}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              {m.bentoCards[3].desc}
            </p>
          </article>
        </div>
      </section>

      {/* Preset Version Matrix (pSEO Hub) */}
      <section id="versions" className="container py-10">
        <div className="cad-card rounded-2xl p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                {t.versionsHeading}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {t.versionsDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex w-fit items-center rounded-xl border border-primary/20 bg-accent px-3 py-1.5 font-mono-tech text-xs font-semibold text-accent-foreground">
                {m.presetsBadge}
              </span>
              <Link
                href="/tools/sketchup-version-checker"
                className="inline-flex items-center gap-1 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <FileSearch className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Free Version Checker
              </Link>
            </div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {POPULAR_PAIR_GROUPS.map((group) => (
              <div
                key={group.source}
                className="rounded-2xl border border-border bg-background/80 p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-foreground">
                    {group.source}
                  </h3>
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase text-primary">
                    {group.badge}
                  </span>
                </div>
                <ul className="mt-3.5 grid gap-2 text-sm">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex min-h-[42px] items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2 font-mono-tech text-xs font-bold text-foreground transition-all hover:border-primary hover:bg-accent/50 hover:text-primary"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Version Timeline */}
      <section className="my-10 overflow-hidden border-y border-border/80 bg-gradient-to-b from-primary/[0.05] via-card to-background py-16 md:py-20">
        <div className="container max-w-5xl text-center">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight md:text-5xl">
            {t.timelineHeading1}{' '}
            <span className="bg-gradient-to-r from-primary to-cta bg-clip-text text-transparent">
              {t.timelineHeading2}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
            {t.timelineDesc}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {TIMELINE_YEARS.map((year) => {
              const isModern = Number(year) >= 2021;
              return (
                <div
                  key={year}
                  className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 font-mono-tech text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5 ${
                    isModern
                      ? 'border-primary/35 bg-accent text-accent-foreground'
                      : 'border-border bg-card text-foreground'
                  }`}
                >
                  <span>{year === '8' ? 'SU 8' : year}</span>
                  {year === '2020' && (
                    <span className="rounded bg-cta px-1.5 py-0.5 font-sans text-[10px] font-bold text-white">
                      Legacy Peak
                    </span>
                  )}
                  {year === '2026' && (
                    <span className="rounded bg-primary px-1.5 py-0.5 font-sans text-[10px] font-bold text-white">
                      Latest
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Steps Guide */}
      <section id="how-it-works" className="container py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            {t.stepsHeading}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            {t.stepsDesc}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.steps.map((item) => (
            <article
              key={item.step}
              className="cad-card relative rounded-2xl p-7 transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 font-mono-tech text-sm font-bold text-white shadow-sm shadow-primary/25">
                0{item.step}
              </span>
              <h3 className="font-heading text-lg font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* E-E-A-T Explanation + Comparison */}
      <section className="container py-10">
        <div className="mx-auto max-w-5xl rounded-2xl border border-primary/20 bg-gradient-to-br from-accent/55 via-card to-card p-7 md:p-10">
          <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
            {t.whyHeading}
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
            {t.whyBody}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <a
              href="https://help.sketchup.com/en/admin/end-of-support-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4 hover:opacity-80"
            >
              <span>{t.whyLink}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/guides/sketchup-version-history-and-file-format-guide"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-cta underline underline-offset-4 hover:opacity-80"
            >
              <span>SketchUp 2013–2026 Format Chart</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-primary/30 bg-card p-6 shadow-sm">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {m.compareRecommended}
              </div>
              <h3 className="font-heading text-lg font-bold">SKP → older SKP</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {m.compareRecommendedDesc}
              </p>
            </article>

            <article className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {m.compareCrossApp}
              </div>
              <h3 className="font-heading text-lg font-bold">SKP → OBJ / FBX / DAE</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {m.compareCrossAppDesc}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Use Cases Strip */}
      <section className="container py-12">
        <h2 className="text-center font-heading text-2xl font-bold tracking-tight md:text-4xl">
          {m.useCasesHeading}
        </h2>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {m.useCases.map((card, idx) => {
            const Icon = idx === 0 ? Compass : idx === 1 ? Sofa : GraduationCap;
            const color =
              idx === 0
                ? 'bg-primary text-white'
                : idx === 1
                ? 'bg-cta text-white'
                : 'bg-emerald-600 text-white';
            return (
              <article key={card.title} className="cad-card rounded-2xl p-6">
                <span
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-sm ${color}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {card.desc}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4-Tier Pricing Section */}
      <section id="pricing" className="border-y border-border/80 bg-muted/40 py-16">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-cta/30 bg-cta/10 px-3 py-1 font-mono-tech text-xs font-bold uppercase tracking-wider text-cta">
              {m.pricingEyebrow}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
              {t.pricingHeading}
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground md:text-base">
              {m.pricingSub}
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Tier 1: Free Daily */}
            <div className="cad-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {m.tiers.free.label}
                </p>
                <p className="mt-2 font-heading text-4xl font-extrabold tracking-tight">
                  $0
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{m.tiers.free.sub}</p>
                <ul className="mt-6 space-y-2.5 text-xs text-muted-foreground sm:text-sm">
                  {m.tiers.free.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onOpenAuth) onOpenAuth();
                }}
                className="mt-7 h-11 w-full cursor-pointer rounded-xl border border-border bg-background text-xs font-bold text-foreground transition-colors hover:border-primary hover:bg-accent/50 sm:text-sm"
              >
                {m.tiers.free.cta}
              </button>
            </div>

            {/* Tier 2: 5-Pack */}
            <div className="cad-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-primary">
                  {m.tiers.pack5.label}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-extrabold tracking-tight">
                    $4.90
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-muted-foreground">
                    {m.tiers.pack5.unit}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{m.tiers.pack5.sub}</p>
                <ul className="mt-6 space-y-2.5 text-xs text-muted-foreground sm:text-sm">
                  {m.tiers.pack5.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onCheckout('pack5')}
                className="mt-7 h-11 w-full cursor-pointer rounded-xl border border-primary/40 bg-accent text-xs font-bold text-accent-foreground transition-colors hover:bg-primary hover:text-white sm:text-sm"
              >
                {m.tiers.pack5.cta}
              </button>
            </div>

            {/* Tier 3: Monthly Pro */}
            <div className="relative flex flex-col justify-between rounded-2xl border-2 border-primary bg-card p-6 shadow-lg shadow-primary/10">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white">
                {m.tiers.monthly.badge}
              </span>
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-primary">
                  {m.tiers.monthly.label}
                </p>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-extrabold tracking-tight">
                    $9.90
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-muted-foreground">
                    {m.tiers.monthly.unit}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{m.tiers.monthly.sub}</p>
                <ul className="mt-6 space-y-2.5 text-xs text-foreground sm:text-sm">
                  {m.tiers.monthly.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onCheckout('monthly')}
                className="mt-7 h-11 w-full cursor-pointer rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-95 sm:text-sm"
              >
                {m.tiers.monthly.cta}
              </button>
            </div>

            {/* Tier 4: Annual Pro */}
            <div className="relative flex flex-col justify-between rounded-2xl border-2 border-cta bg-gradient-to-b from-cta/[0.06] via-card to-card p-6 shadow-xl shadow-cta/15">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cta px-3 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white shadow">
                {m.tiers.yearly.badge}
              </span>
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-cta">
                  {m.tiers.yearly.label}
                </p>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-extrabold tracking-tight">
                    $24.90
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-muted-foreground">
                    {m.tiers.yearly.unit}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{m.tiers.yearly.sub}</p>
                <ul className="mt-6 space-y-2.5 text-xs text-foreground sm:text-sm">
                  {m.tiers.yearly.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-cta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onCheckout('yearly')}
                className="mt-7 h-11 w-full cursor-pointer rounded-xl bg-cta text-xs font-bold text-cta-foreground shadow-md shadow-cta/25 transition-all hover:-translate-y-0.5 hover:bg-cta-hover sm:text-sm"
              >
                {m.tiers.yearly.cta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Interactive FAQ Accordion */}
      <section id="faq" className="container py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-primary">
            FAQ
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight md:text-4xl">
            {t.faqHeading}
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {activeFaqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors hover:border-primary/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent font-mono-tech text-xs font-bold text-accent-foreground">
                      {item.num}
                    </span>
                    <span className="text-sm font-bold text-foreground sm:text-base">
                      {item.q}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border/70 bg-muted/20 px-5 pb-5 pt-3.5 text-sm leading-7 text-muted-foreground sm:pl-16">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
