import { useEffect, useRef, useState } from 'react'
export default function useCounter(end, duration = 2000, active = false) {
  const [count, setCount] = useState(0)
  const frameRef = useRef(null)
  useEffect(() => {
    if (!active) return
    const step = end / (duration / 16)
    let current = 0
    const tick = () => {
      current = Math.min(current + step, end)
      setCount(Math.floor(current))
      if (current < end) frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameRef.current)
  }, [active, end, duration])
  return count
}
