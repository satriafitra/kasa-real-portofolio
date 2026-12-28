import { useEffect, useState } from 'react'

/** Whether an element is in use: from a click on it until a press outside it, Esc, or it leaves the screen. */
export function useAwake(ref, enabled) {
  const [awake, setAwake] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const element = ref.current
    const wake = () => setAwake(true)
    element.addEventListener('click', wake)
    return () => element.removeEventListener('click', wake)
  }, [enabled, ref])

  useEffect(() => {
    if (!awake) return
    const sleep = () => setAwake(false)
    const onPointerDown = (event) => !ref.current.contains(event.target) && !event.target.closest('a') && sleep()
    const onKeyDown = (event) => event.key === 'Escape' && sleep()
    const observer = new IntersectionObserver(([entry]) => !entry.isIntersecting && sleep(), { threshold: 0.15 })

    observer.observe(ref.current)
    addEventListener('pointerdown', onPointerDown)
    addEventListener('keydown', onKeyDown)
    return () => {
      observer.disconnect()
      removeEventListener('pointerdown', onPointerDown)
      removeEventListener('keydown', onKeyDown)
    }
  }, [awake, ref])

  return awake
}
