import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.ORACLE_ISOLATOR_URL || 'http://127.0.0.1:8001';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('audio') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
    }

    const forwardData = new FormData();
    forwardData.append('audio', file);

    const clientIp =
      req.headers.get('cf-connecting-ip') ||
      (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
      'local';

    const response = await fetch(`${BACKEND_URL}/api/isolate`, {
      method: 'POST',
      headers: { 'X-Forwarded-For': clientIp },
      body: forwardData,
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return NextResponse.json(
        { error: data.error || data.detail || `Engine returned ${response.status}` },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Audio isolation failed' },
      { status: 500 }
    );
  }
}
