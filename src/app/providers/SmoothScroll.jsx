import Lenis from 'lenis'
import { useEffect } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import 'lenis/dist/lenis.css'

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
    const onClick = (event) => event.target.closest('a[href]') && halt()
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
