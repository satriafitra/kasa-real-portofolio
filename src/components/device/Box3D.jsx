import { cn } from '@/lib/cn'

const LIGHT = -35 // the light comes from the upper left; 0 is straight up

/** How bright a wall is that faces `angle`, for one lamp and a little light all around. */
const shade = (angle) => {
  const facing = Math.cos(((angle - LIGHT) * Math.PI) / 180)
  return { '--lit': (0.3 + 0.5 * Math.max(facing, 0) ** 1.5 + 0.08 * Math.max(-facing, 0)).toFixed(3) }
}

function corners(segments) {
  const step = 90 / segments
  const half = ((step / 2) * Math.PI) / 180
  return ['top right', 'bottom right', 'bottom left', 'top left'].flatMap((corner, quarter) =>
    Array.from({ length: segments }, (_, index) => {
      const angle = quarter * 90 + step * (index + 0.5)
      const [vertical, horizontal] = corner.split(' ')
      return {
        angle,
        style: {
          [vertical]: 'var(--r)',
          [horizontal]: 'var(--r)',
          '--turn': `${angle}deg`,
          // The chord of this piece of the corner, and its distance from the center.
          '--chord': (2 * Math.sin(half)).toFixed(4),
          '--reach': Math.cos(half).toFixed(4),
          '--x': horizontal === 'left' ? '-50%' : '50%',
          '--y': vertical === 'top' ? '-50%' : '50%',
        },
      }
    }),
  )
}

/**
 * A solid box with rounded corners, made of flat walls. Its front has the size of the
 * element; --r is the corner radius and --d the depth, which goes away from the viewer.
 */
export function Box3D({ className, segments = 5, children }) {
  return (
    <div className={cn('box3d', className)} aria-hidden="true">
      <div className="box3d-back" />
      <div className="box3d-wall box3d-top" style={shade(0)} />
      <div className="box3d-wall box3d-right" style={shade(90)} />
      <div className="box3d-wall box3d-bottom" style={shade(180)} />
      <div className="box3d-wall box3d-left" style={shade(270)} />
      {corners(segments).map(({ angle, style }) => (
        <div key={angle} className="box3d-wall box3d-corner" style={{ ...style, ...shade(angle) }} />
      ))}
      <div className="box3d-front">{children}</div>
    </div>
  )
}
