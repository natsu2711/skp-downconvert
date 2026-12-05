'use client';

import React from 'react';
import {
  Upload,
  FileCheck,
  Download,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Box,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  Trash2,
  Gauge,
  Crown,
  UserPlus,
} from 'lucide-react';
import { Locale, LocaleCopy } from '../lib/i18n';
import { trackEvent } from '../lib/analytics';

export interface QuotaState {
  authenticated: boolean;
  requiresAuthForDownload?: boolean;
  plan: 'free' | 'pack5' | 'monthly' | 'yearly';
  planExpiresAt?: string | null;
  credits: number;
  isUnlimited: boolean;
  dailyLimit: number;
  usedToday: number;
  dailyRemaining: number;
  freeMaxMb: number;
  paidMaxMb: number;
  resetDateUtc?: string;
}

export const TARGET_VERSIONS = [
  { value: '2020', label: 'SketchUp 2020 (Most Compatible Legacy)' },
  { value: '2017', label: 'SketchUp 2017 (Make / Free Edition)' },
  { value: '2023', label: 'SketchUp 2023 (Versionless)' },
  { value: '2022', label: 'SketchUp 2022 (Versionless)' },
  { value: '2021', label: 'SketchUp 2021 (Versionless)' },
  { value: '2019', label: 'SketchUp 2019' },
  { value: '2018', label: 'SketchUp 2018' },
  { value: '2016', label: 'SketchUp 2016' },
  { value: '2015', label: 'SketchUp 2015' },
  { value: '2014', label: 'SketchUp 2014' },
  { value: '2013', label: 'SketchUp 2013' },
  { value: '8', label: 'SketchUp 8' },
];

const QUICK_TARGETS = [
  { value: '2020', tag: 'Best Legacy', label: '2020' },
  { value: '2017', tag: 'Free Make', label: '2017' },
  { value: '2022', tag: 'Modern', label: '2022' },
  { value: '2018', tag: 'Studio', label: '2018' },
];

