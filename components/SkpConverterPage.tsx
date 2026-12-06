'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronRight, Check } from 'lucide-react';
import AuthModal from './AuthModal';
import Navbar from './Navbar';
import ConverterWorkspace, { QuotaState } from './ConverterWorkspace';
import MarketingSections from './MarketingSections';
import Footer from './Footer';
import { getSupabaseBrowser } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';
import { getDeviceFingerprint } from '../lib/fingerprint';
import { DICTIONARY, Locale } from '../lib/i18n';
import { SkpPairConfig } from '../lib/skp-pairs';

export interface SkpConverterPageProps {
  locale?: Locale;
  presetSource?: string;
  presetTarget?: string;
  customH1?: string;
  customSubtitle?: string;
  breadcrumbLabel?: string;
  pairConfig?: SkpPairConfig;
}

const DIRECT_ORACLE_BACKEND =
  process.env.NEXT_PUBLIC_CONVERTER_BACKEND_URL ||
  'https://euros-cannon-identifier-fun.trycloudflare.com';

const DEFAULT_QUOTA: QuotaState = {
  authenticated: false,
  requiresAuthForDownload: true,
  plan: 'free',
  credits: 0,
  isUnlimited: false,
  dailyLimit: 1,
  usedToday: 0,
  dailyRemaining: 1,
  freeMaxMb: 20,
  paidMaxMb: 200,
};

async function safeParseJson(res: Response) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return {
      error:
        res.status === 413
          ? 'File exceeds proxy upload ceiling; retrying via direct cloud engine.'
          : text.slice(0, 180) || `Server returned HTTP ${res.status}`,
    };
  }
}

async function inspectSkpLocally(selectedFile: File) {
  const slice = await selectedFile.slice(0, 1024).arrayBuffer();
  const bytes = new Uint8Array(slice);
  let headerStr = '';
  for (let i = 0; i < bytes.length; i++) {
    headerStr += String.fromCharCode(bytes[i]);
  }
  let detectedYear = 'SketchUp 2026/2025';
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) {
    detectedYear = 'SketchUp 2024–2026 (Modern Format)';
  } else if (headerStr.includes('SketchUp Model')) {
    detectedYear = 'SketchUp Legacy (2017–2020)';
  }
  return {
    valid: true,
    filename: selectedFile.name,
    sizeBytes: selectedFile.size,
    sizeMb: (selectedFile.size / (1024 * 1024)).toFixed(2),
    detectedYear,
  };
}

