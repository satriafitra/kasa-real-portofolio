import { useEffect, useState } from 'react'

/** The current time in a time zone, such as "14:32". */
export function useLocalTime(timeZone) {
  const read = () => new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format()
  const [time, setTime] = useState(read)

  useEffect(() => {
    const timer = setInterval(() => setTime(read()), 5000)
    return () => clearInterval(timer)
  })

  return time
}
