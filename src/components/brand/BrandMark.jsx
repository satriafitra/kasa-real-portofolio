import { cn } from '@/lib/cn'
import { letters, mark, wordmarkOffsets } from './letters'

const viewBox = `0 0 ${mark.size[0]} ${mark.size[1]}`

/** The K and S logo. Set its height; the width follows. */
export function BrandMark({ className }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={cn('block w-auto fill-current', className)}>
      <path d={mark.K} />
      <path d={mark.S} />
    </svg>
  )
}

/**
 * The logo in the header, with the two As it loses on the way there. The hero drives it
 * (features/hero/brandFlight.js); on every other page it is simply the logo.
 */
export function FlyingMark({ className }) {
  return (
    <svg
      data-brand
      viewBox={viewBox}
      aria-hidden="true"
      className={cn('pointer-events-none block w-auto overflow-visible fill-current', className)}
    >
      <g data-brand-body>
        {[wordmarkOffsets.A1, wordmarkOffsets.A2].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path data-brand-a d={letters.A.path} visibility="hidden" />
          </g>
        ))}
        <path data-brand-k d={mark.K} />
        <path data-brand-s d={mark.S} />
      </g>
    </svg>
  )
}
