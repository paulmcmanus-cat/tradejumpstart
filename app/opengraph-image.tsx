// OG image generated server-side using next/og — no external image hosting required.
// Renders at 1200x630 in brand colours with programme name and strapline.
// TODO: Consider a separate per-page OG image once the brand is more established.

import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Trade Jumpstart — Powered by Checkatrade'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0D1443',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
        }}
      >
        {/* Background decoration circles */}
        <div
          style={{
            position: 'absolute',
            right: -100,
            top: -100,
            width: 500,
            height: 500,
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.04)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -50,
            top: -50,
            width: 360,
            height: 360,
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.04)',
          }}
        />

        {/* Top: label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#FF3B2F',
            }}
          />
          <span
            style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            Powered by Checkatrade
          </span>
        </div>

        {/* Middle: Programme name + strapline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: '-0.04em',
              marginBottom: 32,
            }}
          >
            <span style={{ color: 'white' }}>Trade</span>
            <br />
            <span style={{ color: '#FF3B2F' }}>Jumpstart.</span>
          </div>
          <p
            style={{
              color: 'rgba(255,255,255,0.65)',
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.4,
              maxWidth: 700,
              margin: 0,
            }}
          >
            The missing link between UK trade apprenticeships and the businesses that need them.
          </p>
        </div>

        {/* Bottom: Stat bar */}
        <div
          style={{
            display: 'flex',
            gap: 60,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 32,
          }}
        >
          {[
            { number: '29,000', label: 'Learners' },
            { number: '10', label: 'CTECs' },
            { number: '£100m', label: 'Government investment' },
          ].map((stat) => (
            <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  color: 'white',
                  fontSize: 36,
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                {stat.number}
              </span>
              <span
                style={{
                  color: 'rgba(255,255,255,0.4)',
                  fontSize: 14,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}
