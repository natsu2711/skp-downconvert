'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mic,
  Music,
  Radio,
  Layers,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { EqualizerMark } from './StudioNavbar';

const WORKFLOW_LINKS = [
  {
    href: '/vocal-remover/extract-vocals-from-song',
    label: 'Extract Vocals from Song',
    tag: 'Acapella',
  },
  {
    href: '/vocal-remover/remove-vocals-make-karaoke',
    label: 'Remove Vocals for Karaoke',
    tag: 'Minus-One',
  },
  {
    href: '/vocal-remover/remove-background-noise-from-podcast',
    label: 'Podcast Noise Cleaner',
    tag: 'Speech',
  },
  {
    href: '/vocal-remover/separate-music-from-video',
    label: 'Separate Music from Video',
    tag: 'MP4/MOV',
  },
  {
    href: '/vocal-remover/acapella-extractor-online',
    label: 'DJ Acapella Extractor',
    tag: 'Remix',
  },
  {
    href: '/vocal-remover/clean-interview-audio-noise',
    label: 'Clean Interview Audio',
    tag: 'Broadcast',
  },
];

const FAQS = [
  {
    q: 'How does VocalSplit AI separate vocals and instrumentals cleanly?',
    a: 'VocalSplit combines real-time Web Audio DSP previewing in your browser with Meta Demucs v4 neural source separation for studio exports, isolating lead vocals from drums, bass, and harmonic synths without hollow phase artifacts.',
  },
  {
    q: 'Can I upload MP4 or MOV video files directly?',
    a: 'Yes. Drop any MP4 or MOV clip directly into the DAW deck—the audio stream is decoded automatically so you can export clean dialogue or music stems for Premiere Pro, Final Cut, or DaVinci Resolve.',
  },
  {
    q: 'How does the daily free export quota work?',
    a: 'Every signed-in user gets 1 free full stem export per day (up to 20 MB per file, resets at 00:00 UTC), plus unlimited real-time in-browser previewing. For larger studio audio up to 100 MB or multiple songs per day, upgrade to a $4.90 5-Track Pack, $9.90 Monthly Pro, or $24.90 Annual Pro pass.',
  },
  {
    q: 'Are my unreleased demos and client audio kept private?',
    a: 'Yes. Browser previews process locally in Web Audio memory buffers, and cloud mastering jobs run on ephemeral storage wiped automatically after download. We never train models on user uploads.',
  },
];

interface StudioSectionsProps {
  onSelectPlan: (plan: 'pack5' | 'monthly' | 'yearly') => void;
  onOpenAuth: () => void;
}

