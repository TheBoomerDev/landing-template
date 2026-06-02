import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion'

export type HeroCompositionProps = {
  accent: string
  title: string
  subtitle: string
}

const HeroComposition = ({ accent, title, subtitle }: HeroCompositionProps) => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 110, mass: 0.8 } })
  const exit = spring({ frame: frame - 150, fps, config: { damping: 18, stiffness: 80 } })

  const cardX = interpolate(enter, [0, 1], [-120, 0])
  const cardY = interpolate(enter, [0, 1], [40, 0])
  const cardScale = interpolate(enter, [0, 1], [0.94, 1])
  const cardOpacity = interpolate(enter, [0, 1], [0, 1])

  const bar1 = spring({ frame: frame - 18, fps, config: { damping: 12, stiffness: 140 } })
  const bar2 = spring({ frame: frame - 32, fps, config: { damping: 12, stiffness: 140 } })
  const bar3 = spring({ frame: frame - 46, fps, config: { damping: 12, stiffness: 140 } })

  const ctaWidth = spring({ frame: frame - 60, fps, config: { damping: 14, stiffness: 120 } })
  const fade = interpolate(exit, [0, 1], [1, 0.92])

  const accentRGB = hexToRgb(accent)

  return (
    <AbsoluteFill style={{ background: 'transparent' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 'min(90%, 960px)',
          transform: `translate(-50%, -50%) translate(${cardX}px, ${cardY}px) scale(${cardScale})`,
          opacity: cardOpacity * fade,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 24,
          padding: 32,
          backdropFilter: 'blur(8px)',
          boxShadow: `0 30px 80px -20px rgba(${accentRGB}, 0.35)`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
          <span style={{ width: 10, height: 10, borderRadius: 9999, background: '#ef4444' }} />
          <span style={{ width: 10, height: 10, borderRadius: 9999, background: '#f59e0b' }} />
          <span style={{ width: 10, height: 10, borderRadius: 9999, background: '#10b981' }} />
          <span style={{ marginLeft: 12, fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.4 }}>
            hero-demo.mp4
          </span>
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: Math.min(width * 0.06, 56),
            fontWeight: 800,
            letterSpacing: -1.2,
            lineHeight: 1.05,
            color: '#fff',
            maxWidth: '85%'
          }}
        >
          {title}
        </h2>
        <p
          style={{
            margin: '12px 0 0',
            fontSize: 18,
            color: 'rgba(255,255,255,0.65)',
            maxWidth: '70%'
          }}
        >
          {subtitle}
        </p>

        <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Bar width={bar1} accent={accent} />
          <Bar width={bar2 * 0.78} accent={accent} />
          <Bar width={bar3 * 0.55} accent={accent} />
        </div>

        <div
          style={{
            marginTop: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24
          }}
        >
          <div
            style={{
              height: 6,
              borderRadius: 9999,
              background: 'rgba(255,255,255,0.12)',
              flex: 1,
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${ctaWidth * 100}%`,
                background: `linear-gradient(90deg, ${accent}, rgba(${accentRGB}, 0.4))`,
                borderRadius: 9999
              }}
            />
          </div>
          <div
            style={{
              height: 44,
              width: 140 * ctaWidth,
              borderRadius: 9999,
              background: accent,
              boxShadow: `0 8px 24px -6px rgba(${accentRGB}, 0.6)`
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  )
}

const Bar = ({ width, accent }: { width: number; accent: string }) => (
  <div
    style={{
      height: 12,
      width: '100%',
      borderRadius: 9999,
      background: 'rgba(255,255,255,0.08)',
      overflow: 'hidden'
    }}
  >
    <div
      style={{
        height: '100%',
        width: `${Math.max(0, Math.min(1, width)) * 100}%`,
        background: `linear-gradient(90deg, rgba(${hexToRgb(accent)}, 0.9), rgba(${hexToRgb(accent)}, 0.4))`,
        borderRadius: 9999
      }}
    />
  </div>
)

const hexToRgb = (hex: string): string => {
  const m = hex.replace('#', '').match(/.{1,2}/g)
  if (!m) return '29, 78, 216'
  return m.map((c) => parseInt(c, 16)).join(', ')
}

export default HeroComposition
