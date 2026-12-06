export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  updatedAt: string;
  heroSummary: string;
  ctaLabel: string;
  ctaHref: string;
  keywords: string[];
  sections: GuideSection[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  faqs: { q: string; a: string }[];
  relatedPairs: { label: string; href: string }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'fix-file-created-in-newer-version-of-sketchup',
    title: 'How to Fix "This File Was Created in a Newer Version of SketchUp" (2026 Guide)',
    metaTitle: 'Fix "This File Was Created in a Newer Version of SketchUp" Error Online',
    metaDescription:
      'Complete guide to fixing "This file was created in a newer version of SketchUp" on Mac and Windows. Compare 4 proven methods and downconvert .skp files online in 3 seconds.',
    category: 'Error Fix',
    readTime: '4 min read',
    updatedAt: '2026-12-06',
    heroSummary:
      'When you double-click a client or 3D Warehouse .skp model in SketchUp 2017–2020 and hit the version lock dialog, you do not need to buy a new SketchUp Pro seat. Here are the 4 working methods—and which one preserves native components on both Mac and Windows.',
    ctaLabel: 'Open Online SKP Converter',
    ctaHref: '/skp-converter',
    keywords: [
      'this file was created in a newer version of sketchup',
      'how to open newer sketchup file in older version',
      'fix sketchup version error',
      'convert skp to older version online',
    ],
    sections: [
      {
        heading: 'Why Does This Error Happen Now More Than Ever?',
        paragraphs: [
          'Two major changes by Trimble created a massive compatibility wall between modern studios and legacy workstations. First, starting with SketchUp 2021, Trimble introduced a new ZIP-based "versionless" .skp file container that SketchUp 2020 and SketchUp Make 2017 cannot parse at all.',
          'Second, in SketchUp 2024, 2025, and 2026, Trimble removed the classic desktop "Save As older version" dropdown. Even if your architect wants to send you a SketchUp 2017 or 2020 file, their default Save menu no longer shows legacy targets.',
        ],
        callout: {
          title: 'Quick Diagnosis First',
          body: 'Not sure which SketchUp release created your file? Drop it into our 100% free, zero-upload SKP Version Checker to read the exact binary header locally in your browser.',
        },
      },
      {
        heading: 'Method 1: Use an Online SKP Version Converter (Fastest, Works on Mac & Windows)',
        paragraphs: [
          'If you need to open and edit the model right now without installing plugins or creating a Trimble Pro trial, an online native schema converter is the fastest fix. Unlike generic OBJ/FBX converters, a native SKP downconverter preserves groups, nested components, UV textures, scenes, and tags/layers.',
        ],
        bullets: [
          'Step 1: Open the Aoidos SKP Converter and drop your .skp model (up to 200 MB).',
          'Step 2: Verify the detected source release (e.g., SketchUp 2024–2026 Modern Format).',
          'Step 3: Pick your installed version (SketchUp 2020, 2017 Make, 2018, 2019, or SketchUp 8) and download.',
        ],
      },
      {
        heading: 'Method 2: SketchUp for Web (Free Viewing, Limited Legacy Export)',
        paragraphs: [
          'Trimble offers a free browser viewer at app.sketchup.com. Because SketchUp for Web always runs the latest engine, it can open 2024–2026 models without throwing an error.',
          'However, SketchUp for Web Free cannot save back to SketchUp 2017 or 2020 desktop format directly—downloading from the web app still exports a modern versionless .skp file unless you export lossy STL/DAE meshes.',
        ],
      },
      {
        heading: 'Method 3: Eneroth Open Newer Version Plugin (Windows Only)',
        paragraphs: [
          'On Windows desktop editions (SketchUp 2017–2020), you can install the free Extension Warehouse plugin "Eneroth Open Newer Version". Note that this extension wraps Trimble’s Windows C++ DLL and does NOT work on macOS (Intel or Apple Silicon).',
        ],
      },
      {
        heading: 'Method 4: Avoid OBJ / FBX / DAE Round-Trips Unless Rendering Only',
        paragraphs: [
          'Generic mesh converters destroy SketchUp’s component hierarchy, merge layers/tags, triangulate clean architectural quads, and wipe camera scenes. Only use OBJ/FBX when moving into Blender or Unreal Engine—not when staying inside SketchUp.',
        ],
      },
    ],
    comparisonTable: {
      headers: ['Method', 'macOS Support', 'Windows Support', 'Keeps Components & Scenes', 'Speed'],
      rows: [
        ['Aoidos Online SKP Converter', 'Yes (Browser)', 'Yes (Browser)', '100% Native SKP', '~3 seconds'],
        ['Eneroth Open Newer Version', 'No (Windows DLL)', 'Yes', 'Yes', '10–30 seconds + install'],
        ['SketchUp for Web Free', 'Yes', 'Yes', 'View only (no legacy save)', '1–2 minutes'],
        ['OBJ / FBX Mesh Export', 'Yes', 'Yes', 'No (flattens scenes/tags)', 'Slow + cleanup'],
      ],
    },
    faqs: [
      {
        q: 'Can I open a SketchUp 2026 file in SketchUp Make 2017 for free?',
        a: 'Yes. You can inspect any .skp header for free with no sign-in, and signed-in users get 1 free conversion per day (up to 20 MB) to convert SketchUp 2026/2025/2024 models directly into SketchUp 2017 Make format.',
      },
      {
        q: 'Why can’t my architect just click File > Save As > SketchUp 2020?',
        a: 'Starting with SketchUp 2024, Trimble removed the legacy version dropdown from the Save As dialog in favor of its versionless format.',
      },
    ],
    relatedPairs: [
      { label: 'SketchUp 2026 → 2020', href: '/convert/sketchup-2026-to-2020' },
      { label: 'SketchUp 2026 → 2017', href: '/convert/sketchup-2026-to-2017' },
      { label: 'SketchUp 2025 → 2020', href: '/convert/sketchup-2025-to-2020' },
      { label: 'SketchUp 2024 → 2017', href: '/convert/sketchup-2024-to-2017' },
    ],
  },
  {
    slug: 'eneroth-open-newer-version-mac-alternative',
    title: 'Eneroth Open Newer Version Not Working on Mac? Best macOS Alternatives (2026)',
    metaTitle: 'Eneroth Open Newer Version Mac Alternative — Convert SKP on macOS',
    metaDescription:
      'Eneroth Open Newer Version only supports Windows. Learn why it fails on Mac (M1/M2/M3/M4 & Intel) and how to open newer SketchUp 2026/2025/2024 files on macOS in seconds.',
    category: 'macOS Guide',
    readTime: '3 min read',
    updatedAt: '2026-12-06',
    heroSummary:
      'Thousands of Mac architects install Eneroth Open Newer Version from the Extension Warehouse only to see an error message or missing menu item. Because the extension relies on a Windows-only SketchUp C++ DLL, macOS users need a native browser-based alternative.',
    ctaLabel: 'Convert SKP on Mac Now',
    ctaHref: '/skp-converter',
    keywords: [
      'eneroth open newer version mac',
      'open newer sketchup file on mac',
      'sketchup version converter macos',
      'convert sketchup 2025 to 2017 mac',
    ],
    sections: [
      {
        heading: 'Why Eneroth Open Newer Version Does Not Work on macOS',
        paragraphs: [
          'The Eneroth Open Newer Version extension is built around a compiled Windows executable linked against Trimble’s SketchUp C SDK DLL. macOS (both Intel and Apple Silicon M1/M2/M3/M4) cannot load Windows binaries natively inside SketchUp’s Ruby runtime.',
          'Rather than setting up Parallels, Boot Camp, or Wine just to convert one client floorplan, you can downconvert the .skp file in Safari or Chrome in under 5 seconds.',
        ],
      },
      {
        heading: 'Best Working Alternative for Mac Designers',
        paragraphs: [
          'Aoidos SKP Converter runs server-side conversion with zero local plugin installation. It works identically on macOS Sequoia, Sonoma, Ventura, and older Intel Macs running SketchUp Make 2017 or SketchUp Pro 2020.',
        ],
        bullets: [
          'No Extension Warehouse errors or Ruby compatibility warnings',
          'Handles SketchUp 2026, 2025, 2024, 2023, 2022, and 2021 files seamlessly',
          'Supports models up to 200 MB with automatic 60-minute NDA file purging',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a macOS version of Eneroth Open Newer Version?',
        a: 'No. The extension has remained Windows-only due to underlying binary library packaging limitations. Browser-based converters like Aoidos SKP Converter are the fastest Mac-compatible alternative.',
      },
      {
        q: 'Does converting online work on Apple Silicon (M1/M2/M3/M4) Macs?',
        a: 'Yes. All header inspection runs natively in your browser and schema conversion runs on our cloud nodes, so it works on every Mac with zero Rosetta or virtualization needed.',
      },
    ],
    relatedPairs: [
      { label: 'SketchUp 2026 → 2017', href: '/convert/sketchup-2026-to-2017' },
      { label: 'SketchUp 2025 → 2020', href: '/convert/sketchup-2025-to-2020' },
      { label: 'SketchUp 2024 → 2020', href: '/convert/sketchup-2024-to-2020' },
    ],
  },
  {
    slug: 'sketchup-save-as-older-version-missing-fix',
    title: 'SketchUp "Save As Older Version" Missing in 2024, 2025 & 2026 — How to Back-Save',
    metaTitle: 'SketchUp Save As Older Version Missing (2024–2026) — How to Fix',
    metaDescription:
      'Trimble removed "Save As older version" in SketchUp 2024, 2025, and 2026. Here is why it disappeared and how to back-save .skp files to 2020 or 2017.',
    category: 'Workflow',
    readTime: '3 min read',
    updatedAt: '2026-12-06',
    heroSummary:
      'If you upgraded to SketchUp 2024, 2025, or 2026 and suddenly cannot find SketchUp 2020 or 2017 in your File > Save As menu, nothing is broken on your PC—Trimble officially retired legacy back-saving from the desktop UI.',
    ctaLabel: 'Back-Save SKP Online',
    ctaHref: '/skp-converter',
    keywords: [
      'sketchup save as older version missing',
      'sketchup 2024 save as older version',
      'sketchup 2025 back save 2020',
      'save sketchup 2026 as 2017',
    ],
    sections: [
      {
        heading: 'Why Trimble Removed Legacy Save-As Options',
        paragraphs: [
          'Since SketchUp 2021, all modern SketchUp versions share a unified "versionless" file format—meaning a 2026 file can generally be opened by 2021–2025 with a feature warning. Based on that change, Trimble removed legacy Save As options starting in SketchUp 2024.',
          'The real-world problem: millions of subcontractors, structural engineers, CNC shops, rendering studios, and students still run SketchUp 2020 perpetual licenses or SketchUp Make 2017—and those releases strictly refuse to open versionless files.',
        ],
      },
      {
        heading: 'How Studios Back-Save Deliverables for Legacy Clients in 2026',
        paragraphs: [
          'Instead of keeping an old copy of SketchUp 2023 installed solely as a converter bridge, architects drop finished deliverables into Aoidos SKP Converter to output SketchUp 2020, 2018, 2017, or SketchUp 8 files on demand.',
        ],
        bullets: [
          'Keep working in SketchUp 2025/2026 with full graphics speed',
          'Export client handoff packages to SketchUp 2020 or 2017 in 3 seconds',
          'Preserve scenes, tags/layers, and UV textures for downstream V-Ray/Enscape teams',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a Ruby script still save to SketchUp 2020 inside SketchUp 2024–2026?',
        a: 'Some Ruby API methods still expose version flags locally, but installing custom scripts on locked corporate machines is inconvenient. An online converter works instantly from any browser without touching your SketchUp install.',
      },
    ],
    relatedPairs: [
      { label: 'SketchUp 2026 → 2020', href: '/convert/sketchup-2026-to-2020' },
      { label: 'SketchUp 2025 → 2017', href: '/convert/sketchup-2025-to-2017' },
      { label: 'SketchUp 2024 → 2020', href: '/convert/sketchup-2024-to-2020' },
    ],
  },
  {
    slug: 'open-sketchup-2026-in-sketchup-make-2017',
    title: 'How to Open SketchUp 2026 & 2025 Files in SketchUp Make 2017 (Step-by-Step)',
    metaTitle: 'Open SketchUp 2026 & 2025 Files in SketchUp Make 2017 Online',
    metaDescription:
      'Still running the free SketchUp Make 2017 desktop app? Learn how to convert SketchUp 2026, 2025, 2024, and 3D Warehouse models so they open cleanly in SketchUp 2017.',
    category: 'SketchUp 2017',
    readTime: '4 min read',
    updatedAt: '2026-12-06',
    heroSummary:
      'SketchUp Make 2017 remains the most beloved free desktop version for woodworkers, hobbyists, and students. Here is how to bridge modern 2024–2026 models and 3D Warehouse downloads back into Make 2017 with full editability.',
    ctaLabel: 'Convert to SketchUp 2017',
    ctaHref: '/convert/sketchup-2026-to-2017',
    keywords: [
      'open sketchup 2026 in sketchup 2017',
      'sketchup make 2017 open newer file',
      'convert 3d warehouse model to sketchup 2017',
      'convert skp to 2017 online',
    ],
    sections: [
      {
        heading: 'Why 3D Warehouse Models Stop Opening in SketchUp Make 2017',
        paragraphs: [
          'Trimble retired direct SketchUp 2017 download links from the 3D Warehouse web interface, serving only modern versionless .skp files (2021–2026) and Collada (.dae) exports. Importing Collada often breaks scale, splits smooth surfaces into messy triangles, and loses component nesting.',
          'Converting the downloaded modern .skp directly into native SketchUp 2017 format keeps your woodworking joinery, furniture components, and dimensions crisp and editable.',
        ],
      },
      {
        heading: '3-Step Workflow for SketchUp Make 2017 Users',
        paragraphs: [
          'This workflow takes under 10 seconds and works on both Windows and older macOS machines:',
        ],
        bullets: [
          'Download the latest .skp file from 3D Warehouse or your client email.',
          'Upload it to our dedicated SketchUp 2026 → 2017 Converter (target version is pre-selected to 2017).',
          'Download the converted _v2017.skp file and double-click to open directly in SketchUp Make 2017.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What happens to SketchUp 2025 Tags and Tag Folders in Make 2017?',
        a: 'SketchUp Make 2017 uses "Layers" instead of "Tags". During conversion, modern Tags are cleanly mapped to Make 2017 Layers so object visibility and organization stay intact.',
      },
      {
        q: 'Will my file size change after converting to SketchUp 2017?',
        a: 'Yes, slightly. SketchUp 2021+ uses ZIP compression inside the .skp container, whereas SketchUp 2017 uses classic binary storage, so converted 2017 files are often 1.5× to 2.5× larger on disk—this is completely normal.',
      },
    ],
    relatedPairs: [
      { label: 'SketchUp 2026 → 2017', href: '/convert/sketchup-2026-to-2017' },
      { label: 'SketchUp 2025 → 2017', href: '/convert/sketchup-2025-to-2017' },
      { label: 'SketchUp 2024 → 2017', href: '/convert/sketchup-2024-to-2017' },
      { label: 'SketchUp 2023 → 2017', href: '/convert/sketchup-2023-to-2017' },
    ],
  },
  {
    slug: 'sketchup-version-history-and-file-format-guide',
    title: 'SketchUp Version History & .SKP File Format Compatibility Chart (2013–2026)',
    metaTitle: 'SketchUp Version History & SKP File Format Compatibility Chart (2013–2026)',
    metaDescription:
      'Complete engineering reference for SketchUp file formats from SketchUp 8 through SketchUp 2026: binary OLE vs 2021+ versionless ZIP schema, backward compatibility rules, and free version checker.',
    category: 'Reference',
    readTime: '5 min read',
    updatedAt: '2026-12-06',
    heroSummary:
      'Need to know which SketchUp versions can open each other without conversion? Bookmark this engineering compatibility reference covering binary headers, the 2021 versionless shift, and V-Ray / Enscape compatibility.',
    ctaLabel: 'Check Your .SKP Version Free',
    ctaHref: '/tools/sketchup-version-checker',
    keywords: [
      'sketchup version history',
      'sketchup file format compatibility',
      'sketchup versionless file format',
      'how to check sketchup file version',
    ],
    sections: [
      {
        heading: 'Legacy Binary (.skp ≤ 2020) vs Versionless Container (.skp 2021–2026)',
        paragraphs: [
          'Every SketchUp file from SketchUp 8 through SketchUp 2020 begins with a classic binary header encoding an exact version tag (for example, UTF-16LE "SketchUp Model" followed by "{20.0.xxx}" or "{17.2.xxx}"). If the opening software has a lower version number, SketchUp immediately blocks the file.',
          'Starting with SketchUp 2021, Trimble redesigned .skp into a compressed ZIP-based container (magic bytes 50 4B 03 04) designed to be "versionless" across 2021–2026. While SketchUp 2021 can read geometry saved in 2026 (skipping unknown new features), NO release from 2020 or earlier can parse the ZIP container.',
        ],
      },
      {
        heading: 'How to Check an .SKP File Version Without Opening SketchUp',
        paragraphs: [
          'You do not need to upload confidential client models to check their version. Our client-side SKP Version Checker reads only the first few kilobytes of your file directly inside your browser memory and identifies the container type and release generation in under 10 milliseconds.',
        ],
      },
    ],
    comparisonTable: {
      headers: ['Release', 'Internal Version', 'Container Format', 'Opens in 2020/2017?', 'Key Milestone'],
      rows: [
        ['SketchUp 2026', '26.x', 'Versionless (ZIP)', 'No (Needs Downconvert)', 'Latest PBR & Environments'],
        ['SketchUp 2025', '25.x', 'Versionless (ZIP)', 'No (Needs Downconvert)', 'Photoreal Materials'],
        ['SketchUp 2024', '24.x', 'Versionless (ZIP)', 'No (Needs Downconvert)', 'New Graphics Engine; Save-As Legacy Removed'],
        ['SketchUp 2021–2023', '21.x – 23.x', 'Versionless (ZIP)', 'No (Needs Downconvert)', 'Introduced Versionless Format & Tag Folders'],
        ['SketchUp 2020', '20.x', 'Legacy Binary', 'Opens in 2020+ only', 'Last Perpetual-Era Legacy Schema; Tags Rename'],
        ['SketchUp 2018–2019', '18.x – 19.x', 'Legacy Binary', 'Opens in same or newer', 'Filled Sections, Dashed Lines'],
        ['SketchUp Make 2017', '17.2', 'Legacy Binary', 'Opens in 2017–2026', 'Final Free Desktop Edition (Huge Install Base)'],
        ['SketchUp 8', '8.0', 'Legacy Binary', 'Universal (8–2026)', 'Maximum Third-Party CAD/CNC Compatibility'],
      ],
    },
    faqs: [
      {
        q: 'Can SketchUp 2021 open a SketchUp 2026 file without converting?',
        a: 'Usually yes with a newer-features warning because both share the versionless format, though newer PBR materials, Ambient Occlusion styles, and plugin data may behave better after explicit version targeting. SketchUp 2020 and earlier cannot open 2021–2026 files at all without converting.',
      },
      {
        q: 'How can I tell if an .skp file is modern or legacy before sending it to a contractor?',
        a: 'Use the free Aoidos SKP File Version Checker at /tools/sketchup-version-checker—it reads the file header locally in your browser with zero upload.',
      },
    ],
    relatedPairs: [
      { label: 'SketchUp 2026 → 2020', href: '/convert/sketchup-2026-to-2020' },
      { label: 'SketchUp 2026 → 2017', href: '/convert/sketchup-2026-to-2017' },
      { label: 'SketchUp 2021 → 2020', href: '/convert/sketchup-2021-to-2020' },
      { label: 'SketchUp 2026 → 8', href: '/convert/sketchup-2026-to-8' },
    ],
  },
];

export const GUIDE_MAP: Record<string, GuideArticle> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g])
);

export function getGuideBySlug(slug: string): GuideArticle | null {
  return GUIDE_MAP[slug.toLowerCase()] || null;
}
