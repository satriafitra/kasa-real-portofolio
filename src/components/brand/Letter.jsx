import { cn } from '@/lib/cn'
import { letters } from './letters'

/** Clip shapes used by <Letter flow>. Rendered once, in Layout. */
export function LetterShapes() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <defs>
        {Object.entries(letters).map(([name, { size, path }]) => (
          <clipPath key={name} id={`letter-${name}`} clipPathUnits="objectBoundingBox">
            <path d={path} transform={`scale(${1 / size[0]} ${1 / size[1]})`} />
          </clipPath>
        ))}
      </defs>
    </svg>
  )
}

/**
 * One giant letter of the wordmark as an abstract background shape. Give it a width
 * and a position. `flow` fills it with the moving orange gradient.
 */
export function Letter({ name, flow = false, className, ...props }) {
  const { size, path } = letters[name]
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      style={{ aspectRatio: `${size[0]} / ${size[1]}` }}
      {...props}
    >
      {flow ? (
        <div className="absolute inset-0" style={{ clipPath: `url(#letter-${name})` }}>
          <div className="flow" />
        </div>
      ) : (
        <svg viewBox={`0 0 ${size[0]} ${size[1]}`} className="block size-full fill-shape">
          <path d={path} />
        </svg>
      )}
    </div>
  )
}
