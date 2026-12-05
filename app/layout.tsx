import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import AnalyticsScripts from '../components/AnalyticsScripts';
import { buildHrefLangAlternates } from '../lib/i18n';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || 'https://skp-downconvert.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'SketchUp Version Converter Online | Downconvert .SKP Files (2026 to 2017)',
  description:
    'Online CAD utility to downconvert SketchUp (.skp) files from newer versions (2026, 2025, 2024) to legacy versions (2017-2023). Instant, lossless, no SketchUp Pro required.',
  keywords: [
    'convert sketchup to older version',
    'sketchup version converter',
    'downconvert sketchup',
    'open sketchup 2026 in sketchup 2020',
    'convert skp to 2017 online',
    'sketchup back save tool',
  ],
  authors: [{ name: 'SKP Downconvert Studio' }],
  verification: {
    google: 'd8c0ebacb32ca2f5',
  },
  alternates: {
    canonical: baseUrl,
    languages: buildHrefLangAlternates(baseUrl),
  },
  openGraph: {
    title: 'SketchUp Version Converter Online | Downconvert .SKP Files',
    description:
      'Instantly convert newer SketchUp (.skp) files (2026-2024) to legacy versions (2017-2023) online without installing desktop software.',
    url: baseUrl,
    siteName: 'SKP Downconvert',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SketchUp Version Converter Online',
    description:
      'Instant online .skp file downconverter. Convert 2026/2025/2024 models to 2017-2023.',
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('skp-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'SKP Downconvert',
              url: baseUrl,
              applicationCategory: 'DesignApplication',
              operatingSystem: 'All',
              offers: [
                {
                  '@type': 'Offer',
                  name: 'Single Conversion Pass',
                  price: '3.90',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  name: 'Project 5-Pack',
                  price: '9.90',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  name: 'Studio Lifetime Unlimited',
                  price: '24.90',
                  priceCurrency: 'USD',
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        {children}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
