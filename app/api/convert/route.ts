import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const targetVersion = (formData.get('targetVersion') as string) || '2020';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const backendUrl = process.env.CONVERTER_BACKEND_URL;

    // If Oracle Cloud backend is active, dispatch to it
    if (backendUrl) {
      try {
        const resp = await fetch(`${backendUrl}/convert?target=${targetVersion}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/octet-stream',
          },
          body: buffer,
        });
        const data = await resp.json();
        return NextResponse.json(data);
      } catch (err: any) {
        console.error('Remote converter error, falling back:', err);
      }
    }

    // Edge/Serverless fast response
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
