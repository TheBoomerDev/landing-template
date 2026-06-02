'use client'
import { useEffect, useState } from 'react'
import { Player } from '@remotion/player'
import HeroComposition from './HeroComposition'

export type RemotionHeroProps = {
  accent?: string
  title?: string
  subtitle?: string
  className?: string
}

const prefersReducedMotion = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const RemotionHero = ({
  accent = '#1d4ed8',
  title = 'Ship landing pages at scale',
  subtitle = 'Theme switch, i18n, semantic HTML, schema.org and a real Remotion hero — in production.',
  className = ''
}: RemotionHeroProps) => {
  const [reduced, setReduced] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    setHydrated(true)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const shouldAutoplay = hydrated && !reduced

  return (
    <figure
      className={`relative h-[520px] w-full overflow-hidden rounded-3xl border border-[color:var(--border)] bg-[color:var(--muted)]/30 ${className}`}
    >
      {hydrated ? (
        <Player
          component={HeroComposition}
          inputProps={{ accent, title, subtitle }}
          durationInFrames={180}
          compositionWidth={1280}
          compositionHeight={720}
          fps={30}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
          autoPlay={shouldAutoplay}
          loop={shouldAutoplay}
          controls={!shouldAutoplay}
          renderLoading={() => <div aria-hidden="true" style={{ width: '100%', height: '100%' }} />}
        />
      ) : (
        <div aria-hidden="true" style={{ width: '100%', height: '100%' }} />
      )}
      <figcaption className="sr-only">
        {reduced
          ? 'Static product demo (motion reduced per user preference). Use controls to play.'
          : 'Animated product demo rendered live with Remotion in the browser.'}
      </figcaption>
    </figure>
  )
}

export default RemotionHero
