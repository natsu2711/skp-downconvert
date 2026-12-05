'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sun,
  Moon,
  LogOut,
  Coins,
  BarChart3,
  User as UserIcon,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import {
  ALL_LOCALES,
  LOCALE_META,
  Locale,
  LocaleCopy,
  getLocalePath,
} from '../lib/i18n';
import { trackEvent } from '../lib/analytics';

interface NavbarProps {
  locale: Locale;
  t: LocaleCopy;
  darkMode: boolean;
  onToggleTheme: () => void;
  userEmail: string | null;
  userProfile: {
    plan: 'free' | 'pack5' | 'monthly' | 'lifetime';
    planExpiresAt?: string | null;
    credits: number;
  } | null;
  isAdmin: boolean;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

export function BrandCubeMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 12L20.5 7.4M12 12L3.5 7.4M12 12V21.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export default function Navbar({
  locale,
  t,
  darkMode,
  onToggleTheme,
  userEmail,
  userProfile,
  isAdmin,
  onOpenAuth,
  onSignOut,
}: NavbarProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#version-converter', label: t.navConverter },
    { href: '#versions', label: t.navVersions },
    { href: '#how-it-works', label: t.navHowItWorks },
    { href: '#pricing', label: t.navPricing },
    { href: '#faq', label: t.navFaq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-card/85 backdrop-blur-xl transition-colors">
      <div className="container flex h-16 items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-7">
          <Link
            href={getLocalePath(locale)}
            className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:bg-muted/60"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-md shadow-primary/25 transition-transform duration-200 group-hover:-translate-y-0.5">
              <BrandCubeMark className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <span className="font-heading text-sm font-bold leading-none tracking-tight text-foreground sm:text-[15px]">
                SKP<span className="text-primary">Downconvert</span>
              </span>
              <span className="mt-0.5 hidden font-mono-tech text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:block">
                CAD Studio Utility
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 text-sm font-medium text-muted-foreground"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-muted/70 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Locale Switcher (Desktop/Tablet) */}
          <label className="relative hidden h-10 cursor-pointer items-center rounded-xl border border-border bg-background/80 px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted/60 sm:inline-flex">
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

          {/* User / Auth */}
          {userEmail ? (
            <>
              <span className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl border border-primary/25 bg-accent px-3 font-mono-tech text-xs font-semibold text-accent-foreground">
                <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                {userProfile?.plan === 'lifetime'
                  ? 'Lifetime ∞'
                  : userProfile?.plan === 'monthly'
                  ? 'Pro Monthly ∞'
                  : `${userProfile?.credits ?? 0} credits`}
              </span>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <BarChart3 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={onSignOut}
                title={`Sign out (${userEmail})`}
                aria-label="Sign out"
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">{t.signOut}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                trackEvent('auth_modal_open');
                onOpenAuth();
              }}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted/70 sm:text-sm"
            >
              <UserIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{t.signIn}</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light studio mode' : 'Switch to dark blueprint mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:bg-muted/70 hover:text-foreground"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 py-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {link.label}
              </a>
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
                  setMobileMenuOpen(false);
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
            {userEmail && userProfile && (
              <div className="mt-2 flex items-center justify-between rounded-xl border border-primary/20 bg-accent px-3 py-2.5 text-xs font-semibold text-accent-foreground">
                <span>Account Balance</span>
                <span className="font-mono-tech">
                  {userProfile.plan === 'lifetime'
                    ? 'Lifetime ∞'
                    : userProfile.plan === 'monthly'
                    ? 'Pro Monthly ∞'
                    : `${userProfile.credits} credits`}
                </span>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
