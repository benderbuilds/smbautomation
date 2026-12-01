import { ImageResponse } from 'next/og';
import type { Solution } from '@/lib/solutions';

/* Social card for a keyword landing page, in the same dark style as the site-wide
   card in app/(site)/opengraph-image.tsx. */
export const OG_SIZE = { width: 1200, height: 630 };

export function solutionOgImage(page: Solution) {
  const headline = page.title.replace(/\s*\|\s*SMB Automation$/, '');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A0E1A',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 40, height: 3, background: '#E84E1A', display: 'flex' }} />
          <div
            style={{
              display: 'flex',
              fontSize: 24,
              letterSpacing: 4,
              color: 'rgba(255,255,255,0.72)',
              textTransform: 'uppercase',
            }}
          >
            SMB Automation
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 70, color: '#FFFFFF', lineHeight: 1.1, letterSpacing: -1 }}>
            {headline}
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#7B8CF5', marginTop: 28 }}>
            30-day free trial. No credit card required.
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 26, color: 'rgba(255,255,255,0.6)', letterSpacing: 1 }}>
          smbautomation.io
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
