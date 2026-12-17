import { useEffect, useState } from 'react'

function now(timeZone: string) {
  return new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date())
}

/**
 * The current time somewhere else (Kathmandu runs on UTC+5:45). Refreshes every 20 seconds.
 * Starts empty, because the page is rendered ahead of time and a build-time clock would be wrong.
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    setTime(now(timeZone))
    const id = setInterval(() => setTime(now(timeZone)), 20_000)
    return () => clearInterval(id)
  }, [timeZone])

  return <time>{time ?? '…'}</time>
}
