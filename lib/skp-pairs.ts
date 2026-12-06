export interface SkpVersionInfo {
  year: string;
  majorNumber: string;
  formatType: 'versionless' | 'legacy';
  releaseHighlight: string;
  downgradeNote: string;
  commonUsers: string;
}

export const SKP_VERSIONS: Record<string, SkpVersionInfo> = {
  '2026': {
    year: '2026',
    majorNumber: '26.0',
    formatType: 'versionless',
    releaseHighlight:
      'Latest Trimble release using the modern versionless SKP container with enhanced photoreal PBR materials, environments, and updated Live Components.',
    downgradeNote:
      'Removes 2026-only environment skyboxes and downgrades PBR reflection maps to standard diffuse textures while preserving 100% of geometry, UV mapping, scenes, and tags.',
    commonUsers: 'Modern architectural studios and Trimble Pro subscribers on the newest release.',
  },
  '2025': {
    year: '2025',
    majorNumber: '25.0',
    formatType: 'versionless',
    releaseHighlight:
      'Introduced native Photoreal Materials, 360° Environments, and updated interoperability pipelines inside the versionless SKP format.',
    downgradeNote:
      'Converts 2025 photoreal PBR material slots into standard SketchUp materials so older engines load textures cleanly without blank faces.',
    commonUsers: 'Design firms and 3D Warehouse contributors publishing modern studio assets.',
  },
  '2024': {
    year: '2024',
    majorNumber: '24.0',
    formatType: 'versionless',
    releaseHighlight:
      'Launched the new Graphics Engine with Ambient Occlusion styles and formally removed desktop "Save As older version" export.',
    downgradeNote:
      'Re-serializes the 2024 graphics style metadata and modern ZIP-based container into the exact binary header required by legacy releases.',
    commonUsers: 'Architects using SketchUp 2024 Pro collaborating with legacy contractors.',
  },
  '2023': {
    year: '2023',
    majorNumber: '23.0',
    formatType: 'versionless',
    releaseHighlight:
      'Added Revit Importer enhancements, Flip tool, and multi-threaded viewport improvements under the unified 2021+ versionless file container.',
    downgradeNote:
      'Translates versionless 2021+ schema records back into version-locked legacy blocks for pre-2021 installations.',
    commonUsers: 'Commercial BIM teams and interior studios transitioning between 2023 and legacy plugins.',
  },
  '2022': {
    year: '2022',
    majorNumber: '22.0',
    formatType: 'versionless',
    releaseHighlight:
      'Introduced Apple Silicon (M1/M2) native support, Tag Tool, and Search SketchUp inside the versionless SKP container.',
    downgradeNote:
      'Preserves Tag folders flattened cleanly into compatible Layers/Tags for older desktop versions.',
    commonUsers: 'macOS studios and mid-cycle Pro license holders.',
  },
  '2021': {
    year: '2021',
    majorNumber: '21.0',
    formatType: 'versionless',
    releaseHighlight:
      'First release to adopt SketchUp’s unified ZIP-based versionless SKP format and Tag Folders, breaking backward opening in SketchUp 2020 and earlier.',
    downgradeNote:
      'Converts the 2021 ZIP-based versionless container back into classic SketchUp OLE binary format so 2020 and 2017 can read it natively.',
    commonUsers: 'Teams using the first versionless format release.',
  },
  '2020': {
    year: '2020',
    majorNumber: '20.0',
    formatType: 'legacy',
    releaseHighlight:
      'The last classic perpetual-license era release before Trimble switched to versionless SKP files; renamed Layers to Tags and added Outliner visibility.',
    downgradeNote:
      'Widely regarded as the sweet-spot legacy target for V-Ray 5, Enscape 3, and perpetual Pro seats.',
    commonUsers: 'Perpetual license studios, rendering contractors, and CAD drafting teams.',
  },
  '2019': {
    year: '2019',
    majorNumber: '19.0',
    formatType: 'legacy',
    releaseHighlight:
      'Added Dashed Lines on layers and subscription licensing while retaining the classic binary SKP schema.',
    downgradeNote:
      'Maps modern Tags back to classic Layers with dashed line styling preserved where supported.',
    commonUsers: 'Engineering offices running standardized 2019 workstation images.',
  },
  '2018': {
    year: '2018',
    majorNumber: '18.0',
    formatType: 'legacy',
    releaseHighlight:
      'Introduced Filled Section Cuts, Named Sections, and Advanced Attributes in the classic SKP binary format.',
    downgradeNote:
      'Maintains section planes, groups, components, and UV coordinates cleanly for 2018 workstations.',
    commonUsers: 'Millwork shops, cabinetmakers, and legacy V-Ray 3.6/4 pipelines.',
  },
  '2017': {
    year: '2017',
    majorNumber: '17.2',
    formatType: 'legacy',
    releaseHighlight:
      'Final free desktop edition (SketchUp Make 2017). Still one of the most widely installed SketchUp builds worldwide for hobbyists, woodworkers, and students.',
    downgradeNote:
      'Ideal maximum-compatibility target for SketchUp Make 2017 users, university computer labs, and older Windows/macOS laptops.',
    commonUsers: 'SketchUp Make 2017 free users, woodworkers, students, and independent contractors.',
  },
  '8': {
    year: '8',
    majorNumber: '8.0',
    formatType: 'legacy',
    releaseHighlight:
      'Classic Google-era SketchUp 8 format widely used as a universal legacy interchange baseline for older CNC, Lumion, and third-party CAD importers.',
    downgradeNote:
      'Maximum legacy compatibility for old third-party plugins and vintage CAD importers that only parse SketchUp 8 binary headers.',
    commonUsers: 'Legacy CNC/CAM workflows, vintage game-modding pipelines, and old Lumion/Artlantis importers.',
  },
};

