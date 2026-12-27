import { useEffect, useRef, useState } from 'react'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'

// The left side of the A, in percent of the letter: from its bottom left corner (0, 0)
// to its top left corner. Being percentages, the route fits the letter at any size.
const CORNER = 37.4
const SLOPE = -63.8
const onEdge = (progress) => ({ xPercent: CORNER * progress, yPercent: -100 * progress })
const BED = { xPercent: 50, yPercent: -100 }

const motionPaused = () => document.documentElement.dataset.motion === 'paused'

/**
 * Moves the cat: up the side of the letter, over the corner, and to sleep on top.
 * `route` is an element the size of the letter, which carries the cat along; `cat` tilts
 * and squashes. Poses: 'walk', 'look', 'sleep'.
 */
export function useCatClimb({ route, cat }) {
  const [pose, setPose] = useState('sleep')
  const story = useRef(null)
  const started = useRef(false)

  const climb = (timeline) =>
    timeline
      .call(setPose, ['walk'])
      .set(route.current, onEdge(-0.12))
      .set(cat.current, { rotation: SLOPE })
      .to(route.current, { ...onEdge(0.52), duration: 4, ease: 'none' })
      .call(setPose, ['look'])
      .call(setPose, ['walk'], '+=1.2')
      .to(route.current, { ...onEdge(0.93), duration: 2.6, ease: 'none' })
      // Over the corner with a small hop.
      .to(route.current, { xPercent: CORNER + 4, yPercent: -100, duration: 0.5, ease: 'power1.inOut' })
      .to(cat.current, { rotation: 0, duration: 0.5, ease: 'power1.inOut' }, '<')
      .to(cat.current, { yPercent: -28, duration: 0.25, ease: 'power1.out', repeat: 1, yoyo: true }, '<')
      .to(route.current, { ...BED, duration: 1.3, ease: 'none' })
      .call(setPose, ['look'])
      .to(cat.current, { scaleY: 0.62, duration: 0.3, ease: 'power2.in' }, '+=0.7')
      .call(setPose, ['sleep'])
      .to(cat.current, { scaleY: 1, duration: 0.6, ease: 'back.out(2.5)' })

  const { contextSafe } = useGSAP(() => {
    const media = gsap.matchMedia()
    media.add(MOTION_OK, () => {
      gsap.set(route.current, onEdge(-0.12))
      story.current = climb(gsap.timeline({ paused: true, delay: 0.8 }))
      ScrollTrigger.create({
        trigger: route.current.parentElement,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          started.current = true
          story.current.paused(motionPaused())
        },
      })
      return () => {
        started.current = false
        setPose('sleep')
      }
    })
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(route.current, BED)
    })
  })

  /** Startled, the cat hops up, slips down the side, and climbs back. */
  const fall = () => {
    story.current = gsap
      .timeline()
      .call(setPose, ['look'])
      .to(cat.current, { yPercent: -45, scaleY: 1.12, duration: 0.2, ease: 'power2.out', repeat: 1, yoyo: true })
      .to(route.current, { ...onEdge(0.93), duration: 0.6, ease: 'power1.in' }, '+=0.35')
      .to(cat.current, { rotation: SLOPE, duration: 0.45 }, '<0.15')
      .to(route.current, { ...onEdge(-0.15), duration: 1.3, ease: 'power2.in' })
    climb(story.current.addLabel('again', '+=0.8'))
  }
  const wake = () => {
    if (pose === 'sleep' && !motionPaused()) contextSafe(fall)()
  }

  // The pause button in the hero stops the walk as well.
  useEffect(() => {
    const observer = new MutationObserver(() => {
      if (started.current) story.current.paused(motionPaused())
    })
    observer.observe(document.documentElement, { attributeFilter: ['data-motion'] })
    return () => observer.disconnect()
  }, [])

  return { pose, wake }
}
