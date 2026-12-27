import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

/**
 * On load the wordmark opens from narrow to wide, once. While the hero scrolls away it
 * closes again and moves up, and the background letters drift apart, which clears the
 * way for the first monitor.
 */
export function useHeroMotion(root) {
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const wordmark = '[data-hero-wordmark] > span'

        // Opening the page partway down (Back, a section link) skips the entrance.
        if (scrollY < innerHeight / 2) {
          gsap.from(wordmark, { fontStretch: '62%', duration: 1, ease: 'power3.out' })
          gsap.from('[data-hero-line]', {
            opacity: 0,
            y: 18,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.07,
            delay: 0.15,
            clearProps: 'all',
          })
          gsap.from('picture', { yPercent: 6, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all' })
        }

        const leaving = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.fromTo(
          wordmark,
          { fontStretch: '125%' },
          { fontStretch: '62%', y: -80, ease: 'none', immediateRender: false, scrollTrigger: { ...leaving } },
        )
        for (const letter of root.current.querySelectorAll('[data-drift]')) {
          gsap.to(letter, { y: Number(letter.dataset.drift) * 2, ease: 'none', scrollTrigger: { ...leaving } })
        }
      })
    },
    { scope: root },
  )
}
