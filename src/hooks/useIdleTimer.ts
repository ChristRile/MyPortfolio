import { useCallback, useEffect, useRef, useState } from 'react'

const activityEvents: (keyof WindowEventMap)[] = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']

export function useIdleTimer(timeout = 20_000) {
  const [isIdle, setIsIdle] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  const markActive = useCallback(() => {
    setIsIdle(false)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setIsIdle(true), timeout)
  }, [timeout])

  useEffect(() => {
    markActive()
    activityEvents.forEach(event => window.addEventListener(event, markActive, { passive: true }))

    return () => {
      window.clearTimeout(timerRef.current)
      activityEvents.forEach(event => window.removeEventListener(event, markActive))
    }
  }, [markActive])

  return { isIdle, markActive }
}
