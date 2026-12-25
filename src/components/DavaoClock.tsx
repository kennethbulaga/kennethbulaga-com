import { useMemo } from 'react'
import { useDavaoClock } from '@/hooks/useDavaoClock'

const DAVAO_UTC_OFFSET_MINUTES = 8 * 60

function getDavaoOffsetTooltip(): string {
  const diffMinutes = DAVAO_UTC_OFFSET_MINUTES + new Date().getTimezoneOffset()

  if (diffMinutes === 0) {
    return 'Davao City (UTC+8) · Same timezone'
  }

  const absMinutes = Math.abs(diffMinutes)
  const hours = Math.floor(absMinutes / 60)
  const mins = absMinutes % 60
  const duration =
    mins === 0 ? `${hours}h` : hours === 0 ? `${mins}m` : `${hours}h ${mins}m`
  const direction = diffMinutes > 0 ? 'ahead of' : 'behind'

  return `Davao City (UTC+8) · ${duration} ${direction} your local time`
}

export function DavaoClock() {
  const time = useDavaoClock()
  const tooltip = useMemo(() => getDavaoOffsetTooltip(), [])

  return <span title={tooltip}>{time}</span>
}
