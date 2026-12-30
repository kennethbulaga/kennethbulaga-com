import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface PortraitProps {
  className?: string
}

export function Portrait({ className }: PortraitProps) {
  return (
    <motion.div
      initial={false}
      whileHover={{ rotate: 0, y: -3, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={cn(
        'desk-card-shadow relative size-24 shrink-0 rounded-2xl border border-hairline bg-surface p-1.5 sm:size-28 sm:-rotate-[1.5deg]',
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
        className="size-full rounded-[11px] object-cover"
      />
    </motion.div>
  )
}
