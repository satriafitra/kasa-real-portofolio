import Lenis from 'lenis'
import { useEffect } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { router } from '../routes'
import 'lenis/dist/lenis.css'

const HEADER_HEIGHT = 64
const glide = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2)

/** Where a click on a link leads within this page: an element, 0 for the top, or null. */
function targetInPage(event) {
  const link = event.target.closest('a[href]')
  if (!link || link.target || link.download || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null
  const { origin, pathname, hash } = new URL(link.href)
  if (origin !== location.origin || pathname !== location.pathname) return null
  if (!hash || hash === '#top') return 0
  // The skip link goes to #main without a trip.
  return hash === '#main' ? null : document.getElementById(hash.slice(1))
}

export function SmoothScroll({ children }) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({
      lerp: 0.1,
      // The open menu scrolls by itself; the page behind it stays put.
      prevent: (node) => Boolean(node.closest?.('dialog')),
    })
    const raf = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Leftover momentum must not drag the visitor away from where a link takes them.
    const halt = () => lenis.reset()
    // A link to another part of this page scrolls there, up or down.
    const onClick = (event) => {
      if (!event.target.closest('a[href]')) return
      halt()
      const target = targetInPage(event)
      if (target === null) return
      event.preventDefault()
      const { hash } = new URL(event.target.closest('a[href]').href)
      const place = () => (target ? target.getBoundingClientRect().top + scrollY - HEADER_HEIGHT : 0)
      // A frame later the menu is closed and the page can move again.
      requestAnimationFrame(() => {
        const distance = Math.abs(place() - scrollY)
        lenis.scrollTo(place(), {
          duration: Math.min(0.8 + distance / 7000, 2.2),
          easing: glide,
          // Images that loaded on the way may have moved the target.
          onComplete: () => Math.abs(place() - scrollY) > 2 && lenis.scrollTo(place(), { duration: 0.3 }),
        })
        if (hash !== '#top') router.navigate(location.pathname + hash, { preventScrollReset: true })
      })
    }
    addEventListener('click', onClick, true)
    addEventListener('popstate', halt, true)

    return () => {
      removeEventListener('click', onClick, true)
      removeEventListener('popstate', halt, true)
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [reducedMotion])

  // Archivo changes the height of the text above the scenes.
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return children
}