const SOURCE_YEARS = ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'] as const;
const TARGET_YEARS_STANDARD = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017'] as const;

export interface SkpPairConfig {
  slug: string;
  source: string;
  target: string;
  tier: 'core' | 'extended';
  exactErrorText: string;
  keyChallenge: string;
  preservedItems: string[];
  adjustedItems: string[];
  faqs: { q: string; a: string }[];
}

function buildPairConfig(source: string, target: string): SkpPairConfig {
  const srcInfo = SKP_VERSIONS[source];
  const tgtInfo = SKP_VERSIONS[target];
  const slug = `sketchup-${source}-to-${target}`;
  const isCore =
    (['2026', '2025', '2024'].includes(source) &&
      ['2022', '2021', '2020', '2017', '8'].includes(target)) ||
    (source === '2023' && ['2020', '2017'].includes(target));

  const targetNum = tgtInfo.majorNumber;
  const sourceNum = srcInfo.majorNumber;

  const exactErrorText =
    target === '2017'
      ? `This file was created in a newer version of SketchUp. You have version 17.2.2555. You need version ${sourceNum} or later to open this file.`
      : target === '8'
      ? `This does not appear to be a SketchUp 8 model (created in SketchUp ${source}, schema ${sourceNum}).`
      : `This file was created in a newer version of SketchUp. You have version ${targetNum}. You need version ${sourceNum} to open this file.`;

  const crossesVersionlessBoundary =
    srcInfo.formatType === 'versionless' && tgtInfo.formatType === 'legacy';

  const keyChallenge = crossesVersionlessBoundary
    ? `SketchUp ${source} saves inside Trimble's ZIP-based versionless container, whereas SketchUp ${target} only parses classic version-locked binary headers. Because recent SketchUp desktop versions removed native "Save As older version", opening a ${source} model in ${target} requires re-serializing the file schema.`
    : `Although SketchUp ${source} and SketchUp ${target} are close in generation, strict binary header checks and newer feature blocks (such as ${source} styles, materials, or section metadata) trigger version incompatibility dialogs when opened directly in SketchUp ${target}.`;

  const preservedItems = [
    'All 3D faces, edges, curves, and solid volumes (1:1 scale)',
    'Nested Groups, Components, and Outliner hierarchy',
    'Diffuse textures, UV mapping coordinates, and material assignments',
    target === '2017' || target === '2018' || target === '2019' || target === '8'
      ? 'Tags automatically mapped to native SketchUp Layers'
      : 'Tags, Tag visibility states, and Scene camera views',
    'Saved Camera Scenes, Section Planes, and Shadow settings',
  ];

  const adjustedItems = [
    ...(Number(source) >= 2025 && Number(target) < 2025
      ? ['2025/2026 Photoreal PBR roughness/metalness maps fall back to clean standard diffuse materials']
      : []),
    ...(Number(source) >= 2024 && Number(target) < 2024
      ? ['SketchUp 2024+ Ambient Occlusion viewport styles revert to standard shading styles']
      : []),
    ...(crossesVersionlessBoundary
      ? ['Modern versionless ZIP header is rewritten into classic binary SKP container (output size may change slightly due to legacy compression)']
      : ['Newer release metadata blocks are stripped cleanly to match target binary specification']),
    ...(target === '2017'
      ? ['Tag Folders (2021+) are flattened into individual SketchUp Make 2017 Layers without losing geometry']
      : []),
  ];

  const faqs = [
    {
      q: `How do I convert a SketchUp ${source} file to SketchUp ${target} without SketchUp Pro?`,
      a: `Drop your SketchUp ${source} (.skp) file into the workspace above, verify the detected file header for free, keep SketchUp ${target} selected as the target release, and click Convert. The entire conversion runs in the cloud in seconds—no desktop SketchUp Pro license or Windows-only Ruby plugin is required.`,
    },
    {
      q: `Will converting from SketchUp ${source} to ${target} work on macOS (Apple Silicon / Intel)?`,
      a: `Yes. Unlike the popular Eneroth Open Newer Version plugin—which only runs on Windows—Aoidos runs directly in Safari, Chrome, Edge, or Firefox on macOS, Windows, and Linux.`,
    },
    {
      q: `Are my textures, components, and scenes preserved when downconverting ${source} to ${target}?`,
      a: `Yes. Rather than exporting to a flat OBJ or FBX mesh, we rewrite the native SketchUp schema for version ${target}. Groups, nested components, UV textures, scenes, and ${
        Number(target) <= 2019 ? 'layers (converted from tags)' : 'tags'
      } remain fully editable.`,
    },
  ];

  return {
    slug,
    source,
    target,
    tier: isCore ? 'core' : 'extended',
    exactErrorText,
    keyChallenge,
    preservedItems,
    adjustedItems,
    faqs,
  };
}