interface ConverterWorkspaceProps {
  locale: Locale;
  t: LocaleCopy;
  quota: QuotaState;
  file: File | null;
  isDemoMode: boolean;
  isDragging: boolean;
  setIsDragging: (v: boolean) => void;
  targetVersion: string;
  setTargetVersion: (v: string) => void;
  inspecting: boolean;
  inspectData: any;
  converting: boolean;
  progress: number;
  convertedResult: any;
  error: string | null;
  checkoutLoading: string | null;
  paidStatus: string | null;
  claimingFree: boolean;
  userProfile: {
    plan: 'free' | 'pack5' | 'monthly' | 'yearly';
    planExpiresAt?: string | null;
    credits: number;
  } | null;
  unlockingCredit: boolean;
  fileInputRef: React.RefObject<HTMLInputElement>;
  onFileSelect: (file: File) => void;
  onDrop: (e: React.DragEvent) => void;
  onLoadSample: () => void;
  onConvert: (e: React.FormEvent) => void;
  onClaimFreeDownload: () => void;
  onUseCredit: () => void;
  onCheckout: (plan: string) => void;
  onOpenAuth: () => void;
  onReset: () => void;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ConverterWorkspace({
  locale,
  t,
  quota,
  file,
  isDemoMode,
  isDragging,
  setIsDragging,
  targetVersion,
  setTargetVersion,
  inspecting,
  inspectData,
  converting,
  progress,
  convertedResult,
  error,
  checkoutLoading,
  paidStatus,
  claimingFree,
  userProfile,
  unlockingCredit,
  fileInputRef,
  onFileSelect,
  onDrop,
  onLoadSample,
  onConvert,
  onClaimFreeDownload,
  onUseCredit,
  onCheckout,
  onOpenAuth,
  onReset,
}: ConverterWorkspaceProps) {
  const isZh = locale === 'zh';
  const sourceLabel =
    inspectData?.detectedYear || (isDemoMode ? 'SketchUp 2026' : 'SKP 2024–2026');
  const activeStage = !converting
    ? convertedResult
      ? 3
      : 0
    : progress < 40
    ? 1
    : progress < 80
    ? 2
    : 3;

  const isLegacyTarget = Number(targetVersion) <= 2020;

  // Determine exact eligibility for current file / converted model
  const activeFileSizeMb = file
    ? Number((file.size / (1024 * 1024)).toFixed(2))
    : Number(convertedResult?.fileSizeMb || 0);
  const exceedsFreeSize =
    !quota.isUnlimited && activeFileSizeMb > quota.freeMaxMb;
  const needsLoginToDownload = !quota.authenticated && !isDemoMode;
  const canUseFreeDaily =
    quota.authenticated &&
    !quota.isUnlimited &&
    quota.dailyRemaining > 0 &&
    !exceedsFreeSize;
  const isUnlocked =
    isDemoMode || (quota.authenticated && (Boolean(paidStatus) || quota.isUnlimited));

  return (
    <form
      id="version-converter"
      onSubmit={onConvert}
      className="cad-card mx-auto mt-8 max-w-6xl scroll-mt-24 overflow-hidden rounded-2xl"
    >
      {/* CAD Studio Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-gradient-to-r from-primary/[0.06] via-card to-cta/[0.05] px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25">
            <Box className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heading text-base font-bold tracking-tight text-foreground sm:text-lg">
                {t.workspaceTitle}
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Engine Online
              </span>
            </div>
            <p className="text-xs text-muted-foreground sm:text-sm">
              {t.workspaceDesc}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!file && !isDemoMode && (
            <button
              type="button"
              onClick={onLoadSample}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-primary/30 bg-accent px-3 text-xs font-semibold text-accent-foreground transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Try Sample 2026 Villa (.skp)
            </button>
          )}
          <span className="inline-flex h-9 items-center rounded-xl border border-border bg-background/90 px-3 font-mono-tech text-xs font-semibold text-muted-foreground">
            .SKP · MAX 200 MB
          </span>
        </div>
      </div>

      {/* Live Daily Free Quota & Plan Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-5 py-2.5 text-xs sm:px-6">
        {quota.isUnlimited ? (
          <div className="flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-400">
            <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {quota.plan === 'yearly'
                ? isZh
                  ? '年卡 Pro 已激活：全年无限次转换 · 单文件最高 200 MB · VIP 通道'
                  : 'Annual Pro Active: Unlimited conversions all year · Up to 200 MB · VIP Priority'
                : isZh
                ? '月卡 Pro 已激活：30 天内无限次转换 · 单文件最高 200 MB'
                : 'Monthly Pro Active: Unlimited conversions · Up to 200 MB · Priority Queue'}
            </span>
          </div>
        ) : !quota.authenticated ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-accent px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-accent-foreground">
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
              {isZh ? '下载需登录账号' : 'Sign in required to download'}
            </span>
            <span className="font-medium text-muted-foreground">
              {isZh
                ? `免费登录即享每天 1 次免费下载（单文件上限 ${quota.freeMaxMb} MB，UTC 0点重置）`
                : `Sign in free for 1 free download daily (up to ${quota.freeMaxMb} MB · Resets 00:00 UTC)`}
            </span>
          </div>
        ) : quota.dailyRemaining > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
              {isZh
                ? `今日免费额度：${quota.dailyRemaining} / ${quota.dailyLimit} 次剩余`
                : `Daily Free Quota: ${quota.dailyRemaining} / ${quota.dailyLimit} left`}
            </span>
            <span className="font-medium text-muted-foreground">
              {isZh
                ? `单文件上限 ${quota.freeMaxMb} MB（UTC 0点自动重置）`
                : `Up to ${quota.freeMaxMb} MB per free download · Resets 00:00 UTC`}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/12 px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-amber-700 dark:text-amber-300">
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
              {isZh
                ? `今日免费额度已用完（0 / ${quota.dailyLimit}）`
                : `Daily Free Quota Used (0 / ${quota.dailyLimit})`}
            </span>
            <span className="font-medium text-muted-foreground">
              {isZh
                ? '升级 $4.90 五次包、$9.90 月卡或 $24.90 年卡解锁无限次 + 200 MB'
                : 'Upgrade to 5-Pack ($4.90), Monthly ($9.90), or Annual Pro ($24.90/yr)'}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2">
          {!quota.authenticated && !quota.isUnlimited && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-primary px-2.5 py-1 text-[11px] font-bold text-white transition-opacity hover:opacity-90"
            >
              <UserPlus className="h-3 w-3" aria-hidden="true" />
              {isZh ? '免费登录领额度' : 'Sign in free'}
            </button>
          )}
          {!quota.isUnlimited && (
            <a
              href="#pricing"
              className="font-mono-tech text-[11px] font-bold text-cta underline underline-offset-4 hover:opacity-80"
            >
              {isZh ? '查看次卡 / 月卡 / 年卡 →' : '5-Pack · Monthly · Annual →'}
            </a>
          )}
        </div>
      </div>

      {/* Main Split CAD Grid */}
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        {/* LEFT PANE: Dropzone + Live Binary Header Telemetry */}
        <section className="min-w-0 border-b border-border p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="mb-3.5 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary/15 text-primary">
                01
              </span>
              {t.sourceFile}
            </h3>

            <div aria-live="polite">
              {inspecting ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  Inspecting header...
                </span>
              ) : inspectData ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <FileCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {isDemoMode ? 'Sample Loaded' : 'Verified SKP Header'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.freeVersionCheck}
                </span>
              )}
            </div>
          </div>

