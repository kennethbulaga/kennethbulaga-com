import { useEffect, useState } from 'react'

function formatDavaoTime(date: Date): string {
  return new Intl.DateTimeFormat('en-PH', {
    timeZone: 'Asia/Manila',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date)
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
