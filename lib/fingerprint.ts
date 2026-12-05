'use client';

function fnv1aHex(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function getCanvasSignature(): string {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 36;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 'no-ctx';
    ctx.textBaseline = 'top';
    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, 80, 18);
    ctx.fillStyle = '#ea580c';
    ctx.fillText('SKP-CAD-FP', 4, 4);
    return fnv1aHex(canvas.toDataURL());
  } catch {
    return 'no-canvas';
  }
}

/**
 * Generates a lightweight, deterministic browser device fingerprint.
 * Combines hardware/display/canvas signals so anonymous daily free quotas
 * resist casual cookie/localStorage clearing.
 */
export async function getDeviceFingerprint(): Promise<string> {
  if (typeof window === 'undefined') return 'ssr';

  const signals = [
    navigator.userAgent || '',
    navigator.language || '',
    String(navigator.hardwareConcurrency || ''),
    String(screen.width || '') + 'x' + String(screen.height || ''),
    String(screen.colorDepth || ''),
    Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    getCanvasSignature(),
  ].join('|');

  try {
    if (window.crypto?.subtle) {
      const data = new TextEncoder().encode(signals);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 24);
    }
  } catch {
    // fallback below
  }

  return `${fnv1aHex(signals)}${fnv1aHex(signals.split('').reverse().join(''))}`;
}
