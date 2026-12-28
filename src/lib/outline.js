const NS = 'http://www.w3.org/2000/svg'
const STEPS = 10
const PROBES = 600

/**
 * Turns an outline into points, a fixed number between each pair of corners. Two outlines
 * sampled with matching corners can be mixed point by point, and every part of the first
 * goes where it was meant to go. `corners` are in drawing order, starting at the path's start.
 */
export function sampleOutline(d, corners) {
  const path = document.createElementNS(NS, 'path')
  path.setAttribute('d', d)
  const total = path.getTotalLength()
  const probes = Array.from({ length: PROBES }, (_, i) => path.getPointAtLength((total * i) / PROBES))

  let from = 0
  const stops = corners.map(([x, y], index) => {
    if (!index) return 0
    let best = from
    for (let i = from; i < PROBES; i++) {
      if (Math.hypot(probes[i].x - x, probes[i].y - y) < Math.hypot(probes[best].x - x, probes[best].y - y)) best = i
    }
    from = best
    return (total * best) / PROBES
  })
  return stops.flatMap((start, i) => {
    const end = stops[i + 1] ?? total
    return Array.from({ length: STEPS }, (_, step) => {
      const { x, y } = path.getPointAtLength(start + ((end - start) * step) / STEPS)
      return [x, y]
    })
  })
}

/** The outline partway from one set of points to another. */
export const mixOutlines = (a, b, amount) =>
  `M${a.map(([x, y], i) => `${(x + (b[i][0] - x) * amount).toFixed(1)} ${(y + (b[i][1] - y) * amount).toFixed(1)}`).join('L')}Z`
