'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Upload,
  FileCheck,
  Download,
  AlertCircle,
  CheckCircle2,
  Layers,
  ArrowRight,
  ChevronRight,
  Check,
  Box,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  ExternalLink,
  Compass,
  Sofa,
  GraduationCap,
  LogOut,
  Coins,
  BarChart3,
  User as UserIcon,
  Globe,
} from 'lucide-react';
import AuthModal from './AuthModal';
import { getSupabaseBrowser } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';
import {
  ALL_LOCALES,
  DICTIONARY,
  LOCALE_META,
  Locale,
  getLocalePath,
} from '../lib/i18n';

export interface SkpConverterPageProps {
  locale?: Locale;
  presetSource?: string;
  presetTarget?: string;
  customH1?: string;
  customSubtitle?: string;
  breadcrumbLabel?: string;
}

const TARGET_VERSIONS = [
  { value: '2020', label: 'SketchUp 2020 (Most Compatible Legacy)' },
  { value: '2017', label: 'SketchUp 2017 (Make / Free Edition)' },
  { value: '2023', label: 'SketchUp 2023 (versionless)' },
  { value: '2022', label: 'SketchUp 2022 (versionless)' },
  { value: '2021', label: 'SketchUp 2021 (versionless)' },
  { value: '2019', label: 'SketchUp 2019' },
  { value: '2018', label: 'SketchUp 2018' },
  { value: '2016', label: 'SketchUp 2016' },
  { value: '2015', label: 'SketchUp 2015' },
  { value: '2014', label: 'SketchUp 2014' },
  { value: '2013', label: 'SketchUp 2013' },
  { value: '8', label: 'SketchUp 8' },
];

