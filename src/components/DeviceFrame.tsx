import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface DeviceFrameProps {
  urlLabel: string
  metaRight?: string
  compact?: boolean
  className?: string
  screenClassName?: string
  children: ReactNode
}

/**
 * Deterministic CSS/vector browser frame following device-frames principles:
 * outer bezel and chrome stay separate from the clipped screen so interactive
 * media (videos, buttons, mock screens) are never blocked.
 */
export function DeviceFrame({
  urlLabel,
  metaRight,
  compact = false,
  className,
  screenClassName,
  children,
}: DeviceFrameProps) {
  return (
    <div
      className={cn(
        'desk-card-shadow flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface',
        className
      )}
    >
      <div
        className={cn(
          'flex shrink-0 items-center justify-between gap-2 border-b border-hairline bg-stone/75 px-3',
          compact ? 'h-7' : 'h-9 px-3.5'
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-ink-faint/35" />
            <span className="size-2 rounded-full bg-ink-faint/35" />
            <span className="size-2 rounded-full bg-ink-faint/35" />
          </div>
          <span
            className={cn(
              'truncate rounded-sm border border-hairline bg-surface/85 px-2 py-0.5 font-mono text-ink-muted',
              compact ? 'text-[10px]' : 'text-[11px]'
            )}
          >
            {urlLabel}
          </span>
        </div>

        {metaRight && (
          <span
            className={cn(
              'shrink-0 font-mono text-ink-faint tabular-nums',
              compact ? 'text-[10px]' : 'text-[11px]'
            )}
          >
            {metaRight}
          </span>
        )}
      </div>

      <div className={cn('relative w-full overflow-hidden bg-stone/40', screenClassName)}>
        {children}
      </div>
    </div>
  )
}
