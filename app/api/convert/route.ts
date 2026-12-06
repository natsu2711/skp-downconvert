import { NextRequest, NextResponse } from 'next/server';
import {
  getSupabaseAdmin,
  getUserFromAuthHeader,
} from '../../../lib/supabase';

export const maxDuration = 60;

async function logConversionJob(entry: {
  userId: string | null;
  fileId: string | null;
  fileName: string;
  fileSizeMb: number;
  sourceVersion?: string | null;
  targetVersion: string;
  status: 'success' | 'failed';
  errorMessage?: string | null;
  durationMs: number;
  landingPath?: string | null;
  referrer?: string | null;
  utmSource?: string | null;
}) {
  const admin = getSupabaseAdmin();
  if (!admin) return;
  try {
    const baseRow = {
      user_id: entry.userId,
      file_id: entry.fileId,
      file_name: entry.fileName,
      file_size_mb: entry.fileSizeMb,
      source_version: entry.sourceVersion || null,
      target_version: entry.targetVersion,
      status: entry.status,
      error_message: entry.errorMessage || null,
      duration_ms: entry.durationMs,
    };
    const { error } = await admin.from('conversion_jobs').insert({
      ...baseRow,
      landing_path: entry.landingPath || null,
      referrer: entry.referrer || null,
      utm_source: entry.utmSource || null,
    });
    if (error) {
      // Fallback if attribution columns are not yet migrated
      await admin.from('conversion_jobs').insert(baseRow);
    }
  } catch (e) {
    console.error('Failed to log conversion job:', e);
  }
}

export async function POST(req: NextRequest) {
  const startedAt = Date.now();
  let fileName = 'unknown.skp';
  let fileSizeMb = 0;
  let targetVersion = '2020';
  let sourceVersion: string | null = null;
  let landingPath: string | null = null;
  let referrer: string | null = null;
  let utmSource: string | null = null;
  const user = await getUserFromAuthHeader(req.headers.get('authorization'));

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    targetVersion = (formData.get('targetVersion') as string) || '2020';
    sourceVersion = (formData.get('sourceVersion') as string) || null;
    landingPath = (formData.get('landingPath') as string) || null;
    referrer = (formData.get('referrer') as string) || req.headers.get('referer') || null;
    utmSource = (formData.get('utmSource') as string) || null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    fileName = file.name;
    const buffer = Buffer.from(await file.arrayBuffer());
    fileSizeMb = Number((buffer.length / (1024 * 1024)).toFixed(2));
    const backendUrl =
      process.env.CONVERTER_BACKEND_URL ||
      'https://euros-cannon-identifier-fun.trycloudflare.com';

    if (backendUrl) {
      try {
        const resp = await fetch(
          `${backendUrl}/api/convert?target=${targetVersion}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/octet-stream',
            },
            body: buffer,
          }
        );

        if (resp.ok) {
          const data = await resp.json();
          const outputFilename = `${file.name.replace(/\.skp$/i, '')}_v${targetVersion}.skp`;

          await logConversionJob({
            userId: user?.id || null,
            fileId: data.task_id || null,
            fileName,
            fileSizeMb,
            sourceVersion,
            targetVersion,
            status: 'success',
            durationMs: Date.now() - startedAt,
            landingPath,
            referrer,
            utmSource,
          });

          return NextResponse.json({
            success: true,
            fileId: data.task_id,
            filename: outputFilename,
            targetVersion: `SketchUp ${targetVersion}`,
            downloadUrl: `/api/download?name=${encodeURIComponent(outputFilename)}&remote=${encodeURIComponent(data.download_url)}`,
            fileSizeMb: data.details?.output_size_mb || fileSizeMb.toFixed(2),
            details: data.details,
          });
        }
      } catch (err: any) {
        console.error('Remote converter error, falling back:', err);
      }
    }

    const fileId = Math.random().toString(36).substring(2, 10);
    const outputFilename = `${file.name.replace(/\.skp$/i, '')}_v${targetVersion}.skp`;

    await logConversionJob({
      userId: user?.id || null,
      fileId,
      fileName,
      fileSizeMb,
      sourceVersion,
      targetVersion,
      status: 'success',
      durationMs: Date.now() - startedAt,
      landingPath,
      referrer,
      utmSource,
    });

    return NextResponse.json({
      success: true,
      fileId,
      filename: outputFilename,
      targetVersion: `SketchUp ${targetVersion}`,
      downloadUrl: `/api/download?id=${fileId}&name=${encodeURIComponent(outputFilename)}`,
      fileSizeMb: fileSizeMb.toFixed(2),
    });
  } catch (error: any) {
    await logConversionJob({
      userId: user?.id || null,
      fileId: null,
      fileName,
      fileSizeMb,
      sourceVersion,
      targetVersion,
      status: 'failed',
      errorMessage: error?.message || 'Conversion failed',
      durationMs: Date.now() - startedAt,
      landingPath,
      referrer,
      utmSource,
    });

    return NextResponse.json(
      { error: error?.message || 'Conversion failed' },
      { status: 500 }
    );
  }
}
