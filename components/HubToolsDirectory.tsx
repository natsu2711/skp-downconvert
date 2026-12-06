'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Box, FileSearch, AudioWaveform } from 'lucide-react';
import { HUB_TOOLS, ToolCategory } from '../lib/tools-registry';

const CATEGORIES: { key: ToolCategory; label: string }[] = [
  { key: 'all', label: 'All Utilities' },
  { key: '3d-cad', label: '3D & CAD' },
  { key: 'audio', label: 'Audio & Media' },
];

export default function HubToolsDirectory() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('all');

  const visibleTools =
    activeCategory === 'all'
      ? HUB_TOOLS
      : HUB_TOOLS.filter((tool) => tool.category === activeCategory);

  return (
    <section className="container py-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-primary">
            Studio Utility Directory
          </p>
          <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Choose a Browser Utility
          </h2>
        </div>

        {/* Scalable Category Tabs for Future Tool Expansion */}
        <div
          role="tablist"
          aria-label="Filter tools by category"
          className="inline-flex w-fit items-center gap-1 rounded-xl border border-border bg-card p-1 shadow-sm"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.key)}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleTools.map((tool) => {
          const Icon =
            tool.icon === 'box'
              ? Box
              : tool.icon === 'search'
              ? FileSearch
              : AudioWaveform;
          const iconBg =
            tool.badgeTone === 'orange'
              ? 'bg-primary text-white shadow-primary/25'
              : tool.badgeTone === 'emerald'
              ? 'bg-emerald-600 text-white shadow-emerald-600/25'
              : 'bg-violet-600 text-white shadow-violet-600/25';
          const badgeClass =
            tool.badgeTone === 'orange'
              ? 'bg-cta/10 text-cta'
              : tool.badgeTone === 'emerald'
              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
              : 'bg-violet-500/10 text-violet-600 dark:text-violet-300';
          const ctaClass =
            tool.badgeTone === 'orange'
              ? 'bg-primary text-primary-foreground hover:opacity-95'
              : tool.badgeTone === 'emerald'
              ? 'border border-primary/40 bg-accent text-accent-foreground hover:bg-primary hover:text-white'
              : 'border border-border bg-background text-foreground hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300';

          return (
            <article
              key={tool.id}
              className="cad-card flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-sm ${iconBg}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-muted-foreground">
                      {tool.categoryLabel}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase ${badgeClass}`}
                    >
                      {tool.badge}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {tool.description}
                </p>
                <ul className="mt-4 space-y-1.5 font-mono-tech text-xs text-muted-foreground">
                  {tool.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>

              <Link
                href={tool.href}
                className={`mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${ctaClass}`}
              >
                <span>{tool.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
