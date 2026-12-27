import { useRef } from 'react'
import { Letter } from '@/components/brand/Letter'
import { Device } from '@/components/device/Device'
import { Picture } from '@/components/ui/Picture'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap'
import { sceneProps } from '@/lib/scene'
import '@/styles/monitor-zoom.css'

const START_SCALE = 0.5
const RADIUS = { monitor: 0.012, phone: 0.036 } // of the longer side; also in monitor-zoom.css

/**
 * Where the monitor stands before the zoom: on the bottom of the visible page, at
 * half size, or smaller when the caption leaves less room (small and landscape phones).
 */
function restingPosition(root) {
  const find = (name) => root.querySelector(name)
  const height = find('.mz-rig').offsetHeight
  const stand = find('.device-stand')
  const visible = document.documentElement.clientHeight * 0.95
  const bezel = -find('.device-case').offsetTop
  const below = bezel + (stand?.offsetHeight ?? 0)

  const room = visible * 0.96 - find('.mz-caption').offsetHeight
  const scale = Math.min(START_SCALE, room / (bezel + height + below))
  // The rig scales around its center; this puts the foot of the stand on the page edge.
  const y = visible - below * scale - (height * (1 + scale)) / 2
  return { scale, y }
}

/**
 * A 3D monitor, or a phone on portrait screens, showing the project. It turns to face the
 * reader while scrolling, and then the camera moves in until its screen is the page.
 * `side` is the direction it turns in from: 1 or -1.
 */
export function MonitorZoom({ project, priority, side = 1, children }) {
  const root = useRef(null)
  const { desktop, mobile } = project.images
  const kind = useMediaQuery('(orientation: portrait)') ? 'phone' : 'monitor'

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const resting = () => restingPosition(root.current)
        const radius = () => Math.max(innerWidth, innerHeight) * RADIUS[kind]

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

        // It is already turning when it comes into view, and faces forward before it fills the page.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top 90%',
              end: () => `top+=${innerHeight * 1.35} top`,
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            '.device-turn',
            { rotationY: -72 * side, rotationX: 14, rotationZ: 4 * side },
            { rotationY: -27 * side, rotationX: 5, rotationZ: 0, duration: 0.45, ease: 'power1.out' },
          )
          .to('.device-turn', { rotationY: 0, rotationX: 0, duration: 0.55, ease: 'power1.inOut' })
          .fromTo('.device-glare', { xPercent: -45 * side }, { xPercent: 45 * side, duration: 0.8, ease: 'none' }, 0)
          .to('.device-glare', { opacity: 0, duration: 0.2 }, 0.8)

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
    { scope: root, dependencies: [kind], revertOnUpdate: true },
  )

  return (
    <div ref={root} className="mz" data-zoom={project.slug} data-kind={kind}>
      <div className="mz-stage">
        <Letter name={project.shape} className="mz-letter" />
        <div className="mz-caption wrap">{children}</div>
        <div className="mz-rig device-rig">
          <Device kind={kind} />
          <div className="mz-screen device-turn" {...sceneProps(project)}>
            {/* The image covers the viewport, so its height can decide the size it needs. */}
            <Picture
              fill
              image={desktop}
              portrait={mobile}
              priority={priority}
              sizes={`${mobile.src ? '(orientation: portrait) max(100vw, 47vh), ' : ''}max(100vw, 189vh)`}
            />
            <div className="device-glare" aria-hidden="true" />
            <div className="mz-blend" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
