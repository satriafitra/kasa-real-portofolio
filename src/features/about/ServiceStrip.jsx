import { useRef } from 'react'
import { about } from '@/data/profile'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

/**
 * A slanted orange band between the projects and the About section. Its words move only
 * as far as the visitor scrolls. The same list is readable in About, so this is hidden
 * from screen readers.
 */
export function ServiceStrip() {
  const root = useRef(null)
  const words = about.services.map(({ title }) => title)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-strip]',
          { xPercent: 0 },
          {
            xPercent: -33,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden="true" className="overflow-clip pt-24 pb-10 lg:pt-32 lg:pb-14">
      <div className="relative isolate -mx-6 -rotate-3 py-4 text-[#212121] lg:py-6">
        <div className="flow -z-10" />
        <p data-strip className="flex w-max gap-[0.7em] text-[clamp(1.5rem,3.2vw,2.75rem)] leading-tight whitespace-nowrap">
          {[...words, ...words, ...words].map((word, index) => (
            <span
              key={index}
              className={index % 2 ? 'type-voice' : 'font-bold tracking-[-0.015em] [font-stretch:115%]'}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
