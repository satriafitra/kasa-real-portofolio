import { useRef } from 'react'
import { gsap, MOTION_OK, SplitText, useGSAP } from '@/lib/gsap'

/** A large heading whose lines rise into place once, when it comes into view. */
export function RevealHeading({ as: Tag = 'h2', children, ...props }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'reveal-line',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.09,
            scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
          }),
      })
      return () => split.revert()
    })
  })

  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  )
}
