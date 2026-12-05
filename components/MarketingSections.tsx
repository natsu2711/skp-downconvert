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
} from 'lucide-react';
import { Locale, LocaleCopy } from '../lib/i18n';

const VERSION_GROUPS = [
  {
    source: 'SketchUp 2026',
    badge: 'Latest',
    links: [
      { label: '2026 → 2020', href: '/convert/sketchup-2026-to-2020' },
      { label: '2026 → 2017', href: '/convert/sketchup-2026-to-2017' },
      { label: '2026 → 2022', href: '/convert/sketchup-2026-to-2022' },
    ],
  },
  {
    source: 'SketchUp 2025',
    badge: 'Popular',
    links: [
      { label: '2025 → 2020', href: '/convert/sketchup-2025-to-2020' },
      { label: '2025 → 2017', href: '/convert/sketchup-2025-to-2017' },
      { label: '2025 → 2022', href: '/convert/sketchup-2025-to-2022' },
    ],
  },
  {
    source: 'SketchUp 2024',
    badge: 'Studio',
    links: [
      { label: '2024 → 2020', href: '/convert/sketchup-2024-to-2020' },
      { label: '2024 → 2017', href: '/convert/sketchup-2024-to-2017' },
    ],
  },
];

const TIMELINE_YEARS = [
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

const FAQS = [
  {
    num: '01',
    q: 'Why can’t I open a SketchUp 2026 or 2025 file in SketchUp 2020?',
    a: 'Trimble removed the desktop “Save As older version” option in recent SketchUp releases. Legacy SketchUp 2017–2020 installations cannot parse the modern versionless schema and show an incompatibility error until the file is re-serialized to a legacy version.',
  },
  {
    num: '02',
    q: 'Will my materials, textures, scenes, and tags be preserved?',
    a: 'Yes. Conversion writes directly through our native SketchUp schema pipeline so geometry, UV textures, materials, groups, components, scenes, and tags/layers stay natively editable in your target version.',
  },
  {
    num: '03',
    q: 'How does the daily free quota work?',
    a: 'Every signed-in user gets 1 free download per day (up to 20 MB per file, resets at 00:00 UTC). Signing in takes one click via Google or email link. For commercial buildings up to 200 MB or multiple files per day, upgrade to our $4.90 5-File Pack, $9.90 Monthly Pro, or $24.90 Annual Pro pass.',
  },
  {
    num: '04',
    q: 'Are my architectural and client 3D models kept private?',
    a: 'All transfers run over HTTPS encryption. Uploaded and converted .skp files are stored temporarily for download and automatically purged from our server within 60 minutes.',
  },
  {
    num: '05',
    q: 'Do I need SketchUp Pro or any Ruby plugin installed?',
    a: 'No desktop software or extension is needed. The workspace runs in Chrome, Safari, Edge, or Firefox on Windows, macOS, Linux, or tablets.',
  },
  {
    num: '06',
    q: 'What is the difference between versionless (2021+) and legacy SKP?',
    a: 'SketchUp 2021 through 2026 share a unified versionless format, while SketchUp 2020, 2017, and earlier releases require version-specific binary headers. Pick 2020 or 2017 for maximum backwards compatibility.',
  },
];

interface MarketingSectionsProps {
  locale?: Locale;
  t: LocaleCopy;
  onCheckout: (plan: string) => void;
  onOpenAuth?: () => void;
}

export default function MarketingSections({
  locale = 'en',
  t,
  onCheckout,
  onOpenAuth,
}: MarketingSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isZh = locale === 'zh';

  return (
    <>
      {/* Bento Grid: CAD Engineering Advantages (CAD Exchanger / Any3D Benchmark) */}
      <section className="container py-14 md:py-18">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-accent px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
            Engineering-Grade Pipeline
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-4xl">
            Built for Architectural Precision, Not Lossy Mesh Exports
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {/* Card 1 - Wide */}
          <article className="cad-card relative overflow-hidden rounded-2xl p-6 md:col-span-7 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              100% Native Scene, Tag & Material Preservation
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Unlike generic OBJ/FBX converters that destroy SketchUp groups and flatten camera scenes, our schema downconverter rewrites the native SKP structure so your components stay fully editable in SketchUp 2020 and 2017 Make.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['UV Textures', 'Nested Components', 'Tags / Layers', 'Camera Scenes'].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-lg border border-primary/20 bg-accent/60 px-2.5 py-1 text-xs font-semibold text-accent-foreground"
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                    {item}
                  </span>
                )
              )}
            </div>
          </article>

          {/* Card 2 */}
          <article className="cad-card relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-emerald-500/[0.06] p-6 md:col-span-5 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/25">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              60-Minute Auto-Purge NDA Vault
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Client floorplans and proprietary BIM assemblies are transferred over TLS 1.3 and permanently wiped from ephemeral storage within 60 minutes.
            </p>
            <p className="mt-4 font-mono-tech text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              TLS 1.3 · Zero Training · Auto-TTL Sweep
            </p>
          </article>

          {/* Card 3 */}
          <article className="cad-card relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-cta/[0.06] p-6 md:col-span-5 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cta text-white shadow-sm shadow-cta/25">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              3-Second Cloud Conversion Engine
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Dedicated ARM64 conversion nodes inspect binary headers in milliseconds and repack multi-megabyte studio models up to 200 MB without lagging your laptop.
            </p>
          </article>

          {/* Card 4 - Wide */}
          <article className="cad-card relative overflow-hidden rounded-2xl p-6 md:col-span-7 md:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground shadow-sm">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
              Zero Desktop License Friction Across Global Teams
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Stop emailing contractors or university labs asking them to upgrade SketchUp. Open any modern 2024–2026 deliverable on legacy Windows, macOS, or lab machines immediately.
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
            <span className="inline-flex w-fit items-center rounded-xl border border-primary/20 bg-accent px-3 py-1.5 font-mono-tech text-xs font-semibold text-accent-foreground">
              8 Instant pSEO Presets
            </span>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {VERSION_GROUPS.map((group) => (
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
                        className="group flex min-h-[44px] items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 font-mono-tech text-xs font-bold text-foreground transition-all hover:border-primary hover:bg-accent/50 hover:text-primary"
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
                  <span>{year}</span>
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
          <a
            href="https://help.sketchup.com/en/admin/end-of-support-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4 hover:opacity-80"
          >
            <span>{t.whyLink}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-primary/30 bg-card p-6 shadow-sm">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Recommended for SketchUp teams
              </div>
              <h3 className="font-heading text-lg font-bold">SKP → older SKP</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Use a native SketchUp version converter when you need an editable SKP in a legacy release. Groups, dynamic components, tags, and camera scenes stay intact.
              </p>
            </article>

            <article className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Cross-app exchange only
              </div>
              <h3 className="font-heading text-lg font-bold">SKP → OBJ / FBX / DAE</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Exporting to generic meshes works for rendering viewers, but flattens SketchUp-specific scenes, layers, and editability.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Use Cases Strip */}
      <section className="container py-12">
        <h2 className="text-center font-heading text-2xl font-bold tracking-tight md:text-4xl">
          Trusted Across Architecture, Interiors & Education
        </h2>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Compass,
              color: 'bg-primary text-white',
              title: 'Architects & BIM teams',
              desc: 'Deliver compatible SKP files to structural consultants, contractors, and rendering studios without forcing desktop license upgrades.',
            },
            {
              icon: Sofa,
              color: 'bg-cta text-white',
              title: 'Interior designers',
              desc: 'Open 3D Warehouse furniture, millwork, and supplier assets saved in 2025/2026 inside your studio’s SketchUp 2020 or 2017 workflow.',
            },
            {
              icon: GraduationCap,
              color: 'bg-emerald-600 text-white',
              title: 'Students & educators',
              desc: 'Prepare editable copies for university lab workstations running older SketchUp builds before critiques and submission deadlines.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="cad-card rounded-2xl p-6">
                <span
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-sm ${card.color}`}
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

      {/* 4-Tier Pricing Section: Free Daily + 5-Pack + Monthly + Lifetime */}
      <section id="pricing" className="border-y border-border/80 bg-muted/40 py-16">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-cta/30 bg-cta/10 px-3 py-1 font-mono-tech text-xs font-bold uppercase tracking-wider text-cta">
              {isZh
                ? '每日免费 1 次 · 灵活升级大文件与无限转换'
                : '1 Free Conversion Daily · Scale On Demand'}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
              {t.pricingHeading}
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground md:text-base">
              {isZh
                ? '免费登录即可每天下载 1 次 20 MB 内模型；200 MB 商业大模型与高频改图按需选择次卡、月卡或年卡。'
                : 'Sign in free for 1 download every day (up to 20 MB). Unlock 200 MB commercial projects and unlimited workflows with a 5-Pack, Monthly Pro, or Annual Pro pass.'}
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Tier 1: Free Daily (Login Required) */}
            <div className="cad-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {isZh ? '免费版 · Daily Free' : 'Free Daily'}
                </p>
                <p className="mt-2 font-heading text-4xl font-extrabold tracking-tight">
                  $0
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isZh ? '需免费登录 · UTC 0点重置' : 'Free account required · Resets 00:00 UTC'}
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-muted-foreground sm:text-sm">
                  {[
                    isZh ? '登录后每天免费下载 1 次' : '1 free download per day (signed in)',
                    isZh ? '单文件上限 20 MB（构件/小方案）' : 'Up to 20 MB per SKP model',
                    isZh ? '免费在线识别版本与材质保留' : 'Free header check & material preservation',
                  ].map((item) => (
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
                {isZh ? '免费登录领每日额度' : 'Sign In Free (1/Day)'}
              </button>
            </div>

            {/* Tier 2: 5-File Credit Pack (次卡) */}
            <div className="cad-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-primary">
                  {isZh ? '按量次卡 · 5-Pack' : '5-File Credit Pack'}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-extrabold tracking-tight">
                    $4.90
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-muted-foreground">
                    $0.98 / file
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isZh ? '永不过期 · 适合偶尔超额/大文件' : 'Credits never expire'}
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-muted-foreground sm:text-sm">
                  {[
                    isZh ? '5 次转换额度，永久有效不过期' : '5 SKP conversions, never expire',
                    isZh ? '突破 20 MB 限制，单文件最高 200 MB' : 'Up to 200 MB commercial models',
                    isZh ? '突破每日 1 次上限，随时连续转换' : 'No daily cap · Instant download',
                  ].map((item) => (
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
                {isZh ? '购买 5 次包 ($4.90)' : 'Get 5-Pack ($4.90)'}
              </button>
            </div>

            {/* Tier 3: Monthly Pro (月卡 · Price Anchor) */}
            <div className="relative flex flex-col justify-between rounded-2xl border-2 border-primary bg-card p-6 shadow-lg shadow-primary/10">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white">
                {isZh ? '赶图期首选' : 'Sprint Favorite'}
              </span>
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-primary">
                  {isZh ? 'Pro 月卡 · Monthly' : 'Monthly Pro'}
                </p>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-extrabold tracking-tight">
                    $9.90
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-muted-foreground">
                    / 30 days
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isZh ? '适合密集改图与方案交付期' : 'Built for active project deadlines'}
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-foreground sm:text-sm">
                  {[
                    isZh ? '30 天内无限次转换下载' : 'Unlimited conversions for 30 days',
                    isZh ? '单文件支持最高 200 MB' : 'Up to 200 MB per SKP model',
                    isZh ? '优先引擎处理队列' : 'Priority cloud conversion queue',
                    isZh ? '转换失败零风险保障' : 'Zero-risk failed refund guarantee',
                  ].map((item) => (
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
                {isZh ? '开通 Pro 月卡 ($9.90)' : 'Get Monthly Pro ($9.90)'}
              </button>
            </div>

            {/* Tier 4: Annual Pro (年卡 · Highlighted Best Value) */}
            <div className="relative flex flex-col justify-between rounded-2xl border-2 border-cta bg-gradient-to-b from-cta/[0.06] via-card to-card p-6 shadow-xl shadow-cta/15">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cta px-3 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white shadow">
                {isZh ? '仅 $2.08/月 · 省 79%' : 'Best Value · Save 79%'}
              </span>
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-cta">
                  {isZh ? 'Pro 年卡 · Annual' : 'Annual Pro'}
                </p>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-extrabold tracking-tight">
                    $24.90
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-muted-foreground">
                    / year
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isZh ? '全年 365 天无限次 · 仅 2.5 个月价' : '$2.08/mo billed annually · 365 days'}
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-foreground sm:text-sm">
                  {[
                    isZh ? '全年 365 天无限次转换（最高 200 MB）' : 'Unlimited conversions for 365 days (200 MB)',
                    isZh ? '全面支持全年所有 SketchUp 新版本' : 'All current & upcoming SKP releases',
                    isZh ? '专属 VIP 极速处理通道' : 'Dedicated VIP processing queue',
                    isZh ? '设计工作室与高频团队年度最省钱' : 'Pays for itself in 2.5 months',
                  ].map((item) => (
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
                {isZh ? '开通 Pro 年卡 ($24.90/年)' : 'Get Annual Pro ($24.90/yr)'}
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
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.num}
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
