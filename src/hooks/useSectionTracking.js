import { useEffect, useState } from 'react'

const spans = (element, y) => {
  const { top, bottom } = element.getBoundingClientRect()
  return top <= y && bottom > y
}

/**
 * Follows the scroll position for the header:
 * - scene: the `data-scene` of the section under the header, for its colors
 * - section: the `data-section` the visitor is reading, for the active link
 * - pastWordmark: whether the large KASA has scrolled out of view
 */
export function useSectionTracking(pathname) {
  const [state, setState] = useState({ scene: null, section: null, pastWordmark: pathname !== '/' })

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const scene = [...document.querySelectorAll('[data-scene]')].find((el) => spans(el, 32))
      const section = [...document.querySelectorAll('[data-section]')].find((el) => spans(el, innerHeight * 0.4))
      const wordmark = document.querySelector('[data-hero-wordmark]')
      const next = {
        scene: scene?.dataset.scene ?? null,
        section: section?.dataset.section ?? null,
        pastWordmark: !wordmark || wordmark.getBoundingClientRect().bottom < 64,
      }
      setState((prev) => (Object.keys(next).every((key) => prev[key] === next[key]) ? prev : next))
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(read)
    }

    schedule()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [pathname])

  return state
}
