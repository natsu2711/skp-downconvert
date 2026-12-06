import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Aoidos — Online SKP Version Converter & Audio Stem Studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #080d19 0%, #0f172a 55%, #172554 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: 'linear-gradient(135deg, #2563eb 0%, #ea580c 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 800,
              color: '#fff',
            }}
          >
            A
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>
              aoidos.org
            </span>
            <span style={{ fontSize: 16, color: '#93c5fd', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Online File & Audio Utility Studio
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 960 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            SketchUp Version Converter &amp; Neural Audio Stem Tools
          </div>
          <div style={{ fontSize: 24, color: '#cbd5e1', lineHeight: 1.4 }}>
            Downconvert SketchUp 2026/2025/2024 .skp files to 2020 or 2017 Make, check .skp headers locally, and isolate vocals online — fast &amp; private.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {['SKP 2026 → 2017', 'Free Version Checker', 'VocalSplit AI', '60-Min Auto-Purge'].map(
            (badge) => (
              <div
                key={badge}
                style={{
                  padding: '10px 20px',
                  borderRadius: 999,
                  background: 'rgba(37, 99, 235, 0.22)',
                  border: '1px solid rgba(147, 197, 253, 0.35)',
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#e0f2fe',
                }}
              >
                {badge}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
