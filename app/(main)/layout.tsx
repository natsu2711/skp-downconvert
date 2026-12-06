import type { Metadata } from 'next';
import HtmlShell from '../../components/HtmlShell';
import { SITE_NAME, SITE_URL } from '../../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Aoidos — Free Online File & Audio Studio Utilities (SKP Converter & Vocal Remover)',
    template: '%s | Aoidos',
  },
  description:
    'Fast, private browser utilities for architects and creators: convert SketchUp (.skp) 2026/2025/2024 to 2020/2017, inspect .skp file versions locally, and isolate audio vocals online.',
  authors: [{ name: 'Aoidos Utility Studio', url: SITE_URL }],
  verification: {
    google: 'd8c0ebacb32ca2f5',
  },
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function MainRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HtmlShell lang="en">{children}</HtmlShell>;
}
