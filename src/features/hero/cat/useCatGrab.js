import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

const DRAG_FROM = 6 // px before a press counts as a drag and not as a click
const GRAVITY = 2600 // px/s²
const RATIO = 21 / 30 // height of the drawing for its width
const TOP = { from: 34, to: 66 } // the flat top of the A, in percent of its width

/**
 * Lets the pointer pick the cat up by the scruff. `held` is the hanging copy of the cat; it
 * swings behind the pointer and falls when let go: onto the letter, or off the screen.
 */
export function useCatGrab({ route, held, lift, putBack }) {
  const press = useRef(null)
  const dragged = useRef(false)
  const stop = useRef(null)
  useEffect(() => () => stop.current?.(), [])

  const carry = () => {
    const { pointer, width } = press.current
    const swing = { angle: 0, speed: 0, lastX: pointer.x }
    const tick = (time, delta) => {
      if (!held.current) return
      const seconds = Math.min(delta, 40) / 1000
      const pull = gsap.utils.clamp(-60, 60, ((pointer.x - swing.lastX) / seconds) * 0.05)
      swing.lastX = pointer.x
      swing.speed += ((pull - swing.angle) * 130 - swing.speed * 7) * seconds
      swing.angle += swing.speed * seconds
      gsap.set(held.current, { width, x: pointer.x - width / 2, y: pointer.y - 6, rotation: swing.angle })
    }
    gsap.ticker.add(tick)
    stop.current = () => gsap.ticker.remove(tick)
  }

  const drop = () => {
    stop.current()
    const { pointer, width } = press.current
    const letter = route.current.parentElement.getBoundingClientRect()
    const height = width * RATIO
    const at = ((pointer.x - letter.left) / letter.width) * 100
    const lands = at > TOP.from && at < TOP.to && pointer.y < letter.top
    // All four feet on the letter, not only the ones under the pointer.
    const spot = gsap.utils.clamp(42, 58, at)
    const floor = lands ? letter.top - height : window.innerHeight + height
    const distance = Math.max(floor - pointer.y, 0)
    const fall = gsap.to(held.current, {
      y: floor,
      ...(lands && { x: letter.left + (letter.width * spot) / 100 - width / 2 }),
      rotation: lands ? 0 : '+=40',
      duration: Math.sqrt((2 * distance) / GRAVITY),
      ease: 'power1.in',
      onComplete: () => putBack(lands ? spot : undefined),
    })
    stop.current = () => fall.kill()
  }

  const release = () => {
    if (press.current && dragged.current) drop()
    press.current = null
  }

  return {
    /** Swallows the click that the browser sends at the end of a drag. */
    wasDragged: () => dragged.current,
    handlers: {
      onPointerDown: (event) => {
        dragged.current = false
        if (event.button !== 0) return
        const { clientX: x, clientY: y, currentTarget } = event
        press.current = { start: { x, y }, pointer: { x, y }, width: currentTarget.offsetWidth }
        currentTarget.setPointerCapture(event.pointerId)
      },
      onPointerMove: (event) => {
        if (!press.current) return
        const { start, pointer } = press.current
        pointer.x = event.clientX
        pointer.y = event.clientY
        if (dragged.current || Math.hypot(pointer.x - start.x, pointer.y - start.y) < DRAG_FROM) return
        if (lift()) {
          dragged.current = true
          carry()
        } else press.current = null
      },
      onPointerUp: release,
      onPointerCancel: release,
    },
  }
}
