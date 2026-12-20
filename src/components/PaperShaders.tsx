import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import type { ResolvedTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

const LazyWarp = lazy(() =>
  import('@paper-design/shaders-react').then((m) => ({ default: m.Warp }))
)
const LazyNeuroNoise = lazy(() =>
  import('@paper-design/shaders-react').then((m) => ({ default: m.NeuroNoise }))
)
const LazyGrainGradient = lazy(() =>
  import('@paper-design/shaders-react').then((m) => ({
    default: m.GrainGradient,
  }))
)

function useInViewport<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { threshold: 0.01 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}

interface HeroWarpWashProps {
  resolvedTheme: ResolvedTheme
  className?: string
}

export function HeroWarpWash({ resolvedTheme, className }: HeroWarpWashProps) {
  const reducedMotion = useReducedMotion()
  const { ref, inView } = useInViewport<HTMLDivElement>()
  const isDark = resolvedTheme === 'dark'

  const colors = isDark
    ? ['#10100F', '#2563EB', '#60A5FA', '#181816']
    : ['#F7F5F0', '#93C5FD', '#1D4ED8', '#EAE6DC']

  const fallback = (
    <div
      className="size-full"
      style={{
        background: isDark
          ? 'radial-gradient(circle at 38% 42%, #60A5FA 0%, #1E3A8A 42%, transparent 74%)'
          : 'radial-gradient(circle at 38% 42%, #2563EB 0%, #BFDBFE 42%, transparent 74%)',
      }}
    />
  )

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute -top-12 -right-8 -left-10 h-64 overflow-hidden sm:h-72',
        className
      )}
      style={{
        opacity: isDark ? 0.28 : 0.26,
        maskImage:
          'radial-gradient(ellipse 74% 68% at 36% 42%, black 18%, transparent 74%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 74% 68% at 36% 42%, black 18%, transparent 74%)',
      }}
    >
      {reducedMotion ? (
        fallback
      ) : (
        <Suspense fallback={fallback}>
          <LazyWarp
            style={{ width: '100%', height: '100%' }}
            colors={colors}
            proportion={0.42}
            softness={0.88}
            distortion={0.3}
            swirl={0.65}
            swirlIterations={8}
            shape="checks"
            shapeScale={0.14}
            speed={inView ? 0.18 : 0}
          />
        </Suspense>
      )}
    </div>
  )
}

interface NeuroNoiseStripProps {
  resolvedTheme: ResolvedTheme
  className?: string
  children?: React.ReactNode
}

export function NeuroNoiseStrip({
  resolvedTheme,
  className,
  children,
}: NeuroNoiseStripProps) {
  const reducedMotion = useReducedMotion()
  const { ref, inView } = useInViewport<HTMLDivElement>()
  const isDark = resolvedTheme === 'dark'

  const baseColor = isDark ? '#0B1120' : '#F4F2EC'
  const colorBack = isDark ? '#0B1120' : '#F7F5F0'
  const colorMid = isDark ? '#1D4ED8' : '#93B4F5'
  const colorFront = isDark ? '#93C5FD' : '#1D4ED8'

  const fallback = (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        background: isDark
          ? 'linear-gradient(120deg, #0F2557 0%, #1D4ED8 55%, #1E3A8A 100%)'
          : 'linear-gradient(120deg, #F7F5F0 0%, #E5EDFC 52%, #F4F2EC 100%)',
      }}
    />
  )

  return (
    <div
      ref={ref}
      className={cn(
        'relative overflow-hidden border-b border-hairline',
        className
      )}
      style={{ backgroundColor: baseColor }}
    >
      {reducedMotion ? (
        fallback
      ) : (
        <Suspense fallback={fallback}>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ opacity: isDark ? 0.92 : 0.52 }}
          >
            <LazyNeuroNoise
              style={{ width: '100%', height: '100%' }}
              colorBack={colorBack}
              colorMid={colorMid}
              colorFront={colorFront}
              brightness={isDark ? 0.18 : 0.12}
              contrast={isDark ? 0.42 : 0.38}
              speed={inView ? 0.22 : 0}
              scale={isDark ? 1.1 : 1.35}
            />
          </div>
        </Suspense>
      )}
      <div className="relative z-10 flex h-full items-center justify-between px-4">
        {children}
      </div>
    </div>
  )
}

interface PortraitHaloProps {
  resolvedTheme: ResolvedTheme
  className?: string
}

export function PortraitHalo({ resolvedTheme, className }: PortraitHaloProps) {
  const isDark = resolvedTheme === 'dark'
  const mask = 'radial-gradient(circle, black 40%, transparent 70%)'

  const fallback = (
    <div
      className="size-full"
      style={{
        background: isDark
          ? 'radial-gradient(circle, #1E3A8A 0%, #172554 45%, transparent 72%)'
          : 'radial-gradient(circle, #93B4F5 0%, #DBEAFE 48%, transparent 72%)',
      }}
    />
  )

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute -inset-7', className)}
      style={{
        opacity: isDark ? 0.55 : 0.5,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    >
      <Suspense fallback={fallback}>
        <LazyGrainGradient
          style={{ width: '100%', height: '100%' }}
          colorBack={isDark ? '#10100F' : '#F7F5F0'}
          colors={
            isDark
              ? ['#172554', '#1E3A8A', '#3B5FB8']
              : ['#DBEAFE', '#93B4F5', '#3B63D6']
          }
          softness={0.9}
          intensity={0.5}
          noise={0.45}
          shape="sphere"
          speed={0}
        />
      </Suspense>
    </div>
  )
}
