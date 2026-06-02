import { Composition } from 'remotion'
import HeroComposition, { HeroCompositionProps } from '../src/components/hero/HeroComposition'

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HeroComposition"
        component={HeroComposition as React.ComponentType<HeroCompositionProps>}
        durationInFrames={180}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          accent: '#1d4ed8',
          title: 'Ship landing pages at scale',
          subtitle: 'Theme switch, i18n, semantic HTML, schema.org and a real Remotion hero — in production.'
        }}
      />
    </>
  )
}
