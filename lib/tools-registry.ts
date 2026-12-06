export type ToolCategory = 'all' | '3d-cad' | 'audio';

export interface HubToolItem {
  id: string;
  name: string;
  category: Exclude<ToolCategory, 'all'>;
  categoryLabel: string;
  badge: string;
  badgeTone: 'orange' | 'emerald' | 'violet';
  description: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
  icon: 'box' | 'search' | 'waveform';
}

/**
 * Central Registry of Aoidos Online Utilities.
 * To add any new tool in the future, append an entry here —
 * the homepage directory, category tabs, and filters scale automatically.
 */
export const HUB_TOOLS: HubToolItem[] = [
  {
    id: 'skp-converter',
    name: 'SketchUp Version Converter',
    category: '3d-cad',
    categoryLabel: '3D & CAD',
    badge: 'Most Popular',
    badgeTone: 'orange',
    description:
      'Downconvert SketchUp 2026, 2025, 2024, 2023, 2022, or 2021 .skp models to SketchUp 2020, 2017 Make, or SketchUp 8 in seconds while preserving textures, scenes, and components.',
    highlights: [
      '54 direct version-pair presets',
      '10 languages · Up to 200 MB models',
      'Works on macOS & Windows',
    ],
    href: '/skp-converter',
    ctaLabel: 'Launch SKP Converter',
    icon: 'box',
  },
  {
    id: 'skp-version-checker',
    name: 'SKP File Version Checker',
    category: '3d-cad',
    categoryLabel: '3D & CAD',
    badge: '100% Free · No Login',
    badgeTone: 'emerald',
    description:
      'Instantly identify which SketchUp version created any .skp file without uploading it. Parses binary OLE and 2021+ versionless ZIP headers locally in browser memory.',
    highlights: [
      'Zero file upload (100% local privacy)',
      'Detects exact internal schema header',
      'Includes 2013–2026 compatibility chart',
    ],
    href: '/tools/sketchup-version-checker',
    ctaLabel: 'Check .SKP Version Free',
    icon: 'search',
  },
  {
    id: 'vocal-remover',
    name: 'VocalSplit AI Remover',
    category: 'audio',
    categoryLabel: 'Audio & Media',
    badge: 'Neural Audio DSP',
    badgeTone: 'violet',
    description:
      'Separate lead vocals, spoken dialogue, and instrumental tracks from MP3, WAV, MP4, or MOV files with live A/B DAW previewing and neural stem separation.',
    highlights: [
      'Clean podcast & interview noise',
      'Extract acapellas or karaoke tracks',
      'Direct MP4/MOV video audio support',
    ],
    href: '/vocal-remover',
    ctaLabel: 'Open VocalSplit AI',
    icon: 'waveform',
  },
];
