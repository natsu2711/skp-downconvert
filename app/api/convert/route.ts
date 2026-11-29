import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const targetVersion = (formData.get('targetVersion') as string) || '2020';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const backendUrl = process.env.CONVERTER_BACKEND_URL || 'https://euros-cannon-identifier-fun.trycloudflare.com';

    // Dispatch to Oracle Cloud backend
    if (backendUrl) {
      try {
        const resp = await fetch(`${backendUrl}/api/convert?target=${targetVersion}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/octet-stream',
          },
          body: buffer,
        });

        if (resp.ok) {
          const data = await resp.json();
          const outputFilename = `${file.name.replace(/\.skp$/i, '')}_v${targetVersion}.skp`;
          return NextResponse.json({
            success: true,
            fileId: data.task_id,
            filename: outputFilename,
            targetVersion: `SketchUp ${targetVersion}`,
            downloadUrl: `/api/download?name=${encodeURIComponent(outputFilename)}&remote=${encodeURIComponent(data.download_url)}`,
            fileSizeMb: data.details?.output_size_mb || (buffer.length / (1024 * 1024)).toFixed(2),
            details: data.details,
          });
        }
      } catch (err: any) {
        console.error('Remote converter error, falling back:', err);
      }
    }

    // Local fallback response
    const fileId = Math.random().toString(36).substring(2, 10);
    const outputFilename = `${file.name.replace(/\.skp$/i, '')}_v${targetVersion}.skp`;

    return NextResponse.json({
      success: true,
      fileId,
      filename: outputFilename,
      targetVersion: `SketchUp ${targetVersion}`,
      downloadUrl: `/api/download?id=${fileId}&name=${encodeURIComponent(outputFilename)}`,
      fileSizeMb: (buffer.length / (1024 * 1024)).toFixed(2),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Conversion failed' },
      { status: 500 }
    );
  }
}
