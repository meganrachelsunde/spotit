import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'edge',
};

export default function handler() {
  return new ImageResponse(
    {
      type: 'div',
      props: {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #ffe0ea 0%, #fffaf5 50%, #fff4c2 100%)',
          fontFamily: 'Georgia, serif',
        },
        children: [
          {
            type: 'div',
            props: {
              style: { display: 'flex', alignItems: 'baseline', marginBottom: '20px' },
              children: [
                {
                  type: 'span',
                  props: {
                    style: { fontSize: '120px', fontWeight: 900, color: '#3d2438' },
                    children: 'spot ',
                  },
                },
                {
                  type: 'span',
                  props: {
                    style: { fontSize: '120px', fontWeight: 900, color: '#e94560', fontStyle: 'italic' },
                    children: 'it',
                  },
                },
                {
                  type: 'span',
                  props: {
                    style: { fontSize: '120px', fontWeight: 900, color: '#ff8fb1' },
                    children: '♡',
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                fontSize: '36px',
                color: '#6b4a63',
                letterSpacing: '3px',
                fontFamily: 'Arial, sans-serif',
                marginBottom: '25px',
              },
              children: "saw something cute? let's find it.",
            },
          },
          {
            type: 'div',
            props: {
              style: {
                fontSize: '26px',
                color: '#c9a24a',
                letterSpacing: '2px',
                fontFamily: 'Arial, sans-serif',
              },
              children: 'find it · save it · love it',
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
    }
  );
}
