import { Metadata } from 'next';
import SkpConverterPage from '../../../components/SkpConverterPage';

interface Props {
  params: { slug: string };
}

function parseSlug(slug: string) {
  const match = slug.match(/sketchup-(\d+)-to-(\d+)/i);
  if (match) {
    return { source: match[1], target: match[2] };
  }
  return { source: '2026', target: '2020' };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { source, target } = parseSlug(params.slug);
  const title = `Convert SketchUp ${source} to ${target} Online | SKP Downconvert`;
  const description = `Instantly convert SketchUp ${source} (.skp) files to SketchUp ${target} online without SketchUp Pro. Free header inspection and 100% material preservation.`;

  return {
    title,
    description,
    keywords: [
      `convert sketchup ${source} to ${target}`,
      `sketchup ${source} to ${target} online`,
      `downconvert skp ${source} to ${target}`,
      `open sketchup ${source} in ${target}`,
      'sketchup version converter',
    ],
    alternates: {
      canonical: `/convert/${params.slug}`,
    },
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
  const { source, target } = parseSlug(params.slug);

  return (
    <SkpConverterPage
      presetSource={source}
      presetTarget={target}
      breadcrumbLabel={`SketchUp ${source} to ${target}`}
      customH1={`Convert SketchUp ${source} to ${target}`}
      customSubtitle={`Downconvert .skp files from SketchUp ${source} into editable SketchUp ${target} models online.`}
    />
  );
}
