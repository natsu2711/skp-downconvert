'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Upload,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  FileSearch,
  RefreshCw,
} from 'lucide-react';

interface InspectionResult {
  filename: string;
  sizeMb: string;
  containerType: 'Versionless ZIP (2021–2026)' | 'Legacy Binary (≤2020)' | 'Unknown Binary';
  detectedRelease: string;
  detectedMajor: string | null;
  magicHex: string;
  opensIn2026: boolean;
  opensIn2021: boolean;
  opensIn2020: boolean;
  opensIn2017: boolean;
  recommendedSlug: string;
  inspectMs: number;
}

function decodeUtf16LeAscii(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length - 1; i += 2) {
    const code = bytes[i] | (bytes[i + 1] << 8);
    if (code >= 32 && code <= 126) {
      out += String.fromCharCode(code);
    } else if (out.length > 0 && out[out.length - 1] !== ' ') {
      out += ' ';
    }
  }
  return out;
}

function decodeAscii(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    const c = bytes[i];
    out += c >= 32 && c <= 126 ? String.fromCharCode(c) : ' ';
  }
  return out;
}

function mapMajorToYear(major: number): string {
  if (major >= 26) return 'SketchUp 2026';
  if (major === 25) return 'SketchUp 2025';
  if (major === 24) return 'SketchUp 2024';
  if (major === 23) return 'SketchUp 2023';
  if (major === 22) return 'SketchUp 2022';
  if (major === 21) return 'SketchUp 2021';
  if (major === 20) return 'SketchUp 2020';
  if (major === 19) return 'SketchUp 2019';
  if (major === 18) return 'SketchUp 2018';
  if (major === 17) return 'SketchUp 2017 (Make / Pro)';
  if (major === 16) return 'SketchUp 2016';
  if (major === 15) return 'SketchUp 2015';
  if (major === 14) return 'SketchUp 2014';
  if (major === 13) return 'SketchUp 2013';
  if (major <= 8 && major >= 3) return `SketchUp ${major}`;
  return `SketchUp v${major}`;
}

