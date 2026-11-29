import { Metadata } from 'next';
import Home from '../../page';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = params.slug.replace(/-/g, ' ');
  const title = `Convert ${slug.toUpperCase()} Online | SKP Downconvert`;
  const description = `Instantly downconvert ${slug} (.skp) files online without SketchUp Pro. 100% layer and material preservation.`;

  return {
    title,
    description,
    keywords: [
      slug,
      `${slug} online`,
      `${slug} free`,
      'sketchup version converter',
      'downconvert skp',
    ],
  };
}

export async function generateStaticParams() {
  return [
    { slug: 'sketchup-2026-to-2020' },
    { slug: 'sketchup-2026-to-2017' },
    { slug: 'sketchup-2025-to-2020' },
    { slug: 'sketchup-2025-to-2017' },
    { slug: 'sketchup-2024-to-2020' },
    { slug: 'sketchup-2024-to-2017' },
    { slug: 'sketchup-2026-to-2022' },
    { slug: 'sketchup-2025-to-2022' },
  ];
}

export default function ConvertSlugPage({ params }: Props) {
  return <Home />;
}
