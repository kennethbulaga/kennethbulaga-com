import { PortraitHalo } from '@/components/PaperShaders'
import type { ResolvedTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

interface PortraitProps {
  resolvedTheme: ResolvedTheme
  className?: string
}

export function Portrait({ resolvedTheme, className }: PortraitProps) {
  return (
    <div className={cn('relative size-28 shrink-0 sm:size-32', className)}>
      <PortraitHalo resolvedTheme={resolvedTheme} />
      <div className="relative size-full overflow-hidden rounded-full border border-hairline bg-stone shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] dark:shadow-none">
        <img
          src="/profile/kenneth-bulaga.webp"
          alt="Portrait of Kenneth Bulaga"
          width={384}
          height={384}
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover"
        />
      </div>
    </div>
  )
}
