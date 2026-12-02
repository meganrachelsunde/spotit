import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'edge',
};

export default function handler() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #ffe0ea 0%, #fffaf5 50%, #fff4c2 100%)',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '20px' }}>
          <span style={{ fontSize: '120px', fontWeight: 900, color: '#3d2438' }}>spot </span>
          <span style={{ fontSize: '120px', fontWeight: 900, color: '#e94560', fontStyle: 'italic' }}>it</span>
          <span style={{ fontSize: '120px', fontWeight: 900, color: '#ff8fb1' }}>♡</span>
        </div>
        <div
          style={{
            fontSize: '36px',
            color: '#6b4a63',
            letterSpacing: '3px',
            fontFamily: 'Arial, sans-serif',
            marginBottom: '25px',
          }}
        >
          saw something cute? let's find it.
        </div>
        <div
          style={{
            fontSize: '26px',
            color: '#c9a24a',
            letterSpacing: '2px',
            fontFamily: 'Arial, sans-serif',
          }}
        >
          find it · save it · love it
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}