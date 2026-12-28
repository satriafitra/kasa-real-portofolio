import { HandTapIcon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import { Picture } from '@/components/ui/Picture'
import { cn } from '@/lib/cn'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import { Device } from './Device'
import { useAwake } from './useAwake'
import '@/styles/phone-demo.css'

/**
 * A device in the page that turns towards the reader while it scrolls into view.
 * With a `demo` (features/work/demo) its screen can be used: the first tap brings the
 * device forward, and a tap next to it, Esc, or scrolling away puts it back.
 */
export function TurningDevice({ kind, image, sizes, demo, className }) {
  const root = useRef(null)
  const rig = useRef(null)
  const awake = useAwake(rig, Boolean(demo))
  const [hint, setHint] = useState(null)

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
      <div ref={rig} className="device-rig" data-awake={awake}>
        <Device kind={kind} />
        <div className="device-screen device-turn">
          <Picture image={image} sizes={sizes} />
          {demo && (
            <div className="absolute inset-0" style={{ '--px': `calc(100cqi / ${image.width})` }}>
              <demo.Screen image={image} awake={awake} onHint={setHint} />
            </div>
          )}
          <div className="device-glare" aria-hidden="true" />
        </div>
      </div>
      {demo && (
        <p className="device-hint type-data text-muted" aria-live="polite">
          <HandTapIcon size={20} aria-hidden="true" className="shrink-0" />
          <span>{(awake && hint) || demo.hint}</span>
        </p>
      )}
    </div>
  )
}
