import { body, colors, curls, farLeg, head, leg, letterZ, standing, steps, tails } from './sprites'

/** One path per color, made of horizontal runs of pixels. */
function toPaths(rows) {
  const paths = {}
  rows.forEach((row, y) => {
    for (const { 0: run, index: x } of row.matchAll(/([a-z])\1*/g)) {
      paths[run[0]] = `${paths[run[0]] ?? ''}M${x} ${y}h${run.length}v1h-${run.length}z`
    }
  })
  return paths
}

function Sprite({ rows, x = 0, y = 0, className }) {
  const { k: ink = '', w: white = '', ...patches } = toPaths(rows)
  const inside = white + Object.values(patches).join('')
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        {/* Each layer also covers what the next one draws over, or hairlines would show
            between the pixels while the cat is tilted. */}
        {ink && <path d={ink + inside} fill={colors.k} />}
        {white && <path d={inside} fill={colors.w} />}
        {Object.entries(patches).map(([color, d]) => (
          <path key={color} d={d} fill={colors[color]} />
        ))}
      </g>
    </g>
  )
}

/** Shows its children one after another. Without animation, only the first is visible. */
const frame = (index, count) => ({ className: 'cat-frame', style: { '--frame': index }, 'data-frames': count, 'data-rest': index > 0 || undefined })

function Legs({ pose, near }) {
  const poses = pose === 'walk' ? steps : standing
  const rows = near ? leg : farLeg
  const [backX, frontX] = near ? [6, 14] : [9, 17]
  return poses.map(({ a, b }, index) => {
    const [first, second] = near ? [a, b] : [b, a]
    return (
      <g key={index} {...frame(index, poses.length)}>
        <Sprite rows={rows} x={backX + first[0]} y={17 + first[1]} />
        <Sprite rows={rows} x={frontX + second[0]} y={17 + second[1]} />
      </g>
    )
  })
}

function Upright({ pose }) {
  return (
    <>
      <Legs pose={pose} />
      <Sprite rows={body} x={4} y={9} />
      <Legs pose={pose} near />
      {tails.map((rows, index) => (
        <g key={index} {...frame(index, 2)}>
          <Sprite rows={rows} y={4} />
        </g>
      ))}
      <g className="cat-head">
        <Sprite rows={head.awake} x={17} y={2} />
        <Sprite rows={head.asleep} x={17} y={2} className="cat-blink" />
      </g>
    </>
  )
}

function Curled() {
  return (
    <>
      {curls.map((rows, index) => (
        <g key={index} {...frame(index, 2)}>
          <Sprite rows={rows} x={1} y={21 - rows.length} />
        </g>
      ))}
      <Sprite rows={head.asleep} x={15} y={10} />
      {letterZ.map(({ rows, x, y }, order) => (
        <g key={x} className="cat-z" style={{ '--order': order }}>
          <Sprite rows={rows} x={x} y={y} />
        </g>
      ))}
    </>
  )
}

/** A white and orange pixel cat facing right, 30 by 21 pixels, with its feet on the last row. */
export function CatDrawing({ pose }) {
  return (
    <svg viewBox="0 0 30 21" aria-hidden="true" className="block w-full overflow-visible">
      {pose === 'sleep' ? <Curled /> : <Upright pose={pose} />}
    </svg>
  )
}