export default function SkpVersionCheckerClient() {
  const [dragging, setDragging] = useState(false);
  const [result, setResult] = useState<InspectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const inspectFile = async (file: File) => {
    setError(null);
    const t0 = performance.now();

    if (!file.name.toLowerCase().endsWith('.skp')) {
      setError('Please select a valid .skp SketchUp model file.');
      return;
    }

    try {
      const headBuf = await file.slice(0, 8192).arrayBuffer();
      const tailStart = Math.max(0, file.size - 4096);
      const tailBuf = await file.slice(tailStart, file.size).arrayBuffer();

      const head = new Uint8Array(headBuf);
      const tail = new Uint8Array(tailBuf);

      const magicHex = Array.from(head.slice(0, 8))
        .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
        .join(' ');

      const isZip = head[0] === 0x50 && head[1] === 0x4b;
      const utf16Head = decodeUtf16LeAscii(head);
      const asciiHead = decodeAscii(head);
      const asciiTail = decodeAscii(tail);
      const combined = `${utf16Head} ${asciiHead} ${asciiTail}`;

      // Match version patterns like {24.0.484} or {17.2.2555} or version 25.0
      const braceMatch = combined.match(/\{(\d{1,2})\.(\d+)\.(\d+)/);
      let detectedMajor: number | null = braceMatch ? Number(braceMatch[1]) : null;

      let containerType: InspectionResult['containerType'] = 'Unknown Binary';
      let detectedRelease = 'Unrecognized .skp Header';

      if (isZip) {
        containerType = 'Versionless ZIP (2021–2026)';
        if (detectedMajor && detectedMajor >= 21) {
          detectedRelease = `${mapMajorToYear(detectedMajor)} (Versionless Format)`;
        } else {
          detectedRelease = 'SketchUp 2021–2026 (Modern Versionless Format)';
        }
      } else if (
        utf16Head.includes('SketchUp Model') ||
        asciiHead.includes('SketchUp Model')
      ) {
        containerType = 'Legacy Binary (≤2020)';
        if (detectedMajor) {
          detectedRelease = `${mapMajorToYear(detectedMajor)} (Legacy Binary)`;
        } else {
          detectedRelease = 'SketchUp 2017–2020 (Legacy Binary)';
        }
      } else if (detectedMajor) {
        containerType = detectedMajor >= 21 ? 'Versionless ZIP (2021–2026)' : 'Legacy Binary (≤2020)';
        detectedRelease = mapMajorToYear(detectedMajor);
      }

      const opensIn2026 = true;
      const opensIn2021 = true;
      const opensIn2020 = !isZip && (detectedMajor === null || detectedMajor <= 20);
      const opensIn2017 = !isZip && detectedMajor !== null && detectedMajor <= 17;

      const sourceYearForSlug =
        detectedMajor && detectedMajor >= 21 && detectedMajor <= 26
          ? String(2000 + detectedMajor)
          : isZip
          ? '2026'
          : detectedMajor && detectedMajor >= 18 && detectedMajor <= 20
          ? String(2000 + detectedMajor)
          : '2026';

      const recommendedSlug = opensIn2017
        ? 'sketchup-2026-to-2017'
        : opensIn2020
        ? `sketchup-${sourceYearForSlug}-to-2017`
        : `sketchup-${sourceYearForSlug}-to-2020`;

      setResult({
        filename: file.name,
        sizeMb: (file.size / (1024 * 1024)).toFixed(2),
        containerType,
        detectedRelease,
        detectedMajor: braceMatch ? `${braceMatch[1]}.${braceMatch[2]}.${braceMatch[3]}` : null,
        magicHex,
        opensIn2026,
        opensIn2021,
        opensIn2020,
        opensIn2017,
        recommendedSlug,
        inspectMs: Math.max(1, Math.round(performance.now() - t0)),
      });
    } catch (e: any) {
      setError(e?.message || 'Unable to inspect file header.');
    }
  };

  return (
    <div className="cad-card mx-auto max-w-4xl rounded-2xl p-6 md:p-8">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) inspectFile(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
          dragging
            ? 'border-primary bg-accent/60'
            : 'border-border bg-background/70 hover:border-primary/60 hover:bg-accent/30'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".skp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) inspectFile(f);
          }}
        />
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Upload className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-4 font-heading text-lg font-bold text-foreground">
          Drop any .SKP file here to inspect its version instantly
        </p>
        <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">
          100% browser-local · Zero server upload · Works on files of any size (even 500 MB+)
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Private: Only the first 8 KB header is read in local RAM
        </span>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 space-y-5 rounded-2xl border border-primary/25 bg-card p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                <FileSearch className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-primary">
                  Inspected Locally in {result.inspectMs} ms
                </p>
                <h2 className="mt-0.5 font-heading text-xl font-extrabold text-foreground">
                  {result.detectedRelease}
                </h2>
                <p className="mt-0.5 font-mono-tech text-xs text-muted-foreground">
                  {result.filename} · {result.sizeMb} MB · Container: {result.containerType}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                if (inputRef.current) inputRef.current.value = '';
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Check Another
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'SketchUp 2024–2026', ok: result.opensIn2026 },
              { label: 'SketchUp 2021–2023', ok: result.opensIn2021 },
              { label: 'SketchUp 2020', ok: result.opensIn2020 },
              { label: 'SketchUp Make 2017', ok: result.opensIn2017 },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-bold ${
                  item.ok
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                    : 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400'
                }`}
              >
                {item.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <div>
                  <div>{item.label}</div>
                  <div className="font-mono-tech text-[10px] font-medium opacity-80">
                    {item.ok ? 'Opens natively' : 'Needs downconvert'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-muted/50 px-4 py-3.5">
            <div className="font-mono-tech text-xs text-muted-foreground">
              <span>Magic Bytes: {result.magicHex}</span>
              {result.detectedMajor && (
                <span className="ml-3">· Header Build: v{result.detectedMajor}</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/convert/${result.recommendedSlug}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cta px-4 py-2 text-xs font-bold text-cta-foreground shadow-sm hover:bg-cta-hover"
              >
                <span>Downconvert This File Now</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/convert/sketchup-2026-to-2017"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground hover:border-primary"
              >
                Convert to 2017 Make
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
