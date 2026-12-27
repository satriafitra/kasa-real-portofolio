import { useRef } from 'react'
import { Letter } from '@/components/brand/Letter'
import { Picture } from '@/components/ui/Picture'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import { sceneProps } from '@/lib/scene'
import '@/styles/monitor-zoom.css'

const START_SCALE = 0.5

/**
 * Where the monitor stands before the zoom: on the bottom of the visible page, at
 * half size, or smaller when the caption leaves less room (small and landscape phones).
 */
function restingPosition(root) {
  const find = (name) => root.querySelector(name)
  const height = find('.mz-rig').offsetHeight
  const stand = find('.mz-stand')
  const visible = document.documentElement.clientHeight
  const bezel = stand.offsetTop - height
  const below = bezel + stand.offsetHeight

  const room = visible * 0.96 - find('.mz-caption').offsetHeight
  const scale = Math.min(START_SCALE, room / (bezel + height + below))
  // The rig scales around its center; this puts the foot of the stand on the page edge.
  const y = visible - below * scale - (height * (1 + scale)) / 2
  return { scale, y }
}

/** A monitor showing the project. Scrolling moves the camera in until its screen is the page. */
export function MonitorZoom({ project, priority, children }) {
  const root = useRef(null)
  const { desktop, mobile } = project.images

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const resting = () => restingPosition(root.current)
        const radius = () => Math.max(innerWidth, innerHeight) * 0.012

        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to('.mz-caption', { opacity: 0, y: -48, duration: 0.3 }, 0)
          .to('.mz-letter', { xPercent: -14, scale: 1.25, duration: 1 }, 0)
          .fromTo(
            '.mz-rig',
            { scale: () => resting().scale, y: () => resting().y },
            { scale: 1, y: 0, ease: 'power2.inOut', duration: 1 },
            0,
          )
          .fromTo(
            '.mz-screen',
            { clipPath: () => `inset(0px round ${radius()}px)` },
            { clipPath: 'inset(0px round 0px)', duration: 0.2 },
            0.8,
          )
          .to({}, { duration: 0.25 }) // hold on the full screen

        // As the screen scrolls away, its bottom edge melts into the page below.
        gsap.fromTo(
          '.mz-blend',
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'bottom bottom', end: 'bottom 85%', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="mz" data-zoom={project.slug}>
      <div className="mz-stage">
        <Letter name={project.shape} className="mz-letter" />
        <div className="mz-caption wrap">{children}</div>
        <div className="mz-rig">
          <div className="mz-bezel" aria-hidden="true" />
          <div className="mz-stand" aria-hidden="true" />
          <div className="mz-screen" {...sceneProps(project)}>
            {/* The image covers the viewport, so its height can decide the size it needs. */}
            <Picture
              fill
              image={desktop}
              portrait={mobile}
              priority={priority}
              sizes={`${mobile.src ? '(orientation: portrait) max(100vw, 47vh), ' : ''}max(100vw, 189vh)`}
            />
            <div className="mz-blend" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
