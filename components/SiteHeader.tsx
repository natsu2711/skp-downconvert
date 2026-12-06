import React from 'react';
import Link from 'next/link';

export default function SiteHeader({ active = '' }: { active?: string }) {
  const links = [
    { href: '/', label: 'All Tools', key: 'hub' },
    { href: '/skp-converter', label: 'SKP Converter', key: 'skp' },
    { href: '/tools/sketchup-version-checker', label: 'Version Checker', key: 'checker' },
    { href: '/guides', label: 'Guides', key: 'guides' },
    { href: '/vocal-remover', label: 'Vocal Remover', key: 'vocal' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-card/90 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cta font-heading text-base font-extrabold text-white shadow-sm">
            A
          </span>
          <div className="flex flex-col">
            <span className="font-heading text-sm font-extrabold leading-none tracking-tight text-foreground sm:text-base">
              Aoidos<span className="text-primary">.org</span>
            </span>
            <span className="mt-0.5 hidden font-mono-tech text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:block">
              Online Utility Studio
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1 overflow-x-auto text-xs font-semibold sm:text-sm">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors sm:px-3 ${
                active === item.key
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