// Generate all 36 standard pairs (2026..2018 -> lower years down to 2017) + 9 legacy SketchUp 8 pairs = 45 unique pairs!
const ALL_PAIRS_LIST: SkpPairConfig[] = [];

for (const src of SOURCE_YEARS) {
  const srcNum = Number(src);
  for (const tgt of TARGET_YEARS_STANDARD) {
    if (Number(tgt) < srcNum) {
      ALL_PAIRS_LIST.push(buildPairConfig(src, tgt));
    }
  }
  // Add high-intent SketchUp 8 legacy interchange target for every source year
  ALL_PAIRS_LIST.push(buildPairConfig(src, '8'));
}

export const ALL_SKP_PAIRS: SkpPairConfig[] = ALL_PAIRS_LIST;

export const SKP_PAIR_MAP: Record<string, SkpPairConfig> = Object.fromEntries(
  ALL_SKP_PAIRS.map((p) => [p.slug, p])
);

export function getSkpPairBySlug(slug: string): SkpPairConfig | null {
  return SKP_PAIR_MAP[slug.toLowerCase()] || null;
}

export function getRelatedSkpPairs(pair: SkpPairConfig, limit = 6): SkpPairConfig[] {
  const sameSource = ALL_SKP_PAIRS.filter(
    (p) => p.source === pair.source && p.slug !== pair.slug
  ).slice(0, 3);
  const sameTarget = ALL_SKP_PAIRS.filter(
    (p) => p.target === pair.target && p.slug !== pair.slug
  ).slice(0, 3);
  const combined = [...sameSource, ...sameTarget];
  const unique: SkpPairConfig[] = [];
  const seen = new Set<string>();
  for (const item of combined) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      unique.push(item);
    }
  }
  return unique.slice(0, limit);
}

export const POPULAR_PAIR_GROUPS = [
  {
    source: 'SketchUp 2026',
    badge: 'Latest',
    links: [
      { label: '2026 → 2020', href: '/convert/sketchup-2026-to-2020' },
      { label: '2026 → 2017 Make', href: '/convert/sketchup-2026-to-2017' },
      { label: '2026 → 2022', href: '/convert/sketchup-2026-to-2022' },
      { label: '2026 → 2021', href: '/convert/sketchup-2026-to-2021' },
      { label: '2026 → 2019', href: '/convert/sketchup-2026-to-2019' },
      { label: '2026 → SketchUp 8', href: '/convert/sketchup-2026-to-8' },
    ],
  },
  {
    source: 'SketchUp 2025',
    badge: 'Popular',
    links: [
      { label: '2025 → 2020', href: '/convert/sketchup-2025-to-2020' },
      { label: '2025 → 2017 Make', href: '/convert/sketchup-2025-to-2017' },
      { label: '2025 → 2022', href: '/convert/sketchup-2025-to-2022' },
      { label: '2025 → 2021', href: '/convert/sketchup-2025-to-2021' },
      { label: '2025 → 2018', href: '/convert/sketchup-2025-to-2018' },
      { label: '2025 → SketchUp 8', href: '/convert/sketchup-2025-to-8' },
    ],
  },
  {
    source: 'SketchUp 2024 & Earlier',
    badge: 'Legacy',
    links: [
      { label: '2024 → 2020', href: '/convert/sketchup-2024-to-2020' },
      { label: '2024 → 2017 Make', href: '/convert/sketchup-2024-to-2017' },
      { label: '2023 → 2020', href: '/convert/sketchup-2023-to-2020' },
      { label: '2023 → 2017 Make', href: '/convert/sketchup-2023-to-2017' },
      { label: '2022 → 2017 Make', href: '/convert/sketchup-2022-to-2017' },
      { label: '2021 → 2020', href: '/convert/sketchup-2021-to-2020' },
    ],
  },
];
