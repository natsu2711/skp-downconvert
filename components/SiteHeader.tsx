'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Globe,
  Sun,
  Moon,
  User as UserIcon,
  LogOut,
  Coins,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';
import AuthModal from './AuthModal';
import { getSupabaseBrowser } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';
import {
  ALL_LOCALES,
  LOCALE_META,
  Locale,
  getLocalePath,
} from '../lib/i18n';

export default function SiteHeader({
  active = '',
  locale = 'en',
}: {
  active?: string;
  locale?: Locale;
}) {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<{
    plan: 'free' | 'pack5' | 'monthly' | 'yearly';
    credits: number;
  } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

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
      // ignore transient errors
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      setDarkMode(document.documentElement.classList.contains('dark'));
    }

    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.access_token) {
        setUserEmail(data.session.user.email || null);
        loadUserProfile(data.session.access_token);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.access_token) {
          setUserEmail(session.user.email || null);
          loadUserProfile(session.access_token);
        } else {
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

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next);
      try {
        window.localStorage.setItem('skp-theme', next ? 'dark' : 'light');
      } catch {
        // ignore
      }
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseBrowser();
    if (supabase) await supabase.auth.signOut();
    setUserEmail(null);
    setUserProfile(null);
    setIsAdmin(false);
  };

  const links = [
    { href: '/', label: 'All Tools', key: 'hub' },
    { href: '/skp-converter', label: 'SKP Converter', key: 'skp' },
    { href: '/tools/sketchup-version-checker', label: 'Version Checker', key: 'checker' },
    { href: '/vocal-remover', label: 'Vocal Remover', key: 'vocal' },
    { href: '/guides', label: 'Guides', key: 'guides' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-card/90 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-3">
          {/* Left: Brand + Primary Nav */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cta font-heading text-base font-extrabold text-white shadow-sm">
                A
              </span>
              <div className="flex flex-col">
                <span className="font-heading text-sm font-extrabold leading-none tracking-tight text-foreground sm:text-base">
                  Aoidos<span className="text-primary">.org</span>
                </span>
                <span className="mt-0.5 hidden font-mono-tech text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:block">
                  Utility Studio
                </span>
              </div>
            </Link>

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 text-sm font-medium lg:flex"
            >
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors ${
                    active === item.key
                      ? 'bg-accent font-semibold text-accent-foreground'
                      : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Language + Auth + Theme */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Compact Top-Right Language Selector */}
            <label className="relative hidden h-9 cursor-pointer items-center rounded-xl border border-border bg-background/80 px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted/60 sm:inline-flex">
              <Globe className="mr-1.5 h-3.5 w-3.5 text-primary" aria-hidden="true" />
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

            {/* Auth State */}
            {userEmail ? (
              <>
                <span className="hidden h-9 items-center gap-1.5 rounded-xl border border-primary/25 bg-accent px-3 font-mono-tech text-xs font-semibold text-accent-foreground md:inline-flex">
                  <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                  {userProfile?.plan === 'yearly'
                    ? 'Annual Pro ∞'
                    : userProfile?.plan === 'monthly'
                    ? 'Monthly Pro ∞'
                    : `${userProfile?.credits ?? 0} credits`}
                </span>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="hidden h-9 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted sm:inline-flex"
                  >
                    <BarChart3 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  title={`Sign out (${userEmail})`}
                  aria-label="Sign out"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  trackEvent('auth_modal_open', { source: 'hub_header' });
                  setAuthModalOpen(true);
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-95 sm:text-sm"
              >
                <UserIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign In / Free Account</span>
              </button>
            )}

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {darkMode ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-foreground lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-border bg-card px-4 py-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[42px] items-center rounded-xl px-3 text-sm font-semibold ${
                    active === item.key
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 flex items-center justify-between rounded-xl border border-border bg-background px-3 py-2 sm:hidden">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Globe className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Language
                </span>
                <select
                  aria-label="Select language (mobile)"
                  value={locale}
                  onChange={(e) => {
                    const nextLocale = e.target.value as Locale;
                    setMobileOpen(false);
                    router.push(getLocalePath(nextLocale));
                  }}
                  className="cursor-pointer bg-transparent text-xs font-bold text-foreground focus:outline-none"
                >
                  {ALL_LOCALES.map((loc) => (
                    <option key={loc} value={loc} className="bg-card text-foreground">
                      {LOCALE_META[loc].nativeName}
                    </option>
                  ))}
                </select>
              </div>
            </nav>
          </div>
        )}
      </header>

      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}
