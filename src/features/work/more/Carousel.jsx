import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { ProjectSlide } from './ProjectSlide'
import '@/styles/carousel.css'

const SWIPE = 40

function Arrow({ icon: Icon, label, className, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'group absolute bottom-0 z-20 grid h-14 w-16 place-items-center text-[#212121] md:top-[calc(50%-4.75rem)] md:bottom-auto md:h-18 md:w-20',
        className,
      )}
      {...props}
    >
      <span className="btn-fill" aria-hidden="true" />
      <Icon size={28} aria-hidden="true" className="relative" />
    </button>
  )
}

/**
 * Slides that move on by themselves. The bar of the current slide is the clock: when its
 * animation ends, the next slide comes. So pausing the bar pauses everything, and with
 * reduced motion there is no animation and nothing moves on its own.
 */
export function Carousel({ projects, running }) {
  const root = useRef(null)
  const swipeFrom = useRef(null)
  const swiped = useRef(false)
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const count = projects.length

  const move = (by) => setCurrent((index) => (index + by + count) % count)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  const onPointerUp = (event) => {
    const distance = event.clientX - (swipeFrom.current ?? event.clientX)
    swipeFrom.current = null
    swiped.current = Math.abs(distance) > SWIPE
    if (swiped.current) move(distance < 0 ? 1 : -1)
  }

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="More projects"
      data-running={running && visible && !paused}
      className="carousel relative pb-20 md:pb-19"
    >
      <ul
        aria-live={paused ? 'polite' : 'off'}
        className="relative mx-auto aspect-4/3 w-[84vw] touch-pan-y select-none md:aspect-video lg:w-[56vw]"
        onPointerDown={(event) => {
          swipeFrom.current = event.clientX
        }}
        onPointerUp={onPointerUp}
        // The end of a swipe is not a click on the slide's link.
        onClickCapture={(event) => {
          if (swiped.current) event.preventDefault()
          swiped.current = false
        }}
        onPointerCancel={() => {
          swipeFrom.current = null
        }}
      >
        {projects.map((project, index) => {
          // Distance from the middle, the short way around: -2 to 3 for six slides.
          let offset = (index - current + count) % count
          if (offset > count / 2) offset -= count
          return (
            <li
              key={project.id}
              inert={offset !== 0}
              className={cn('carousel-slide absolute inset-0', Math.abs(offset) > 1 && 'opacity-0')}
              style={{ '--offset': offset, '--away': Math.min(Math.abs(offset), 1) }}
            >
              <span className="sr-only">
                Slide {index + 1} of {count}
              </span>
              <ProjectSlide project={project} />
            </li>
          )
        })}
      </ul>

      <Arrow icon={ArrowLeftIcon} label="Previous project" onClick={() => move(-1)} className="left-(--gutter)" />
      <Arrow icon={ArrowRightIcon} label="Next project" onClick={() => move(1)} className="right-(--gutter)" />

      <div className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-center gap-3 md:gap-5">
        <div aria-hidden="true" className="flex gap-1.5 md:gap-2">
          {projects.map((project, index) => (
            <span
              key={project.id}
              className={cn(
                'h-2 -skew-x-12 overflow-hidden rounded-xs transition-colors duration-200',
                index === current ? 'w-7 bg-muted md:w-16' : 'w-3 bg-line md:w-8',
              )}
            >
              {index === current && (
                <span className="carousel-clock block size-full bg-accent" onAnimationEnd={() => move(1)} />
              )}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play the slides' : 'Pause the slides'}
          className="carousel-pause grid size-11 place-items-center transition-colors duration-200 hover:text-accent-text"
        >
          {paused ? <PlayIcon size={20} aria-hidden="true" /> : <PauseIcon size={20} aria-hidden="true" />}
        </button>
      </div>
    </section>
  )
}