export default function SkpConverterPage({
  locale = 'en',
  presetSource,
  presetTarget = '2020',
  customH1,
  customSubtitle,
  breadcrumbLabel,
  pairConfig,
}: SkpConverterPageProps) {
  const t = DICTIONARY[locale] || DICTIONARY.en;
  const [darkMode, setDarkMode] = useState(false);
  const [deviceFp, setDeviceFp] = useState<string>('');
  const [quota, setQuota] = useState<QuotaState>(DEFAULT_QUOTA);
  const [claimingFree, setClaimingFree] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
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
    plan: 'free' | 'pack5' | 'monthly' | 'yearly';
    planExpiresAt?: string | null;
    credits: number;
  } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [unlockingCredit, setUnlockingCredit] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refreshQuota = useCallback(async (token: string | null, fp: string) => {
    try {
      const headers: HeadersInit = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(`/api/quota?fp=${encodeURIComponent(fp)}`, {
        headers,
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = await res.json();
      setQuota(data);
    } catch {
      // ignore transient network errors
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      setDarkMode(document.documentElement.classList.contains('dark'));
    }
    getDeviceFingerprint().then((fp) => {
      setDeviceFp(fp);
      refreshQuota(null, fp);
    });
  }, [refreshQuota]);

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
          planExpiresAt: data.profile.plan_expires_at || null,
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
          // Restore any conversion completed right before sign-in so user can download immediately
          if (typeof window !== 'undefined') {
            const saved = window.sessionStorage.getItem('skp_last_result');
            if (saved) {
              try {
                setConvertedResult((prev: any) => prev || JSON.parse(saved));
              } catch {
                // ignore parse errors
              }
            }
          }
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

  useEffect(() => {
    if (deviceFp) {
      refreshQuota(accessToken, deviceFp);
    }
  }, [accessToken, deviceFp, refreshQuota]);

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
      try {
        window.localStorage.setItem('skp-theme', next ? 'dark' : 'light');
      } catch {
        // ignore storage restrictions
      }
    }
  };

  const handleLoadSample = () => {
    setError(null);
    setFile(null);
    setIsDemoMode(true);
    setConvertedResult(null);
    setPaidStatus(null);
    setInspecting(true);
    setTimeout(() => {
      setInspectData({
        filename: 'Modern_Glass_Villa_2026.skp',
        sizeMb: '18.42',
        detectedYear: `SketchUp ${presetSource || '2026'}`,
      });
      setInspecting(false);
    }, 320);
  };

  const handleFileSelect = async (selectedFile: File) => {
    setError(null);
    setIsDemoMode(false);
    setConvertedResult(null);
    setPaidStatus(null);

    if (!selectedFile.name.toLowerCase().endsWith('.skp')) {
      setError('Please upload a valid SketchUp (.skp) model file.');
      return;
    }

    if (selectedFile.size > 200 * 1024 * 1024) {
      setError(
        'File size exceeds the 200 MB limit. Please upload a smaller .skp file.'
      );
      return;
    }

    setFile(selectedFile);
    setInspecting(true);
    trackEvent('skp_upload', {
      file_size_mb: Number((selectedFile.size / (1024 * 1024)).toFixed(2)),
    });

    try {
      const localInfo = await inspectSkpLocally(selectedFile);

      if (selectedFile.size <= 4 * 1024 * 1024) {
        try {
          const formData = new FormData();
          formData.append('file', selectedFile);
          const res = await fetch('/api/inspect', {
            method: 'POST',
            body: formData,
          });
          const data = await safeParseJson(res);
          if (res.ok && data?.detectedYear) {
            setInspectData(data);
            trackEvent('skp_inspect_success', { detected_year: data.detectedYear });
            return;
          }
        } catch {
          // fall back to instant local inspection
        }
      }

      setInspectData(localInfo);
      trackEvent('skp_inspect_success', {
        detected_year: localInfo.detectedYear,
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
    if ((!file && !isDemoMode) || converting) return;

    setConverting(true);
    setProgress(18);
    setError(null);
    setPaidStatus(null);
    trackEvent('skp_convert_start', { target_version: targetVersion });

    const interval = setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + 16 : prev));
    }, 200);

    if (isDemoMode && !file) {
      setTimeout(() => {
        clearInterval(interval);
        setProgress(100);
        setConvertedResult({
          success: true,
          fileId: 'sample-demo',
          filename: `Modern_Glass_Villa_v${targetVersion}.skp`,
          targetVersion: `SketchUp ${targetVersion}`,
          fileSizeMb: '17.85',
          downloadUrl: '#',
        });
        setConverting(false);
      }, 1100);
      return;
    }

    try {
      let data: any;

      if (file!.size > 4 * 1024 * 1024) {
        const directResp = await fetch(
          `${DIRECT_ORACLE_BACKEND}/api/convert?target=${encodeURIComponent(
            targetVersion
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/octet-stream' },
            body: file!,
          }
        );
        const directJson = await safeParseJson(directResp);
        if (!directResp.ok || !directJson?.success) {
          throw new Error(directJson?.error || 'Direct cloud conversion failed');
        }
        const outputFilename = `${file!.name.replace(
          /\.skp$/i,
          ''
        )}_v${targetVersion}.skp`;
        data = {
          success: true,
          fileId: directJson.task_id,
          filename: outputFilename,
          targetVersion: `SketchUp ${targetVersion}`,
          downloadUrl: `${DIRECT_ORACLE_BACKEND}${directJson.download_url}`,
          fileSizeMb:
            directJson.details?.output_size_mb ||
            (file!.size / (1024 * 1024)).toFixed(2),
          details: directJson.details,
        };
      } else {
        const formData = new FormData();
        formData.append('file', file!);
        formData.append('targetVersion', targetVersion);
        if (inspectData?.detectedYear) {
          formData.append('sourceVersion', inspectData.detectedYear);
        }
        if (typeof window !== 'undefined') {
          formData.append('landingPath', window.location.pathname);
          if (document.referrer) {
            formData.append('referrer', document.referrer.slice(0, 300));
          }
          const utm = new URLSearchParams(window.location.search).get('utm_source');
          if (utm) formData.append('utmSource', utm.slice(0, 100));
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

        data = await safeParseJson(res);
        if (!res.ok) throw new Error(data.error || 'Conversion failed');
      }

      clearInterval(interval);
      setProgress(100);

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

  const handleClaimFreeDownload = async () => {
    if (!convertedResult || claimingFree) return;
    if (!accessToken) {
      setAuthModalOpen(true);
      return;
    }
    setClaimingFree(true);
    setError(null);
    try {
      const fp = deviceFp || (await getDeviceFingerprint());
      const headers: HeadersInit = { 'Content-Type': 'application/json' };
      if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

      const sizeMb = file
        ? Number((file.size / (1024 * 1024)).toFixed(2))
        : Number(convertedResult.fileSizeMb || 0);

      const res = await fetch('/api/quota', {
        method: 'POST',
        headers,
        body: JSON.stringify({ fp, fileSizeMb: sizeMb }),
      });
      const data = await safeParseJson(res);
      if (!res.ok || !data.allowed) {
        await refreshQuota(accessToken, fp);
        throw new Error(data.error || 'Daily free quota unavailable.');
      }

      setPaidStatus('free_daily');
      trackEvent('skp_free_daily_download', { file_size_mb: sizeMb });
      await refreshQuota(accessToken, fp);

      // Immediately trigger browser file download
      if (convertedResult.downloadUrl && convertedResult.downloadUrl !== '#') {
        const a = document.createElement('a');
        a.href = convertedResult.downloadUrl;
        a.download = convertedResult.filename || 'converted.skp';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } catch (err: any) {
      setError(err.message || 'Unable to claim free daily download.');
    } finally {
      setClaimingFree(false);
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
      const data = await safeParseJson(res);
      if (!res.ok || !data.allowed) {
        throw new Error(data.error || 'No credits remaining.');
      }
      setUserProfile({
        plan: data.plan || userProfile?.plan || 'free',
        planExpiresAt: userProfile?.planExpiresAt || null,
        credits: data.remainingCredits ?? 0,
      });
      setPaidStatus('credit');
      trackEvent('skp_credit_unlock', {
        plan: data.plan || 'pack5',
      });
      if (deviceFp) refreshQuota(accessToken, deviceFp);
    } catch (err: any) {
      setError(err.message || 'Unable to unlock with credits.');
    } finally {
      setUnlockingCredit(false);
    }
  };

  const handleCheckout = async (plan: string) => {
    if (!accessToken) {
      setAuthModalOpen(true);
      return;
    }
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
      const data = await safeParseJson(res);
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
    setIsDemoMode(false);
    setInspectData(null);
    setConvertedResult(null);
    setPaidStatus(null);
    setError(null);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#version-converter"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to SketchUp converter
      </a>

      <Navbar
        locale={locale}
        t={t}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        userEmail={userEmail}
        userProfile={userProfile}
        isAdmin={isAdmin}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
      />

      <main className="flex-1 overflow-x-hidden">
        <section className="relative overflow-hidden border-b border-border/80 bg-blueprint-grid pb-14 pt-8 md:pb-20 md:pt-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/4 h-72 w-[520px] -translate-x-1/2 rounded-full bg-primary/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-1/4 h-64 w-[420px] translate-x-1/3 rounded-full bg-cta/12 blur-[110px]"
          />

          <div className="container relative">
            <div className="mx-auto max-w-4xl text-center">
              {breadcrumbLabel && (
                <nav
                  aria-label="Breadcrumb"
                  className="mb-3 flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground"
                >
                  <Link href="/" className="transition-colors hover:text-primary">
                    Aoidos
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  <Link href="/skp-converter" className="transition-colors hover:text-primary">
                    SKP Converter
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  <span className="font-semibold text-foreground">{breadcrumbLabel}</span>
                </nav>
              )}

              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/90 px-3.5 py-1 shadow-sm backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-cta" />
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {t.eyebrow}
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-[54px] md:leading-[1.08]">
                {customH1 || t.h1}
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-base font-medium text-muted-foreground sm:text-lg">
                {customSubtitle || t.subtitle}
              </p>

              <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground">
                {[t.trust1, t.trust2, t.trust3].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary/12 text-primary">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ConverterWorkspace
              locale={locale}
              t={t}
              quota={quota}
              file={file}
              isDemoMode={isDemoMode}
              isDragging={isDragging}
              setIsDragging={setIsDragging}
              targetVersion={targetVersion}
              setTargetVersion={setTargetVersion}
              inspecting={inspecting}
              inspectData={inspectData}
              converting={converting}
              progress={progress}
              convertedResult={convertedResult}
              error={error}
              checkoutLoading={checkoutLoading}
              paidStatus={paidStatus}
              claimingFree={claimingFree}
              userProfile={userProfile}
              unlockingCredit={unlockingCredit}
              fileInputRef={fileInputRef}
              onFileSelect={handleFileSelect}
              onDrop={handleDrop}
              onLoadSample={handleLoadSample}
              onConvert={handleConvert}
              onClaimFreeDownload={handleClaimFreeDownload}
              onUseCredit={handleUseCredit}
              onCheckout={handleCheckout}
              onOpenAuth={() => setAuthModalOpen(true)}
              onReset={resetWorkspace}
            />
          </div>
        </section>

        <MarketingSections
          locale={locale}
          t={t}
          pairConfig={pairConfig}
          onCheckout={handleCheckout}
          onOpenAuth={() => setAuthModalOpen(true)}
        />
      </main>

      <Footer locale={locale} />
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}
