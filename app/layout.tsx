import type { Metadata } from 'next';
import './globals.css';
import AnalyticsScripts from '../components/AnalyticsScripts';
import { buildHrefLangAlternates } from '../lib/i18n';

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

  // Protect React DOM reconciliation from browser auto-translate (<font> node wrapping, react#11538)
  if (typeof Node === 'function' && Node.prototype) {
    var origRemoveChild = Node.prototype.removeChild;
    Node.prototype.removeChild = function(child) {
      if (child && child.parentNode !== this) {
        return child;
      }
      return origRemoveChild.apply(this, arguments);
    };
    var origInsertBefore = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function(newNode, referenceNode) {
      if (referenceNode && referenceNode.parentNode !== this) {
        return newNode;
      }
      return origInsertBefore.apply(this, arguments);
    };
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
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
                  name: 'Daily Free Tier (Sign-in required, 1/day, up to 20 MB)',
                  price: '0.00',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  name: '5-File Credit Pack (Never Expires)',
                  price: '4.90',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  name: 'Monthly Pro Unlimited (30 Days)',
                  price: '9.90',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  name: 'Annual Pro Unlimited (365 Days)',
                  price: '24.90',
                  priceCurrency: 'USD',
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className="bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary"
        style={
          {
            '--font-heading': '"Outfit", sans-serif',
            '--font-body': '"Plus Jakarta Sans", sans-serif',
            '--font-mono': '"JetBrains Mono", monospace',
          } as React.CSSProperties
        }
      >
        {children}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
