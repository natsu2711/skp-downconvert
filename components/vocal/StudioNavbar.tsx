'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Play, Pause, Menu, X, User as UserIcon, Coins, LogOut } from 'lucide-react';

interface StudioNavbarProps {
  isPlaying: boolean;
  onPrimaryAction: () => void;
  userEmail: string | null;
  userProfile: {
    plan: 'free' | 'pack5' | 'monthly' | 'yearly';
    credits: number;
  } | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

export function EqualizerMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="10" width="3" height="6" rx="1.5" fill="currentColor" opacity="0.7" />
      <rect x="8.5" y="5" width="3" height="14" rx="1.5" fill="currentColor" />
      <rect x="14" y="3" width="3" height="18" rx="1.5" fill="#22c55e" />
      <rect x="19.5" y="8" width="2.5" height="9" rx="1.25" fill="#06b6d4" />
    </svg>
  );
}

export default function StudioNavbar({
  isPlaying,
  onPrimaryAction,
  userEmail,
  userProfile,
  onOpenAuth,
  onSignOut,
}: StudioNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '/', label: 'Aoidos Hub', isRoute: true },
    { href: '/skp-converter', label: 'SKP Converter', isRoute: true },
    { href: '#mixer', label: 'Stem Mixer', isRoute: false },
    { href: '#workflows', label: 'Tools', isRoute: false },
    { href: '#pricing', label: 'Pricing', isRoute: false },
    { href: '#faq', label: 'FAQ', isRoute: false },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b14]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5 rounded-xl py-1">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/40 bg-gradient-to-br from-violet-600/30 via-[#121a2e] to-emerald-500/20 text-white shadow-lg shadow-violet-950/50 transition-transform duration-200 group-hover:-translate-y-0.5">
            <EqualizerMark className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="font-heading text-sm font-bold leading-none tracking-tight text-white sm:text-base">
              VocalSplit<span className="text-emerald-400">.ai</span>
            </span>
            <span className="mt-0.5 hidden font-mono-daw text-[10px] font-semibold uppercase tracking-wider text-violet-300/90 sm:block">
              Neural Stems v4
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 text-sm font-medium text-slate-300 lg:flex"
        >
          {links.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {userEmail ? (
            <>
              <span className="hidden h-10 items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 font-mono-daw text-xs font-semibold text-violet-200 sm:inline-flex">
                <Coins className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                {userProfile?.plan === 'yearly'
                  ? 'Annual Pro ∞'
                  : userProfile?.plan === 'monthly'
                  ? 'Monthly Pro ∞'
                  : `${userProfile?.credits ?? 0} credits`}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                title={`Sign out (${userEmail})`}
                aria-label="Sign out"
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Sign Out</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-semibold text-white transition-colors hover:border-violet-400/50 hover:bg-white/10 sm:px-3.5"
            >
              <UserIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={onPrimaryAction}
            className="hidden h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#22c55e] px-4 text-xs font-extrabold text-[#05130a] shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 sm:inline-flex"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Pause Studio' : 'Play Demo'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0d1324] px-4 py-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
