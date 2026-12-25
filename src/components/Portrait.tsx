import { cn } from '@/lib/utils'

interface PortraitProps {
  className?: string
}

export function Portrait({ className }: PortraitProps) {
  return (
    <div
      className={cn(
        'relative size-28 shrink-0 rounded-2xl border border-hairline bg-surface p-1 sm:size-32',
        className
      )}
    >
      <img
        src="/profile/kenneth-bulaga.webp"
        alt="Portrait of Kenneth Bulaga"
        width={384}
        height={384}
        fetchPriority="high"
        decoding="async"
        className="size-full rounded-[12px] object-cover"
      />
    </div>
  )
}
