import { useEffect, useState } from 'react'

const DAVAO_TIME_FORMATTER = new Intl.DateTimeFormat('en-PH', {
  timeZone: 'Asia/Manila',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})

function formatDavaoTime(date: Date): string {
  return DAVAO_TIME_FORMATTER.format(date)
}

export function useDavaoClock(): string {
  const [time, setTime] = useState(() => formatDavaoTime(new Date()))

  useEffect(() => {
    const update = () => setTime(formatDavaoTime(new Date()))
    const id = window.setInterval(update, 30_000)
    return () => window.clearInterval(id)
  }, [])

  return time
}
