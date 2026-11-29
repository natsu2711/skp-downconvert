import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get('name') || 'converted_model.skp';

  // In production, fetch the converted file from /tmp or storage.
  // Generate a valid mock .skp header download response for client verification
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
