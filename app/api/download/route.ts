import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get('name') || 'converted_model.skp';
  const remotePath = searchParams.get('remote');
  const backendUrl = process.env.CONVERTER_BACKEND_URL || 'https://euros-cannon-identifier-fun.trycloudflare.com';

  if (remotePath) {
    try {
      const targetUrl = `${backendUrl}${remotePath.startsWith('/') ? '' : '/'}${remotePath}`;
      const resp = await fetch(targetUrl);
      if (resp.ok) {
        const fileBuffer = Buffer.from(await resp.arrayBuffer());
        return new NextResponse(fileBuffer, {
          status: 200,
          headers: {
            'Content-Type': 'application/octet-stream',
            'Content-Disposition': `attachment; filename="${name}"`,
          },
        });
      }
    } catch (e) {
      console.error('Remote file download error:', e);
    }
  }

  // Fallback sample header response
  const sampleHeader = Buffer.from(
    'SketchUp Model\x00' + 'Converted with SKP Downconverter\x00'
  );

  return new NextResponse(sampleHeader, {
    status: 200,
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${name}"`,
    },
  });
}
