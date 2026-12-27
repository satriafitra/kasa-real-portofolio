import { useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'

const HIDDEN = { up: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }

/** Uncovers its content once with a wipe. `from` is the side the wipe starts at. */
export function RevealImage({ from = 'up', className, children }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current.firstElementChild,
        { clipPath: HIDDEN[from] },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1,
          ease: 'power3.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        },
      )
    })
  })

  return (
    <div ref={ref} className={className}>
      <div>{children}</div>
    </div>
  )
}
