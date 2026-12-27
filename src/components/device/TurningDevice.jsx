import { useRef } from 'react'
import { Picture } from '@/components/ui/Picture'
import { cn } from '@/lib/cn'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import { Device } from './Device'

/** A device in the page that turns towards the reader while it scrolls into view. */
export function TurningDevice({ kind, image, sizes, className }) {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: 'power2.out', duration: 1 },
            scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'center 50%', scrub: 0.8 },
          })
          .from('.device-turn', { rotationY: -64, rotationX: 16, rotationZ: 5, y: 80 }, 0)
          .fromTo('.device-glare', { xPercent: -60 }, { xPercent: 45 }, 0)
      })
    },
    { scope: root, dependencies: [kind], revertOnUpdate: true },
  )

  return (
    <div ref={root} className={cn('device-place', className)} data-kind={kind}>
      <div className="device-rig">
        <Device kind={kind} />
        <div className="device-screen device-turn">
          <Picture image={image} sizes={sizes} />
          <div className="device-glare" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
