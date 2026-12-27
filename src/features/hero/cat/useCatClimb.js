import { useEffect, useRef, useState } from 'react'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { speak } from './voice'

// The left side of the A, in percent of the letter: from its bottom left corner (0, 0)
// to its top left corner. Being percentages, the route fits the letter at any size.
const CORNER = 37.4
const SLOPE = -63.8
const onEdge = (progress) => ({ xPercent: CORNER * progress, yPercent: -100 * progress })
const onTop = (xPercent = 50) => ({ xPercent, yPercent: -100 })

const motionPaused = () => document.documentElement.dataset.motion === 'paused'

/**
 * Moves the cat: up the side of the letter, over the corner, and to sleep on top.
 * `route` is an element the size of the letter, which carries the cat along; `cat` tilts
 * and squashes. Poses: 'walk', 'look', 'awake', 'sleep', 'angry', 'hang'.
 */
export function useCatClimb({ route, cat }) {
  const [pose, setPose] = useState('sleep')
  const story = useRef(null) // where the cat is going
  const playing = useRef(null) // the story, or the tantrum that interrupts it
  const calmPose = useRef('awake')

  const lieDown = (timeline, wait) =>
    timeline
      .to(cat.current, { scaleY: 0.62, duration: 0.3, ease: 'power2.in' }, `+=${wait}`)
      .call(setPose, ['sleep'])
      .to(cat.current, { scaleY: 1, duration: 0.6, ease: 'back.out(2.5)' })

  const climb = (timeline) =>
    lieDown(
      timeline
        .call(setPose, ['walk'])
        .set(route.current, onEdge(-0.12))
        .set(cat.current, { rotation: SLOPE })
        .to(route.current, { ...onEdge(0.52), duration: 4, ease: 'none' })
        .call(setPose, ['look'])
        .call(setPose, ['walk'], '+=1.2')
        .to(route.current, { ...onEdge(0.93), duration: 2.6, ease: 'none' })
        // Over the corner with a small hop.
        .to(route.current, { ...onTop(CORNER + 4), duration: 0.5, ease: 'power1.inOut' })
        .to(cat.current, { rotation: 0, duration: 0.5, ease: 'power1.inOut' }, '<')
        .to(cat.current, { yPercent: -28, duration: 0.25, ease: 'power1.out', repeat: 1, yoyo: true }, '<')
        .to(route.current, { ...onTop(), duration: 1.3, ease: 'none' })
        .call(setPose, ['look']),
      0.7,
    )

  const { contextSafe } = useGSAP(() => {
    const media = gsap.matchMedia()
    media.add(MOTION_OK, () => {
      gsap.set(route.current, onEdge(-0.12))
      const first = climb(gsap.timeline({ paused: true, delay: 0.8 }))
      ScrollTrigger.create({
        trigger: route.current.parentElement,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          story.current = playing.current = first
          first.paused(motionPaused())
        },
      })
      return () => {
        story.current = playing.current = null
        setPose('sleep')
      }
    })
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(route.current, onTop())
    })
  })

  const wake = () => {
    speak('meow')
    const timeline = gsap
      .timeline()
      .call(setPose, ['look'])
      .to(cat.current, { yPercent: -45, scaleY: 1.12, duration: 0.2, ease: 'power2.out', repeat: 1, yoyo: true })
      .call(setPose, ['awake'], '+=1')
    story.current = playing.current = lieDown(timeline, 9)
  }

  /** Four swipes at whoever clicked; then the cat goes on with what it was doing. */
  const rage = () => {
    speak('hiss')
    if (pose === 'angry') playing.current.kill()
    else calmPose.current = pose
    story.current.pause()
    setPose('angry')
    playing.current = gsap
      .timeline({
        onComplete: () => {
          setPose(calmPose.current)
          playing.current = story.current
          story.current.play()
        },
      })
      .fromTo(cat.current, { xPercent: 0 }, { xPercent: 7, duration: 0.16, ease: 'steps(2)', repeat: 7, yoyo: true })
  }

  const ready = () => story.current && !motionPaused()

  const poke = () => {
    if (ready()) contextSafe(pose === 'sleep' ? wake : rage)()
  }

  /** Off the letter and into someone's hand. Returns whether the cat could be taken. */
  const lift = () => {
    if (!ready()) return false
    speak('mew')
    playing.current.kill()
    story.current.kill()
    setPose('hang')
    return true
  }

  /** Back on top of the letter, `at` percent from its left, or up the side again. */
  const putBack = (at) =>
    contextSafe(() => {
      gsap.set(cat.current, { xPercent: 0, yPercent: 0, rotation: 0, scaleY: 1 })
      const timeline = gsap.timeline()
      if (at === undefined) {
        gsap.set(route.current, onEdge(-0.12))
        climb(timeline.to({}, { duration: 0.8 }))
      } else {
        gsap.set(route.current, onTop(at))
        setPose('awake')
        timeline.from(cat.current, { scaleY: 0.6, duration: 0.5, ease: 'back.out(3)' })
        lieDown(timeline, 7)
      }
      story.current = playing.current = timeline
    })()

  // The pause button in the hero stops the cat as well.
  useEffect(() => {
    const observer = new MutationObserver(() => playing.current?.paused(motionPaused()))
    observer.observe(document.documentElement, { attributeFilter: ['data-motion'] })
    return () => observer.disconnect()
  }, [])

  return { pose, poke, lift, putBack }
}