          {/* Blueprint Dropzone */}
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={`group relative flex min-h-[214px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-6 text-center transition-all duration-200 ${
              isDragging
                ? 'border-cta bg-cta/[0.06] ring-4 ring-cta/15'
                : file || isDemoMode
                ? 'border-primary/50 bg-primary/[0.04]'
                : 'border-border bg-blueprint-grid hover:border-primary/70 hover:bg-primary/[0.03]'
            }`}
          >
            <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-primary/40" />
            <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-primary/40" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-primary/40" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-primary/40" />

            <input
              ref={fileInputRef}
              type="file"
              accept=".skp"
              className="sr-only"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  onFileSelect(e.target.files[0]);
                }
              }}
            />

            <div
              className={`mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-md transition-transform duration-200 group-hover:-translate-y-0.5 ${
                file || isDemoMode
                  ? 'bg-emerald-600 text-white shadow-emerald-600/25'
                  : 'bg-gradient-to-br from-primary to-blue-600 text-white shadow-primary/25'
              }`}
            >
              {file || isDemoMode ? (
                <FileCheck className="h-7 w-7" aria-hidden="true" />
              ) : (
                <Upload className="h-7 w-7" aria-hidden="true" />
              )}
            </div>

            <p className="font-heading text-base font-bold text-foreground break-all px-2">
              {file
                ? file.name
                : isDemoMode
                ? 'Modern_Glass_Villa_2026.skp'
                : t.dropTitle}
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {file
                ? `${formatFileSize(file.size)} · Click or drop to replace file`
                : isDemoMode
                ? '18.42 MB · Interactive Sample Model · Click to upload your own .skp'
                : t.dropHint}
            </p>

            {!file && !isDemoMode && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                {['1 Free / Day', 'SKP 2026', 'SKP 2025', 'SKP 2024', 'Up to 200 MB'].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="rounded-md border border-border bg-card/90 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-muted-foreground"
                    >
                      {badge}
                    </span>
                  )
                )}
              </div>
            )}
          </label>

          {/* Technical Inspection Telemetry Card */}
          <div className="mt-5 rounded-2xl border border-border bg-muted/40 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground">
                <Cpu className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {t.fileDetailsTitle}
              </h4>
              {(file || isDemoMode) && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>

            <dl className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-card px-3 py-2.5">
                <dt className="text-[11px] text-muted-foreground">{t.fileNameLabel}</dt>
                <dd className="mt-0.5 truncate font-semibold text-foreground">
                  {inspectData?.filename || file?.name || '—'}
                </dd>
              </div>
              <div className="rounded-xl border border-border/70 bg-card px-3 py-2.5">
                <dt className="text-[11px] text-muted-foreground">{t.fileSizeLabel}</dt>
                <dd className="mt-0.5 flex items-center justify-between font-mono-tech font-semibold text-foreground">
                  <span>
                    {inspectData
                      ? `${inspectData.sizeMb} MB`
                      : file
                      ? formatFileSize(file.size)
                      : '—'}
                  </span>
                  {file && exceedsFreeSize && (
                    <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                      Pro Size
                    </span>
                  )}
                </dd>
              </div>
              <div className="rounded-xl border border-primary/25 bg-accent/50 px-3 py-2.5 sm:col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <dt className="text-[11px] text-muted-foreground">
                      {t.detectedSourceLabel}
                    </dt>
                    <dd className="mt-0.5 font-mono-tech text-sm font-bold text-primary">
                      {inspectData ? inspectData.detectedYear : t.detectPlaceholder}
                    </dd>
                  </div>
                  {inspectData && (
                    <span className="rounded-lg border border-primary/20 bg-card px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-foreground">
                      {String(inspectData.detectedYear).includes('202') &&
                      !String(inspectData.detectedYear).includes('2020')
                        ? 'Versionless ZIP'
                        : 'Native Binary'}
                    </span>
                  )}
                </div>
              </div>
            </dl>
          </div>
        </section>

        {/* RIGHT PANE: Target Schema Controls, Pipeline & Smart Unlock */}
        <section className="flex min-w-0 flex-col p-5 sm:p-6">
          <div className="mb-3.5 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-cta/15 text-cta">
                02
              </span>
              {t.settingsTitle}
            </h3>
            <span className="font-mono-tech text-[11px] font-semibold text-muted-foreground">
              {isLegacyTarget ? 'Legacy Binary Output' : 'Versionless Output'}
            </span>
          </div>

          {/* Visual Source -> Target Schema Bridge */}
          <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-primary/20 bg-gradient-to-r from-accent/70 via-card to-cta/10 px-3.5 py-2.5">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Input Schema
              </p>
              <p className="truncate font-mono-tech text-xs font-bold text-primary sm:text-sm">
                {sourceLabel}
              </p>
            </div>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta text-white shadow-sm">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 text-right">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Target Release
              </p>
              <p className="truncate font-mono-tech text-xs font-bold text-cta sm:text-sm">
                SketchUp {targetVersion}
              </p>
            </div>
          </div>

          {/* Quick-Select Popular Target Chips */}
          <div className="mb-3 grid grid-cols-4 gap-1.5">
            {QUICK_TARGETS.map((qt) => {
              const active = targetVersion === qt.value;
              return (
                <button
                  key={qt.value}
                  type="button"
                  disabled={converting}
                  onClick={() => setTargetVersion(qt.value)}
                  className={`flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-xl border px-1.5 py-1 text-center transition-all disabled:opacity-50 ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm shadow-primary/25'
                      : 'border-border bg-background text-foreground hover:border-primary/40 hover:bg-muted/60'
                  }`}
                >
                  <span className="font-mono-tech text-xs font-bold leading-none">
                    {qt.label}
                  </span>
                  <span
                    className={`mt-1 text-[9px] font-medium leading-none ${
                      active ? 'text-blue-100' : 'text-muted-foreground'
                    }`}
                  >
                    {qt.tag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Full Target Select */}
          <label
            htmlFor="target-version-select"
            className="mb-1 block text-xs font-semibold text-foreground"
          >
            {t.targetVersionLabel}
          </label>
          <select
            id="target-version-select"
            value={targetVersion}
            onChange={(e) => setTargetVersion(e.target.value)}
            disabled={converting}
            className="mb-3 h-11 w-full cursor-pointer rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            {TARGET_VERSIONS.map((v) => (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            ))}
          </select>

          {/* Primary Action CTA */}
          <button
            type="submit"
            disabled={(!file && !isDemoMode) || converting}
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-cta px-5 text-sm font-bold text-cta-foreground shadow-md shadow-cta/25 transition-all hover:-translate-y-0.5 hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {converting ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span className="font-mono-tech">
                  {t.convertingPrefix} {targetVersion} ({progress}%)
                </span>
              </>
            ) : (
              <>
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t.convertBtnPrefix} {targetVersion}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          {/* Live 3-Stage Conversion Pipeline Tracker */}
          {(converting || convertedResult) && (
            <div
              aria-live="polite"
              className="mt-3.5 rounded-xl border border-border bg-muted/40 p-3"
            >
              <div className="mb-2 flex items-center justify-between text-[11px] font-semibold">
                <span className="text-foreground">
                  {converting ? 'Running Native Schema Pipeline' : 'Pipeline Complete'}
                </span>
                <span className="font-mono-tech text-primary">{progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-cta transition-all duration-300"
                  style={{ width: `${convertedResult ? 100 : progress}%` }}
                />
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[10px] font-medium">
                {[
                  { id: 1, label: '1. Header Scan' },
                  { id: 2, label: '2. Schema Repack' },
                  { id: 3, label: '3. Integrity OK' },
                ].map((stage) => {
                  const done = activeStage >= stage.id;
                  return (
                    <div
                      key={stage.id}
                      className={`flex items-center gap-1 rounded-lg px-2 py-1 ${
                        done
                          ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                          : 'bg-background/70 text-muted-foreground'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{stage.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {/* Smart Output / Free Quota Claim / Upgrade Panel */}
          <div className="mt-4 flex flex-1 flex-col rounded-2xl border border-border bg-muted/30 p-4">
            {!convertedResult ? (
              <div className="flex min-h-[152px] flex-1 flex-col items-center justify-center px-3 text-center">
                <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Download className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-foreground">
                  {t.resultEmptyTitle}
                </p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
                  {isZh
                    ? `登录后每天免费下载 1 次（上限 20 MB）；超额或 200 MB 大模型可选 $4.90 五次包、$9.90 月卡或 $24.90 年卡。`
                    : `Sign in to get 1 free download daily (up to 20 MB). Need more files or 200 MB models? Upgrade to 5-Pack ($4.90), Monthly ($9.90), or Annual Pro ($24.90/yr).`}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 border-b border-border pb-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-foreground">
                        {convertedResult.filename}
                      </p>
                      <p className="font-mono-tech text-xs text-muted-foreground">
                        {convertedResult.targetVersion} · {convertedResult.fileSizeMb} MB
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    READY
                  </span>
                </div>

                {isUnlocked ? (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {isDemoMode
                        ? 'Sample conversion complete! Sign in free and upload your own .skp file above to use your daily free download.'
                        : paidStatus === 'free_daily'
                        ? isZh
                          ? '已使用今日免费额度解锁，立即下载您的低版本模型！'
                          : 'Unlocked with your 1/day free allowance! Ready for direct download.'
                        : paidStatus === 'credit'
                        ? 'Unlocked with your account credit! Ready to download.'
                        : quota.isUnlimited
                        ? 'Unlimited Pro access active — instant direct download ready.'
                        : 'Payment confirmed! Your converted model is unlocked.'}
                    </div>
                    {isDemoMode ? (
                      <button
                        type="button"
                        onClick={() => {
                          onReset();
                          fileInputRef.current?.click();
                        }}
                        className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-95"
                      >
                        <Upload className="h-4 w-4" aria-hidden="true" />
                        <span>Upload Your Real .SKP File</span>
                      </button>
                    ) : (
                      <a
                        href={convertedResult.downloadUrl}
                        onClick={() => trackEvent('skp_download_click')}
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span className="truncate">Download {convertedResult.filename}</span>
                      </a>
                    )}
                  </div>
                ) : needsLoginToDownload ? (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-primary/25 bg-accent/60 px-3 py-2.5 text-xs font-medium text-accent-foreground">
                      {exceedsFreeSize
                        ? isZh
                          ? `转换已就绪（${convertedResult.fileSizeMb} MB）。请先登录账号，再升级次卡 / 月卡 / 年卡解锁 200 MB 大文件下载。`
                          : `Conversion ready (${convertedResult.fileSizeMb} MB). Sign in first to unlock commercial models over 20 MB.`
                        : isZh
                        ? `转换已就绪（${convertedResult.fileSizeMb} MB ≤ 20 MB）！免费登录后即可使用「每日 1 次免费额度」立即下载。`
                        : `Conversion ready (${convertedResult.fileSizeMb} MB ≤ 20 MB)! Sign in free to claim your 1/day free download immediately.`}
                    </div>
                    <button
                      type="button"
                      onClick={onOpenAuth}
                      className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-hover"
                    >
                      <UserPlus className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {exceedsFreeSize
                          ? isZh
                            ? '登录账号并解锁下载'
                            : 'Sign In to Unlock Download'
                          : isZh
                          ? '免费登录并下载（每日免费 1 次）'
                          : 'Sign In Free to Download (1 Free / Day)'}
                      </span>
                    </button>
                  </div>
                ) : canUseFreeDaily ? (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {isZh
                        ? `模型体积 ${convertedResult.fileSizeMb} MB 符合免费标准（≤ ${quota.freeMaxMb} MB），可直接消耗今日免费次数下载！`
                        : `Model (${convertedResult.fileSizeMb} MB) qualifies for your daily free download (≤ ${quota.freeMaxMb} MB)!`}
                    </div>
                    <button
                      type="button"
                      disabled={claimingFree}
                      onClick={onClaimFreeDownload}
                      className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-500 disabled:opacity-60"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {claimingFree
                          ? 'Unlocking free download...'
                          : isZh
                          ? `免费下载（消耗今日 1/1 额度）`
                          : `Free Daily Download (Use 1 / ${quota.dailyLimit})`}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {/* Clear Trigger Reason Banner */}
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
                      {exceedsFreeSize
                        ? isZh
                          ? `当前商业级模型 ${convertedResult.fileSizeMb} MB 超过免费档 ${quota.freeMaxMb} MB 上限，升级任意付费档立即解锁最高 200 MB。`
                          : `Commercial-size model (${convertedResult.fileSizeMb} MB) exceeds the ${quota.freeMaxMb} MB free limit. Upgrade below to unlock up to 200 MB.`
                        : isZh
                        ? '今日免费额度（1/1）已用完，UTC 0点重置。升级次卡、月卡或年卡立即下载。'
                        : 'Today’s 1 free download has been used (resets 00:00 UTC). Choose a plan below for instant unlock.'}
                    </div>

                    {userProfile && userProfile.credits > 0 && (
                      <button
                        type="button"
                        disabled={unlockingCredit}
                        onClick={onUseCredit}
                        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
                      >
                        <span>
                          {unlockingCredit
                            ? 'Unlocking...'
                            : `Use 1 Credit & Unlock (${userProfile.credits} left)`}
                        </span>
                        <span className="rounded-md bg-black/20 px-2 py-0.5 font-mono-tech">
                          1 CREDIT
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={!!checkoutLoading}
                      onClick={() => onCheckout('pack5')}
                      className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-primary/40 bg-accent px-3.5 py-2.5 text-xs font-bold text-accent-foreground transition-colors hover:bg-primary/15 disabled:opacity-60"
                    >
                      <span>
                        {checkoutLoading === 'pack5'
                          ? 'Redirecting...'
                          : isZh
                          ? '5 次按量次卡（永不过期 · 200 MB）'
                          : '5-File Credit Pack (Never Expires · 200 MB)'}
                      </span>
                      <span className="rounded-md bg-primary px-2 py-0.5 font-mono-tech text-primary-foreground">
                        $4.90
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={!!checkoutLoading}
                      onClick={() => onCheckout('monthly')}
                      className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs font-bold text-foreground transition-colors hover:border-primary/40 hover:bg-muted/60 disabled:opacity-60"
                    >
                      <span>
                        {checkoutLoading === 'monthly'
                          ? 'Redirecting...'
                          : isZh
                          ? 'Pro 月卡（30 天无限次 · 优先队列）'
                          : 'Monthly Pro Pass (30 Days Unlimited)'}
                      </span>
                      <span className="font-mono-tech font-bold text-primary">
                        $9.90/mo
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={!!checkoutLoading}
                      onClick={() => onCheckout('yearly')}
                      className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl bg-cta px-3.5 py-2.5 text-xs font-bold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover disabled:opacity-60"
                    >
                      <span>
                        {checkoutLoading === 'yearly'
                          ? 'Redirecting...'
                          : isZh
                          ? 'Pro 年卡（365 天无限次 · 省 79%）'
                          : 'Annual Pro Pass (365 Days Unlimited · Save 79%)'}
                      </span>
                      <span className="rounded-md bg-black/20 px-2 py-0.5 font-mono-tech">
                        $24.90/yr
                      </span>
                    </button>
                  </div>
                )}

                <p className="text-center text-[11px] text-muted-foreground">
                  Encrypted Stripe checkout · Instant download · Auto-wiped in 60 min
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </form>
  );
}
