import { Suspense, lazy } from 'react'
import type { ResolvedTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

const HoloChromeFlow = lazy(() => import('@/components/ui/holo-chrome-flow'))

interface HeroWarpWashProps {
  resolvedTheme: ResolvedTheme
  className?: string
}

const LIGHT_COLORS = {
  base: '#e8e4db',
  shine: '#ffffff',
  vein: '#cbd5e1',
  filmA: '#1d4ed8',
  filmB: '#93c5fd',
  filmC: '#f7f5f0',
} as const

const DARK_COLORS = {
  base: '#232429',
  shine: '#e2e8f0',
  vein: '#10100f',
  filmA: '#3b82f6',
  filmB: '#60a5fa',
  filmC: '#1e3a8a',
} as const

export function HeroWarpWash({ resolvedTheme, className }: HeroWarpWashProps) {
  const isDark = resolvedTheme === 'dark'

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute -top-20 -right-12 -left-12 h-80 overflow-hidden sm:-top-16 sm:h-88',
        className
      )}
      style={{
        opacity: isDark ? 0.42 : 0.34,
        maskImage:
          'radial-gradient(ellipse 48% 48% at 56% 48%, black 10%, transparent 72%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 48% 48% at 56% 48%, black 10%, transparent 72%)',
      }}
    >
      <Suspense fallback={null}>
        <HoloChromeFlow
          height="100%"
          colors={isDark ? DARK_COLORS : LIGHT_COLORS}
          speed={0.55}
          flow={0.85}
          scale={0.95}
          stretch={2.0}
          angle={32}
          iridescence={0.85}
          ridges={0.75}
          veins={isDark ? 0.32 : 0.14}
          sparkle={0.25}
          grain={0.35}
          vignette={0.2}
          maxDpr={1.25}
          interactive={false}
          ripples={false}
        />
      </Suspense>
    </div>
  )
}