const VERSION_GROUPS = [
  {
    source: 'SketchUp 2026',
    links: [
      { label: '2026 → 2020', href: '/convert/sketchup-2026-to-2020' },
      { label: '2026 → 2017', href: '/convert/sketchup-2026-to-2017' },
      { label: '2026 → 2022', href: '/convert/sketchup-2026-to-2022' },
    ],
  },
  {
    source: 'SketchUp 2025',
    links: [
      { label: '2025 → 2020', href: '/convert/sketchup-2025-to-2020' },
      { label: '2025 → 2017', href: '/convert/sketchup-2025-to-2017' },
      { label: '2025 → 2022', href: '/convert/sketchup-2025-to-2022' },
    ],
  },
  {
    source: 'SketchUp 2024',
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
    a: 'Yes. Conversion writes directly through the native SketchUp schema pipeline so geometry, UV textures, materials, groups, components, scenes, and tags/layers stay editable in your target version.',
  },
  {
    num: '03',
    q: 'Is version detection free before I pay?',
    a: 'Yes. Uploading your .skp file to inspect its file header, file size, and source SketchUp schema is completely free. You only pay when downloading the converted file.',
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

export default function SkpConverterPage({
  locale = 'en',
  presetSource,
  presetTarget = '2020',
  customH1,
  customSubtitle,
  breadcrumbLabel,
}: SkpConverterPageProps) {
  const router = useRouter();
  const t = DICTIONARY[locale] || DICTIONARY.en;
  const [darkMode, setDarkMode] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [targetVersion, setTargetVersion] = useState(presetTarget);
  const [inspecting, setInspecting] = useState(false);
  const [inspectData, setInspectData] = useState<any>(null);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [convertedResult, setConvertedResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [paidStatus, setPaidStatus] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<{
    plan: 'free' | 'pack5' | 'lifetime';
    credits: number;
  } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [unlockingCredit, setUnlockingCredit] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadUserProfile = async (token: string) => {
    try {
      const res = await fetch('/api/user/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.profile) {
        setUserProfile({
          plan: data.profile.plan || 'free',
          credits: data.profile.credits || 0,
        });
      }
      setIsAdmin(Boolean(data.isAdmin));
    } catch {
      // ignore transient network errors
    }
  };

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      if (session?.access_token) {
        setAccessToken(session.access_token);
        setUserEmail(session.user.email || null);
        loadUserProfile(session.access_token);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.access_token) {
          setAccessToken(session.access_token);
          setUserEmail(session.user.email || null);
          loadUserProfile(session.access_token);
        } else {
          setAccessToken(null);
          setUserEmail(null);
          setUserProfile(null);
          setIsAdmin(false);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    const supabase = getSupabaseBrowser();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAccessToken(null);
    setUserEmail(null);
    setUserProfile(null);
    setIsAdmin(false);
  };

  useEffect(() => {
    setTargetVersion(presetTarget);
  }, [presetTarget]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');
    if (status === 'paid' || status === 'success') {
      setPaidStatus(status);
      const saved = window.sessionStorage.getItem('skp_last_result');
      if (saved) {
        try {
          setConvertedResult(JSON.parse(saved));
        } catch {
          // ignore parse errors
        }
      }
    }
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next);
    }
  };

  const handleFileSelect = async (selectedFile: File) => {
    setError(null);
    setConvertedResult(null);
    setPaidStatus(null);

    if (!selectedFile.name.toLowerCase().endsWith('.skp')) {
      setError('Please upload a valid SketchUp (.skp) model file.');
      return;
    }

    if (selectedFile.size > 200 * 1024 * 1024) {
      setError('File size exceeds the 200 MB limit. Please upload a smaller .skp file.');
      return;
    }

    setFile(selectedFile);
    setInspecting(true);
    trackEvent('skp_upload', {
      file_size_mb: Number((selectedFile.size / (1024 * 1024)).toFixed(2)),
    });

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const res = await fetch('/api/inspect', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Inspection failed');
      setInspectData(data);
      trackEvent('skp_inspect_success', {
        detected_year: data.detectedYear,
      });
    } catch (err: any) {
      setError(err.message || 'Unable to inspect SketchUp file version.');
    } finally {
      setInspecting(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || converting) return;

    setConverting(true);
    setProgress(18);
    setError(null);
    trackEvent('skp_convert_start', { target_version: targetVersion });

    const interval = setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + 14 : prev));
    }, 220);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('targetVersion', targetVersion);
      if (inspectData?.detectedYear) {
        formData.append('sourceVersion', inspectData.detectedYear);
      }

      const headers: HeadersInit = {};
      if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }

      const res = await fetch('/api/convert', {
        method: 'POST',
        headers,
        body: formData,
      });

      clearInterval(interval);
      setProgress(100);

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Conversion failed');

      setConvertedResult(data);
      trackEvent('skp_convert_success', { target_version: targetVersion });
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem('skp_last_result', JSON.stringify(data));
      }
    } catch (err: any) {
      clearInterval(interval);
      trackEvent('skp_convert_error', { target_version: targetVersion });
      setError(err.message || 'Failed to downconvert SketchUp model.');
    } finally {
      setConverting(false);
    }
  };

  const handleUseCredit = async () => {
    if (!accessToken) {
      setAuthModalOpen(true);
      return;
    }
    setUnlockingCredit(true);
    setError(null);
    try {
      const res = await fetch('/api/user/consume', {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      if (!res.ok || !data.allowed) {
        throw new Error(data.error || 'No credits remaining.');
      }
      setUserProfile({
        plan: data.plan || userProfile?.plan || 'free',
        credits: data.remainingCredits ?? 0,
      });
      setPaidStatus('credit');
      trackEvent('skp_credit_unlock', {
        plan: data.plan || 'pack5',
      });
    } catch (err: any) {
      setError(err.message || 'Unable to unlock with credits.');
    } finally {
      setUnlockingCredit(false);
    }
  };

  const handleCheckout = async (plan: string) => {
    setCheckoutLoading(plan);
    setError(null);
    trackEvent('skp_checkout_click', { plan });
    try {
      const headers: HeadersInit = { 'Content-Type': 'application/json' };
      if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          plan,
          fileId: convertedResult?.fileId,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Checkout session unavailable.');
      }
    } catch (err: any) {
      setError(err.message || 'Checkout initiation failed. Please try again.');
    } finally {
      setCheckoutLoading(null);
    }
  };

  const resetWorkspace = () => {
    setFile(null);
    setInspectData(null);
    setConvertedResult(null);
    setPaidStatus(null);
    setError(null);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-lg px-2 py-1 transition-colors hover:bg-muted/70"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <Layers className="h-4 w-4" />
              </span>
              <span className="text-base font-bold tracking-tight">
                SKP Downconvert
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <a
                href="#version-converter"
                className="transition-colors hover:text-foreground"
              >
                {t.navConverter}
              </a>
              <a
                href="#versions"
                className="transition-colors hover:text-foreground"
              >
                {t.navVersions}
              </a>
              <a
                href="#how-it-works"
                className="transition-colors hover:text-foreground"
              >
                {t.navHowItWorks}
              </a>
              <a
                href="#pricing"
                className="transition-colors hover:text-foreground"
              >
                {t.navPricing}
              </a>
              <a
                href="#faq"
                className="transition-colors hover:text-foreground"
              >
                {t.navFaq}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Locale Switcher */}
            <label className="relative inline-flex h-9 items-center rounded-lg border border-border bg-card px-2 text-xs font-medium text-foreground transition-colors hover:bg-muted">
              <Globe className="mr-1.5 h-3.5 w-3.5 text-muted-foreground" />
              <select
                aria-label="Select language"
                value={locale}
                onChange={(e) => {
                  const nextLocale = e.target.value as Locale;
                  router.push(getLocalePath(nextLocale));
                }}
                className="cursor-pointer bg-transparent pr-1 text-xs font-semibold focus:outline-none"
              >
                {ALL_LOCALES.map((loc) => (
                  <option key={loc} value={loc} className="bg-card text-foreground">
                    {LOCALE_META[loc].nativeName}
                  </option>
                ))}
              </select>
            </label>

            {userEmail ? (
              <>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-3 text-xs font-semibold text-primary">
                  <Coins className="h-3.5 w-3.5" />
                  {userProfile?.plan === 'lifetime'
                    ? 'Lifetime ∞'
                    : `${userProfile?.credits ?? 0} credits`}
                </span>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    <BarChart3 className="h-3.5 w-3.5 text-primary" />
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  title={`Sign out (${userEmail})`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{t.signOut}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  trackEvent('auth_modal_open');
                  setAuthModalOpen(true);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <UserIcon className="h-3.5 w-3.5 text-primary" />
                <span>{t.signIn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Section with subtle primary radial wash */}
        <section className="relative overflow-hidden border-b border-border/80 bg-gradient-to-b from-primary/5 via-background to-background py-12 md:py-20">
          <div className="container">
            <div className="mx-auto max-w-4xl text-center">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center justify-center gap-1.5 text-sm text-muted-foreground"
              >
                <Link href="/" className="hover:text-foreground transition-colors">
                  SKP Downconvert
                </Link>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                <span className="text-foreground font-medium">
                  {breadcrumbLabel || 'SketchUp Version Converter'}
                </span>
              </nav>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {t.eyebrow}
              </p>

              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl leading-[1.12]">
                {customH1 || t.h1}
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-foreground/85 sm:text-xl">
                {customSubtitle || t.subtitle}
              </p>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                {presetSource
                  ? `Upload your SketchUp ${presetSource} model, inspect its schema header for free, and downconvert to SketchUp ${presetTarget} directly in your browser with materials, layers, and components intact.`
                  : t.heroDesc}
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="#version-converter"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-opacity hover:opacity-90"
                >
                  <span>{t.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#versions"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted/70"
                >
                  <span>{t.ctaSecondary}</span>
                </a>
              </div>

              {/* Trust Badges */}
              <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-muted-foreground">
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span>{t.trust1}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span>{t.trust2}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span>{t.trust3}</span>
                </li>
              </ul>
            </div>

            {/* Two-Column Conversion Workspace Card */}
            <form
              id="version-converter"
              onSubmit={handleConvert}
              className="mx-auto mt-12 max-w-5xl scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-primary/5"
            >
              {/* Workspace Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Box className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold sm:text-lg">
                      {t.workspaceTitle}
                    </h2>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {t.workspaceDesc}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                  SKP · Up to 200 MB
                </span>
              </div>

              {/* Main Split Grid */}
              <div className="grid lg:grid-cols-[1.15fr_1fr]">
                {/* Left Column: Source File & Metadata */}
                <section className="min-w-0 border-b border-border p-5 sm:p-6 lg:border-b-0 lg:border-r">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                      {t.sourceFile}
                    </h3>
                    {inspecting ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        Inspecting header...
                      </span>
                    ) : inspectData ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        <FileCheck className="h-3.5 w-3.5" />
                        Verified SKP
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {t.freeVersionCheck}
                      </span>
                    )}
                  </div>

                  {/* Drag & Drop Zone */}
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`relative flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                      isDragging
                        ? 'border-primary bg-primary/5'
                        : file
                        ? 'border-primary/40 bg-primary/[0.03]'
                        : 'border-border bg-muted/20 hover:border-primary/60 hover:bg-primary/[0.02]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".skp"
                      className="sr-only"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleFileSelect(e.target.files[0]);
                        }
                      }}
                    />

                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {file ? (
                        <FileCheck className="h-6 w-6" />
                      ) : (
                        <Upload className="h-6 w-6" />
                      )}
                    </div>

                    <p className="text-sm font-semibold text-foreground break-all px-2">
                      {file ? file.name : t.dropTitle}
                    </p>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      {file
                        ? `${formatFileSize(file.size)} · Click to replace file`
                        : t.dropHint}
                    </p>
                  </label>

                  {/* File and Version Details Card */}
                  <div className="mt-5 rounded-xl border border-border bg-muted/25 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-foreground">
                        {t.fileDetailsTitle}
                      </h4>
                      {file && (
                        <button
                          type="button"
                          onClick={resetWorkspace}
                          className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    <dl className="space-y-2.5 text-sm">
                      <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-2">
                        <dt className="text-muted-foreground">{t.fileNameLabel}</dt>
                        <dd className="font-medium text-foreground truncate max-w-[230px]">
                          {inspectData?.filename || file?.name || '—'}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-2">
                        <dt className="text-muted-foreground">{t.fileSizeLabel}</dt>
                        <dd className="font-medium text-foreground">
                          {inspectData
                            ? `${inspectData.sizeMb} MB`
                            : file
                            ? formatFileSize(file.size)
                            : '—'}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">{t.detectedSourceLabel}</dt>
                        <dd className="font-semibold text-primary">
                          {inspectData
                            ? inspectData.detectedYear
                            : t.detectPlaceholder}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </section>

                {/* Right Column: Settings & Result */}
                <section className="flex min-w-0 flex-col p-5 sm:p-6">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-foreground">
                    {t.settingsTitle}
                  </h3>

                  {/* Transparent Pricing / Policy Notice */}
                  <div className="mb-4 rounded-xl border border-primary/20 bg-primary/[0.05] px-3.5 py-2.5 text-xs leading-5 text-foreground/85">
                    {t.pricingNotice}
                  </div>

                  {/* Target Select */}
                  <label
                    htmlFor="target-version-select"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    {t.targetVersionLabel}
                  </label>
                  <select
                    id="target-version-select"
                    value={targetVersion}
                    onChange={(e) => setTargetVersion(e.target.value)}
                    disabled={converting}
                    className="mb-2.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                  >
                    {TARGET_VERSIONS.map((v) => (
                      <option key={v.value} value={v.value}>
                        {v.label}
                      </option>
                    ))}
                  </select>

                  <p className="mb-4 text-xs leading-5 text-muted-foreground">
                    {t.targetHint}
                  </p>

                  {/* Convert Trigger */}
                  <button
                    type="submit"
                    disabled={!file || converting}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {converting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>
                          {t.convertingPrefix} {targetVersion} ({progress}%)...
                        </span>
                      </>
                    ) : (
                      <>
                        <span>
                          {t.convertBtnPrefix} {targetVersion}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  {error && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Output / Checkout Panel */}
                  <div className="mt-5 flex flex-1 flex-col rounded-xl border border-dashed border-border bg-muted/20 p-4">
                    {!convertedResult ? (
                      <div className="flex min-h-[195px] flex-1 flex-col items-center justify-center text-center text-muted-foreground px-3">
                        <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                          <Download className="h-4 w-4" />
                        </div>
                        <p className="text-sm font-medium text-foreground/80">
                          {t.resultEmptyTitle}
                        </p>
                        <p className="mt-1.5 max-w-xs text-xs leading-5">
                          {t.resultEmptyDesc}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        <div className="flex items-start justify-between gap-2 border-b border-border pb-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">
                                {convertedResult.filename}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {convertedResult.targetVersion} · {convertedResult.fileSizeMb} MB
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            Ready
                          </span>
                        </div>

                        {paidStatus ? (
                          <div className="space-y-2.5">
                            <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                              {paidStatus === 'credit'
                                ? 'Unlocked with your account balance! Ready to download.'
                                : 'Payment confirmed! Your converted model is unlocked.'}
                            </div>
                            <a
                              href={convertedResult.downloadUrl}
                              onClick={() => trackEvent('skp_download_click')}
                              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                            >
                              <Download className="h-4 w-4" />
                              <span>Download {convertedResult.filename}</span>
                            </a>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {userProfile &&
                              (userProfile.plan === 'lifetime' ||
                                userProfile.credits > 0) && (
                                <button
                                  type="button"
                                  disabled={unlockingCredit}
                                  onClick={handleUseCredit}
                                  className="flex w-full items-center justify-between rounded-lg bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                                >
                                  <span>
                                    {unlockingCredit
                                      ? 'Unlocking...'
                                      : userProfile.plan === 'lifetime'
                                      ? 'Unlock with Studio Lifetime Pass'
                                      : `Use 1 Credit & Unlock (${userProfile.credits} left)`}
                                  </span>
                                  <span className="rounded bg-black/20 px-2 py-0.5 font-mono">
                                    FREE
                                  </span>
                                </button>
                              )}

                            <button
                              type="button"
                              disabled={!!checkoutLoading}
                              onClick={() => handleCheckout('single')}
                              className="flex w-full items-center justify-between rounded-lg bg-primary px-3.5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
                            >
                              <span>
                                {checkoutLoading === 'single'
                                  ? 'Redirecting to checkout...'
                                  : 'Instant Single Download Pass'}
                              </span>
                              <span className="rounded bg-black/20 px-2 py-0.5 font-mono">
                                $3.90
                              </span>
                            </button>

                            <button
                              type="button"
                              disabled={!!checkoutLoading}
                              onClick={() => handleCheckout('pack5')}
                              className="flex w-full items-center justify-between rounded-lg border border-primary/40 bg-accent px-3.5 py-2.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-primary/15 disabled:opacity-60"
                            >
                              <span>
                                {checkoutLoading === 'pack5'
                                  ? 'Redirecting...'
                                  : 'Project 5-File Pack (Save 50%)'}
                              </span>
                              <span className="rounded bg-primary px-2 py-0.5 font-mono text-primary-foreground">
                                $9.90
                              </span>
                            </button>

                            <button
                              type="button"
                              disabled={!!checkoutLoading}
                              onClick={() => handleCheckout('lifetime')}
                              className="flex w-full items-center justify-between rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 disabled:opacity-60"
                            >
                              <span>Studio Lifetime Unlimited</span>
                              <span className="font-mono font-semibold">$24.90</span>
                            </button>
                          </div>
                        )}

                        <p className="text-[11px] text-center text-muted-foreground">
                          Encrypted Stripe checkout · Instant direct download · Auto-wiped in 60 min
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </form>
          </div>
        </section>

        {/* Browse Preset Version Conversions (pSEO Internal Link Hub) */}
        <section id="versions" className="container py-14">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight">
                {t.versionsHeading}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {t.versionsDesc}
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {VERSION_GROUPS.map((group) => (
                <div
                  key={group.source}
                  className="rounded-xl border border-border bg-background/70 p-4"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {group.source}
                  </h3>
                  <ul className="mt-3 grid gap-2 text-sm">
                    {group.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="flex items-center justify-between rounded-lg border border-primary/15 bg-primary/[0.04] px-3.5 py-2.5 font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-75" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Version Timeline Visual Strip */}
        <section className="overflow-hidden border-y border-border/70 bg-gradient-to-b from-background via-primary/[0.03] to-background py-16 md:py-20">
          <div className="container max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              {t.timelineHeading1}{' '}
              <span className="text-primary">{t.timelineHeading2}</span>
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
                    className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-mono font-semibold transition-colors ${
                      isModern
                        ? 'border-primary/30 bg-primary/10 text-primary'
                        : 'border-border bg-card text-foreground'
                    }`}
                  >
                    <span>{year}</span>
                    {year === '2020' && (
                      <span className="rounded bg-muted px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted-foreground">
                        Legacy
                      </span>
                    )}
                    {year === '2026' && (
                      <span className="rounded bg-primary px-1.5 py-0.5 font-sans text-[10px] font-medium text-primary-foreground">
                        Latest
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-xs text-muted-foreground sm:text-sm">
              Upload your model. Choose your target. Keep your SketchUp workflow moving — no
              desktop license upgrade required.
            </p>
          </div>
        </section>

        {/* E-E-A-T Explanation Box */}
        <section className="container py-14">
          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-muted/40 p-7 md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {t.whyHeading}
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
              {t.whyBody}
            </p>
            <a
              href="https://help.sketchup.com/en/admin/end-of-support-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80"
            >
              <span>{t.whyLink}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* 3 Steps Guide */}
        <section id="how-it-works" className="container pb-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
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
                className="rounded-xl border border-border bg-card p-7 shadow-sm"
              >
                <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-bold text-primary">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Use Cases Strip */}
        <section className="border-y border-border/70 bg-muted/35 py-16">
          <div className="container">
            <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl">
              Keep projects moving across SketchUp versions
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <article className="rounded-xl border border-border bg-card p-7">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold">Architects & project teams</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Deliver compatible SKP files to structural consultants, contractors, and
                  rendering partners without forcing license upgrades.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-7">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sofa className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold">Interior designers</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Open 3D Warehouse furniture, millwork, and supplier assets saved in 2025/2026
                  inside your studio&apos;s SketchUp 2020 or 2017 workflow.
                </p>
              </article>

              <article className="rounded-xl border border-border bg-card p-7">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold">Students & educators</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Prepare editable copies for university lab workstations running older
                  SketchUp builds before critiques and submission deadlines.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Version Conversion vs Format Conversion */}
        <section className="container py-16">
          <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl">
            Version conversion or format conversion?
          </h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-primary/25 bg-card p-7">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Recommended for SketchUp teams
              </div>
              <h3 className="text-xl font-semibold">SKP → older SKP</h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                Use a SketchUp version converter when you need a natively editable SketchUp
                file in a legacy release. Groups, dynamic components, tags, and camera scenes
                stay intact.
              </p>
            </article>

            <article className="rounded-xl border border-border bg-card p-7">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5" />
                Cross-app exchange
              </div>
              <h3 className="text-xl font-semibold">SKP → OBJ / FBX / DAE</h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                Exporting to a generic mesh format serves rendering or cross-app viewing, but
                flattens SketchUp-specific scenes, layers, and editability. It does not create
                an older native SKP file.
              </p>
            </article>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="border-t border-border/70 bg-muted/30 py-16">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                {t.pricingHeading}
              </h2>
              <p className="mt-2.5 text-sm text-muted-foreground md:text-base">
                {t.pricingDesc}
              </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
              {/* Single */}
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Single File</p>
                  <p className="mt-2 text-3xl font-bold tracking-tight">$3.90</p>
                  <p className="mt-1 text-xs text-muted-foreground">One-time payment</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>1 SKP file downconversion</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Any target release (8 – 2023)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Instant browser download</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => handleCheckout('single')}
                  className="mt-7 h-10 w-full rounded-lg border border-border bg-background text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Choose Single
                </button>
              </div>

              {/* Project 5-Pack */}
              <div className="relative flex flex-col justify-between rounded-2xl border-2 border-primary bg-card p-6 shadow-lg shadow-primary/10">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">Project 5-Pack</p>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold tracking-tight">$9.90</span>
                    <span className="text-xs text-muted-foreground">($1.98 / file)</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Credits never expire</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>5 SKP file conversions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Up to 200 MB per model</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Priority conversion engine</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Zero-risk failed refund guarantee</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => handleCheckout('pack5')}
                  className="mt-7 h-10 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                >
                  Get 5-Pack
                </button>
              </div>

              {/* Lifetime */}
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Studio Lifetime
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight">$24.90</p>
                  <p className="mt-1 text-xs text-muted-foreground">Pay once, use forever</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Unlimited conversions forever</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>All current & future SKP releases</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>Dedicated VIP processing queue</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => handleCheckout('lifetime')}
                  className="mt-7 h-10 w-full rounded-lg bg-secondary text-sm font-semibold text-secondary-foreground transition-opacity hover:opacity-90"
                >
                  Get Lifetime
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Numbered Two-Column FAQ */}
        <section id="faq" className="container py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              {t.faqHeading}
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
            {FAQS.map((item) => (
              <div
                key={item.num}
                className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary">
                  {item.num}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground leading-snug">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground sm:text-sm">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8 text-xs text-muted-foreground">
        <div className="container space-y-5">
          {/* Crawl-friendly language directory */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-border/60 pb-5 sm:justify-start">
            <span className="font-semibold text-foreground">Languages:</span>
            {ALL_LOCALES.map((loc) => (
              <Link
                key={loc}
                href={getLocalePath(loc)}
                className={`transition-colors hover:text-primary ${
                  loc === locale ? 'font-semibold text-primary' : ''
                }`}
              >
                {LOCALE_META[loc].nativeName}
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Layers className="h-3.5 w-3.5" />
              </span>
              <span className="font-semibold text-foreground">SKP Downconvert</span>
              <span>© {new Date().getFullYear()}</span>
            </div>
            <p className="text-center sm:text-right">
              Independent utility. Not affiliated with Trimble Inc. SketchUp is a registered
              trademark of Trimble Inc.
            </p>
          </div>
        </div>
      </footer>
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}
