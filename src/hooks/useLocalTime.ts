import { useEffect, useState } from 'react'

function formatLayyahTime() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date())
}

export function useLocalTime() {
  const [time, setTime] = useState(formatLayyahTime)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatLayyahTime()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  return time
}
