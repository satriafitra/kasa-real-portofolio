import { letters, mark, markCorners, wordmarkInset, wordmarkOffsets } from '@/components/brand/letters'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { mixOutlines, sampleOutline } from '@/lib/outline'

// A tween that bends one letter of the wordmark into its half of the logo.
function bend(path, name, vars) {
  const from = sampleOutline(letters[name].path, markCorners[name].letter)
  const to = sampleOutline(mark[name], markCorners[name].mark)
  const state = { amount: 0 }
  const draw = () => {
    const { amount } = state
    path.setAttribute('d', amount === 0 ? letters[name].path : amount === 1 ? mark[name] : mixOutlines(from, to, amount))
  }
  draw()
  return gsap.to(state, { amount: 1, onUpdate: draw, ...vars })
}

/**
 * The large KASA becomes the logo in the header while the page scrolls: the As drop out,
 * and the K and the S close up into one mark. It keeps moving with the page, so it lands
 * exactly when the line it belongs to would pass under the header.
 *
 * At rest the wordmark is real text. The outlines take over at the first pixel of scroll.
 * Morphing redraws two small paths per frame, the one exception to transform and opacity
 * besides the opening of the wordmark.
 */
export function flyWordmark({ text, onLeave }) {
  const svg = document.querySelector('[data-brand]')
  if (!svg) return
  const [body, k, s] = ['body', 'k', 's'].map((part) => svg.querySelector(`[data-brand-${part}]`))
  const as = svg.querySelectorAll('[data-brand-a]')
  const header = svg.closest('header')

  // Pixels per drawing unit in the header, and where the first letter is right now.
  const measure = () => {
    const box = svg.getBoundingClientRect()
    const line = text.getBoundingClientRect()
    const em = parseFloat(getComputedStyle(text).fontSize) / 1000
    const unit = box.height / letters.K.size[1]
    return {
      unit,
      scale: em / unit,
      x: line.left + wordmarkInset.left * em - box.left,
      // The header may be sliding away; the logo's own place in it doesn't change.
      y: line.top + wordmarkInset.top * em - (box.top - header.getBoundingClientRect().top),
    }
  }

  const place = ({ progress }) => {
    const flying = progress > 0
    if (flying) onLeave()
    text.style.opacity = flying ? 0 : ''
    svg.style.opacity = flying ? 1 : 0
    const { unit, scale, x, y } = measure()
    const left = 1 - progress
    body.setAttribute(
      'transform',
      `translate(${(x * left) / unit} ${left && Math.max(0, y) / unit}) scale(${1 + (scale - 1) * left})`,
    )
  }

  gsap.set(as, { attr: { visibility: 'visible' } })
  const timeline = gsap
    .timeline({ defaults: { ease: 'none' } })
    .to(as, { y: 300, opacity: 0, duration: 0.4, ease: 'power1.in', stagger: { each: 0.08, from: 'end' } }, 0)
    .fromTo(s, { x: wordmarkOffsets.S, y: -12 }, { x: 0, y: 0, duration: 0.8, ease: 'power2.inOut' }, 0.05)
    .add(bend(s, 'S', { duration: 0.6, ease: 'power1.inOut' }), 0.25)
    .add(bend(k, 'K', { duration: 0.6, ease: 'power1.inOut' }), 0.25)
    // Lands a little before the logo does.
    .set({}, {}, 1)

  ScrollTrigger.create({
    animation: timeline,
    start: 0,
    end: () => {
      const { y } = measure()
      return Math.max(1, y + scrollY)
    },
    scrub: true,
    onUpdate: place,
    onRefresh: place,
  })

  return () => {
    body.removeAttribute('transform')
    k.setAttribute('d', mark.K)
    s.setAttribute('d', mark.S)
    svg.style.opacity = ''
    text.style.opacity = ''
  }
}
