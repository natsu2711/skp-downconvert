import React from 'react';
import type { Metadata } from 'next';
import VocalStudioPage from '../../../components/vocal/VocalStudioPage';
import {
  SITE_NAME,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '../../../lib/site';

export const metadata: Metadata = {
  title: 'VocalSplit AI — Online Vocal Remover, Podcast Cleaner & Stem Separator',
  description:
    'Separate vocals, spoken dialogue, and background music from MP3, WAV, MP4, or MOV files online. Real-time browser DAW preview and lossless 24-bit WAV stem export.',
  keywords: [
    'vocal remover online',
    'voice isolator online',
    'remove background noise from podcast',
    'extract dialogue from mp4 video',
    'acapella extractor online',
    'karaoke maker online',
  ],
  alternates: {
    canonical: absoluteUrl('/vocal-remover'),
  },
  openGraph: {
    title: 'VocalSplit AI — Online Vocal Remover & Neural Audio Stem Studio',
    description:
      'Isolate clean vocals, spoken dialogue, or instrumental backing tracks from any audio or video online.',
    url: absoluteUrl('/vocal-remover'),
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
};

const VOCAL_FAQS = [
  {
    q: 'How does VocalSplit AI separate vocals and instrumentals cleanly?',
    a: 'VocalSplit combines real-time Web Audio DSP previewing in your browser with Meta Demucs v4 neural source separation for studio exports, isolating lead vocals from drums, bass, and harmonic synths.',
  },
  {
    q: 'Can I upload MP4 or MOV video files directly?',
    a: 'Yes. Drop any MP4 or MOV clip directly into the DAW deck to export clean dialogue or music stems for Premiere Pro, Final Cut, or DaVinci Resolve.',
  },
  {
    q: 'How does the daily free export quota work?',
    a: 'Every signed-in user gets 1 free full stem export per day (up to 20 MB per file, resets at 00:00 UTC), plus unlimited real-time in-browser previewing.',
  },
];

export default function VocalRemoverPage() {
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Aoidos VocalSplit AI',
    url: absoluteUrl('/vocal-remover'),
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'All',
    offers: [
      { '@type': 'Offer', name: 'Free Daily Tier', price: '0.00', priceCurrency: 'USD' },
      { '@type': 'Offer', name: '5-Track Pack', price: '4.90', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Monthly Pro', price: '9.90', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Annual Pro', price: '24.90', priceCurrency: 'USD' },
    ],
  };
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Aoidos', path: '/' },
    { name: 'VocalSplit AI', path: '/vocal-remover' },
  ]);
  const faqJsonLd = buildFaqJsonLd(VOCAL_FAQS);

  return (
    <div className="min-h-dvh bg-[#070b14] text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <VocalStudioPage />
    </div>
  );
}
