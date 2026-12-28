import { useEffect, useState } from 'react'

const HEADER_HEIGHT = 64

const spans = (element, y) => {
  const { top, bottom } = element.getBoundingClientRect()
  return top <= y && bottom > y
}

const findSpanning = (selector, y) => [...document.querySelectorAll(selector)].find((el) => spans(el, y))

// True once a zooming screen reaches the header. The still monitor shown with reduced
// motion is narrower than this, so it never counts.
const fillsPage = (screen) => {
  const { top, width } = screen.getBoundingClientRect()
  return top <= HEADER_HEIGHT && width > innerWidth * 0.85
}

/**
 * Follows the scroll position for the header:
 * - scene: the scene under the header, for its colors
 * - section: the `data-section` the visitor is reading, for the active link
 * - covered: a project's screen fills the page, so the header steps aside until the
 *   visitor scrolls back up or leaves the screen
 * - pastWordmark: whether the large KASA has become the logo in the header, or with
 *   reduced motion, has scrolled out of view
 */
export function useSectionTracking(pathname) {
  const [state, setState] = useState({
    scene: null,
    section: null,
    covered: false,
    pastWordmark: pathname !== '/',
  })

  useEffect(() => {
    let frame = 0
    let lastY = scrollY
    let goingDown = true
    const still = matchMedia('(prefers-reduced-motion: reduce)')

    const read = () => {
      frame = 0
      if (scrollY !== lastY) goingDown = scrollY > lastY
      lastY = scrollY

      const zoom = findSpanning('[data-zoom]', HEADER_HEIGHT / 2)
      const full = Boolean(zoom) && fillsPage(zoom.querySelector('.mz-screen'))
      const wordmark = document.querySelector('[data-hero-wordmark]')?.getBoundingClientRect()
      const next = {
        scene: full
          ? zoom.dataset.zoom
          : (findSpanning('[data-scene]', HEADER_HEIGHT / 2)?.dataset.scene ?? null),
        section: findSpanning('[data-section]', innerHeight * 0.4)?.dataset.section ?? null,
        covered: full && goingDown,
        pastWordmark: !wordmark || (still.matches ? wordmark.bottom < HEADER_HEIGHT : wordmark.top < HEADER_HEIGHT / 8),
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
