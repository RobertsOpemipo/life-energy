import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

// The preview card shown when a link to the site is shared (WhatsApp, LinkedIn, Slack, X...).
// Generated from code at build time, so it always matches the brand.
export const alt = 'LifeEnergy: installation and maintenance of solar panels';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(160deg, #0f3325 0%, #0e1d16 100%)',
          color: 'white',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: 'radial-gradient(circle, rgba(255,178,30,0.55) 0%, rgba(255,178,30,0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 120,
            top: 110,
            width: 150,
            height: 150,
            borderRadius: 9999,
            background: 'linear-gradient(135deg, #ffb21e, #f26b1d)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 34, fontWeight: 600 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#1f8a5b' }} />
          {site.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, maxWidth: 860 }}>
            Installation and maintenance of solar panels
          </div>
          <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.65)' }}>
            Homes · Businesses · Battery storage · Monitoring
          </div>
        </div>
      </div>
    ),
    size
  );
}
