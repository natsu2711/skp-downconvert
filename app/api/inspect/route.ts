import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith('.skp')) {
      return NextResponse.json(
        { error: 'Only .skp (SketchUp model) files are supported.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const sizeBytes = buffer.length;
    const sizeMb = (sizeBytes / (1024 * 1024)).toFixed(2);

    // Read first 1024 bytes for inspection
    const header = buffer.subarray(0, 1024);
    const headerStr = header.toString('latin1');

    let detectedYear = 'SketchUp 2026/2025';
    let versionStr = '26.0+';

    // 1. Check for Modern ZIP-based format (2021+)
    if (header[0] === 0x50 && header[1] === 0x4b) {
      // PK magic
      detectedYear = 'SketchUp 2024–2026 (Modern Format)';
      versionStr = '2024+';
    } else if (headerStr.includes('SketchUp Model')) {
      detectedYear = 'SketchUp Legacy (2017–2020)';
      versionStr = 'Legacy';
    }

    return NextResponse.json({
      valid: true,
      filename: file.name,
      sizeBytes,
      sizeMb,
      detectedYear,
      versionStr,
      supportedTargets: [
        '2023',
        '2022',
        '2021',
        '2020',
        '2019',
        '2018',
        '2017',
      ],
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to inspect file' },
      { status: 500 }
    );
  }
}
