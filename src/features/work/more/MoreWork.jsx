import { CaretDownIcon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { Button } from '@/components/ui/Button'
import { moreWork } from '@/data/projects'
import { cn } from '@/lib/cn'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { Carousel } from './Carousel'

// Coming back from a slide's page finds the slides still open.
let wasOpen = false

/** Between the projects and About: the tops of more slides peek out until they are opened. */
export function MoreWork() {
  const stage = useRef(null)
  const [open, setOpen] = useState(wasOpen)
  const { contextSafe } = useGSAP()

  const toggle = () => {
    const height = stage.current.offsetHeight
    wasOpen = !open
    flushSync(() => setOpen(!open))
    contextSafe(() =>
      gsap.from(stage.current, {
        height,
        duration: matchMedia(MOTION_OK).matches ? 0.8 : 0,
        ease: 'power3.inOut',
        clearProps: 'height',
        // Everything below has moved, so the scroll animations need new positions.
        onComplete: () => ScrollTrigger.refresh(),
      }),
    )()
  }

  if (!moreWork.length) return null

  return (
    <section id="more" aria-labelledby="more-title" className="overflow-clip pt-20 lg:pt-28">
      <div className="wrap grid-12 items-end gap-y-4">
        <RevealHeading id="more-title" className="type-display col-span-12 lg:col-span-7">
          Two down, <span className="type-voice">more to flip through.</span>
        </RevealHeading>
        <p className="type-body col-span-12 text-muted lg:col-span-4 lg:col-start-9">
          Web and mobile apps, app design, logos, and motion, one slide at a time.
        </p>
      </div>

      <div
        ref={stage}
        id="more-projects"
        inert={!open}
        className={cn('mt-12 overflow-y-clip border-b lg:mt-16', open ? 'border-transparent pt-4' : 'h-36 border-line pt-4 lg:h-56')}
      >
        <Carousel projects={moreWork} running={open} />
      </div>

      <div className={cn('relative z-10 flex justify-center', open ? 'mt-10' : '-mt-7')}>
        <Button onClick={toggle} aria-expanded={open} aria-controls="more-projects" className="min-h-14 px-10 text-lg">
          {open ? 'Show fewer projects' : 'Show more projects'}
          <CaretDownIcon size={20} aria-hidden="true" className={cn(open && 'rotate-180')} />
        </Button>
      </div>
    </section>
  )
}