export default function StudioSections({
  onSelectPlan,
  onOpenAuth,
}: StudioSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Bento Grid: Studio Use Cases (Lalal.ai & Moises Inspired) */}
      <section id="use-cases" className="py-16">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono-daw text-[11px] font-bold uppercase tracking-wider text-violet-300">
            Engineered For Audio Creators
          </span>
          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Transform Any Track Into Pristine Isolated Stems
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Mic,
              iconClass: 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-violet-600/30',
              borderAccent: 'hover:border-violet-500/40',
              title: 'Acapella Extraction',
              desc: 'Pull crystal-clear dry lead vocals for remixes, mashups, DJ live sets, and pitch tuning with zero robotic artifacts.',
            },
            {
              icon: Music,
              iconClass: 'bg-gradient-to-br from-emerald-500 to-cyan-500 text-[#05130a] shadow-emerald-500/30',
              borderAccent: 'hover:border-emerald-500/40',
              title: 'Karaoke & Minus-One',
              desc: 'Strip vocals cleanly while preserving punchy stereo drums, warm basslines, and lush synth pads for live covers.',
            },
            {
              icon: Radio,
              iconClass: 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-cyan-500/30',
              borderAccent: 'hover:border-cyan-500/40',
              title: 'Podcast & Speech Clean',
              desc: 'Eliminate cafe chatter, traffic rumble, and room AC hum from spoken dialogue in one studio pass.',
            },
            {
              icon: Layers,
              iconClass: 'bg-gradient-to-br from-fuchsia-500 to-rose-500 text-white shadow-fuchsia-500/30',
              borderAccent: 'hover:border-fuchsia-500/40',
              title: 'Video Audio Stripping',
              desc: 'Drop MP4 or MOV clips directly to separate voiceover from copyrighted BGM for YouTube and TikTok edits.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className={`studio-card rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 ${card.borderAccent}`}
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl shadow-lg ${card.iconClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-base font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-400">{card.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Specialized Workflow Directory (pSEO Internal Hub) */}
      <section id="workflows" className="py-10">
        <div className="daw-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-daw text-xs font-bold uppercase tracking-wider text-emerald-400">
                Dedicated Audio Pipelines
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-white">
                Explore Preset Stem Separation Tools
              </h2>
            </div>
            <span className="font-mono-daw text-xs text-slate-400">
              48kHz · 24-bit Mastering Engine
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex min-h-[54px] items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all hover:border-violet-400/50 hover:bg-violet-500/10"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-100 group-hover:text-white">
                    {item.label}
                  </div>
                  <div className="font-mono-daw text-[10px] uppercase tracking-wider text-emerald-400">
                    {item.tag}
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-400"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Tier Pricing: Free Daily (Login) + 5-Pack + Monthly Pro + Annual Pro */}
      <section id="pricing" className="py-16">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-daw text-xs font-bold uppercase tracking-wider text-emerald-400">
            1 Free Export Daily · Scale On Demand
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple Plans For Creators &amp; Studios
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
            Sign in free to export 1 track every day (up to 20 MB). Upgrade to 5-Pack,
            Monthly Pro, or Annual Pro for 100 MB lossless WAV stems and unlimited runs.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Tier 1: Free Daily */}
          <div className="studio-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="font-mono-daw text-xs font-bold uppercase tracking-wider text-emerald-400">
                Free Daily
              </div>
              <div className="mt-2 font-heading text-4xl font-bold text-white">$0</div>
              <p className="mt-1.5 text-xs text-slate-400">
                Free account required · Resets 00:00 UTC
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>1 free stem download per day (signed in)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>Up to 20 MB per audio/video file</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>Unlimited live A/B browser preview</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={onOpenAuth}
              className="mt-8 h-11 w-full cursor-pointer rounded-xl border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:bg-white/10"
            >
              Sign In Free (1/Day)
            </button>
          </div>

          {/* Tier 2: 5-Track Credit Pack */}
          <div className="studio-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="font-mono-daw text-xs font-bold uppercase tracking-wider text-violet-300">
                5-Track Credit Pack
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-heading text-4xl font-bold text-white">$4.90</span>
                <span className="font-mono-daw text-xs text-emerald-400">
                  $0.98 / track
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Credits never expire · Great for occasional projects
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-300">
                {[
                  '5 full song exports (never expire)',
                  'Up to 100 MB per file',
                  '24-bit WAV + 320kbps MP3 stems',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onSelectPlan('pack5')}
              className="mt-8 h-11 w-full cursor-pointer rounded-xl border border-violet-500/45 bg-violet-600/20 text-xs font-bold text-violet-100 transition-colors hover:bg-violet-600/35"
            >
              Get 5-Pack ($4.90)
            </button>
          </div>

          {/* Tier 3: Monthly Pro */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-violet-500 bg-gradient-to-b from-violet-950/60 via-[#121a2e] to-[#121a2e] p-6 shadow-xl shadow-violet-900/30">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-violet-600 px-3 py-0.5 font-mono-daw text-[10px] font-bold uppercase tracking-wider text-white">
              Sprint Favorite
            </div>
            <div>
              <div className="font-mono-daw text-xs font-bold uppercase tracking-wider text-violet-300">
                Monthly Pro
              </div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-bold text-white">$9.90</span>
                <span className="font-mono-daw text-xs text-slate-400">/ 30 days</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-300">
                Unlimited mastering for active releases &amp; podcasts.
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-200">
                {[
                  'Unlimited exports for 30 days',
                  'Up to 100 MB lossless audio/video',
                  'Priority Oracle DSP queue',
                  'Vocals + Instrumental WAV & MP3',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onSelectPlan('monthly')}
              className="mt-8 h-11 w-full cursor-pointer rounded-xl bg-violet-600 text-xs font-extrabold text-white shadow-lg shadow-violet-600/25 transition-colors hover:bg-violet-500"
            >
              Get Monthly Pro ($9.90)
            </button>
          </div>

          {/* Tier 4: Annual Pro (Best Value) */}
          <div className="relative flex flex-col justify-between rounded-2xl border-2 border-emerald-400 bg-gradient-to-b from-emerald-950/40 via-[#121a2e] to-[#121a2e] p-6 shadow-2xl shadow-emerald-950/50">
            <div className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#22c55e] px-3 py-0.5 font-mono-daw text-[10px] font-extrabold uppercase tracking-wider text-[#05130a] shadow-lg">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Save 79% · $2.08/mo
            </div>
            <div>
              <div className="font-mono-daw text-xs font-bold uppercase tracking-wider text-emerald-400">
                Annual Pro
              </div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-bold text-white">$24.90</span>
                <span className="font-mono-daw text-xs text-slate-400">/ year</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-300">
                365 days unlimited · Pays for itself in 2.5 months.
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-200">
                {[
                  'Unlimited exports for 365 days',
                  'Up to 100 MB lossless stems',
                  'VIP priority processing lane',
                  'Commercial use rights included',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onSelectPlan('yearly')}
              className="mt-8 h-11 w-full cursor-pointer rounded-xl bg-[#22c55e] text-xs font-extrabold text-[#05130a] shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              Get Annual Pro ($24.90/yr)
            </button>
          </div>
        </div>
      </section>

      {/* Accessible FAQ Accordion */}
      <section id="faq" className="mx-auto max-w-3xl py-12">
        <div className="mb-8 text-center">
          <p className="font-mono-daw text-xs font-bold uppercase tracking-widest text-violet-400">
            FAQ
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="studio-card overflow-hidden rounded-2xl transition-colors hover:border-violet-500/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-100 hover:text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-400' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 bg-black/20 px-5 pb-5 pt-3.5 text-xs leading-6 text-slate-300 sm:text-sm">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Studio Footer */}
      <footer className="mt-10 border-t border-white/10 bg-[#050810] py-10 text-xs text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/30 bg-[#121a2e] text-white">
              <EqualizerMark className="h-4 w-4" />
            </span>
            <div>
              <span className="font-heading text-sm font-bold text-white">
                VocalSplit<span className="text-emerald-400">.ai</span>
              </span>
              <span className="ml-2 font-mono-daw text-[11px] text-slate-500">
                © {new Date().getFullYear()}
              </span>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-daw text-[10px] font-semibold text-emerald-400 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              DSP Online
            </span>
          </div>

          <p className="flex items-center gap-1.5 text-center sm:text-right">
            <ShieldCheck className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            <span>Web Audio DSP &amp; Meta Demucs v4 · Lossless 48kHz Isolation</span>
          </p>
        </div>
      </footer>
    </>
  );
}
