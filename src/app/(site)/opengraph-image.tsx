import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'LinkVerse — Your personal universe of saved links';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #08070D 0%, #15121F 55%, #2a1a52 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div
            style={{
              width: '96px',
              height: '96px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '56px',
            }}
          >
            🔗
          </div>
          <span style={{ color: '#F0EDF8', fontSize: '52px', fontWeight: 700 }}>LinkVerse</span>
        </div>
        <div
          style={{
            color: '#F0EDF8',
            fontSize: '72px',
            fontWeight: 700,
            marginTop: '48px',
            lineHeight: 1.1,
            maxWidth: '900px',
            letterSpacing: '-2px',
          }}
        >
          Your personal universe of saved links.
        </div>
        <div style={{ color: '#9C95B5', fontSize: '32px', marginTop: '28px', maxWidth: '900px' }}>
          Organized, searchable, and always alive — synced across your browser and phone.
        </div>
      </div>
    ),
    { ...size },
  );
}
