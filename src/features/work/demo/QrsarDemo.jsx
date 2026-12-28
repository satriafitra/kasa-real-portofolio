import { ArrowsInIcon, MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import { qrsarDemo } from '@/data/phoneDemos'
import { Crop } from './Crop'
import { box, px } from './place'

const { map, window: frame, scale, start, cards, call, pins, hintOpen, hintCall } = qrsarDemo
const [, , WIDTH, HEIGHT] = frame
const ZOOMS = [1, 1.7, 2.8]
const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

// Keeps the edge of the map outside the window. x and y are the point in the middle.
function bound({ x, y, zoom }) {
  const [halfX, halfY] = [WIDTH, HEIGHT].map((side) => side / 2 / scale / zoom)
  return { x: clamp(x, halfX, map.width - halfX), y: clamp(y, halfY, map.height - halfY), zoom }
}

const home = { x: start[0], y: start[1], zoom: 1 }

function Pins({ zoom, onPick }) {
  return pins.map(({ near, at, color, drop }) => (
    <button
      key={near}
      type="button"
      aria-label={`Zoom to the marker near ${near}`}
      onClick={() => onPick(at)}
      className="map-pin"
      data-drop={drop}
      style={{ left: `${(at[0] / map.width) * 100}%`, top: `${(at[1] / map.height) * 100}%`, '--pin': color, '--zoom': zoom }}
    />
  ))
}

function MapWindow() {
  const [view, setView] = useState(home)
  const [loaded, setLoaded] = useState(false)
  const [dragging, setDragging] = useState(false)
  const drag = useRef(null)

  const zoomBy = (change) => {
    const next = ZOOMS[clamp(ZOOMS.indexOf(view.zoom) + change, 0, ZOOMS.length - 1)]
    setView(bound({ ...view, zoom: next }))
  }
  const zoomTo = ([x, y]) => setView(bound({ x, y, zoom: ZOOMS[Math.min(ZOOMS.indexOf(view.zoom) + 1, 2)] }))
  // Map pixels per pixel on the screen, at the size the phone has now.
  const ratio = (element) => WIDTH / element.getBoundingClientRect().width / scale / view.zoom

  const onPointerDown = (event) => {
    if (event.button || event.target.closest('button')) return
    drag.current = { x: event.clientX, y: event.clientY, view, moved: false }
  }
  const onPointerMove = (event) => {
    const from = drag.current
    if (!from) return
    const [dx, dy] = [event.clientX - from.x, event.clientY - from.y]
    if (!from.moved && Math.hypot(dx, dy) < 5) return
    if (!from.moved) event.currentTarget.setPointerCapture(event.pointerId)
    from.moved = true
    setDragging(true)
    const k = ratio(event.currentTarget)
    setView(bound({ ...from.view, x: from.view.x - dx * k, y: from.view.y - dy * k }))
  }
  const onPointerCancel = () => {
    setDragging(false)
    drag.current = null
  }
  // Without a drag it was a tap: zoom in on that place.
  const onPointerUp = (event) => {
    const tapped = drag.current && !drag.current.moved
    onPointerCancel()
    if (!tapped) return
    const area = event.currentTarget.getBoundingClientRect()
    const k = ratio(event.currentTarget)
    zoomTo([
      view.x + (event.clientX - area.left - area.width / 2) * k,
      view.y + (event.clientY - area.top - area.height / 2) * k,
    ])
  }

  const width = map.width * scale
  const height = map.height * scale
  const left = (WIDTH / 2 / width - (view.x / map.width) * view.zoom) * 100
  const top = (HEIGHT / 2 / height - (view.y / map.height) * view.zoom) * 100

  return (
    <div
      className="map-window"
      data-loaded={loaded}
      style={{ ...box(frame), borderRadius: `${px(16)} ${px(16)} 0 0` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      data-dragging={dragging}
    >
      <div className="map-layer" style={{ width: px(width), height: px(height), transform: `translate(${left}%, ${top}%) scale(${view.zoom})` }}>
        <img src={map.src} alt="" draggable="false" onLoad={() => setLoaded(true)} className="size-full max-w-none" />
        <Pins zoom={view.zoom} onPick={zoomTo} />
      </div>
      <div className="absolute flex flex-col" style={{ right: px(8), bottom: px(8), gap: px(6) }}>
        {[
          ['Show the whole country', ArrowsInIcon, () => setView(home), view === home],
          ['Zoom in', PlusIcon, () => zoomBy(1), view.zoom === ZOOMS[2]],
          ['Zoom out', MinusIcon, () => zoomBy(-1), view.zoom === ZOOMS[0]],
        ].map(([label, Icon, action, off]) => (
          <button key={label} type="button" aria-label={label} aria-disabled={off} onClick={action} className="map-control">
            <Icon weight="bold" className="size-1/2" />
          </button>
        ))}
      </div>
    </div>
  )
}

/** The QRSAR phone: the map opens with a tap, like on the site, and can be dragged and zoomed. */
export function QrsarDemo({ image, awake, onHint }) {
  const [opened, setOpened] = useState(false)
  const [calls, setCalls] = useState(0)

  // Put away, the phone lets go of the map, so a finger on it scrolls the page again.
  const open = opened && awake

  const openMap = () => {
    setOpened(true)
    onHint(
      <>
        {hintOpen} Map ©{' '}
        <a href="https://www.openstreetmap.org/copyright" className="underline underline-offset-4">
          OpenStreetMap contributors
        </a>
      </>,
    )
  }

  return (
    <>
      {open ? (
        <>
          <MapWindow />
          {cards.map((card) => (
            <Crop key={card[0]} image={image} from={card} style={{ borderRadius: px(12) }} />
          ))}
        </>
      ) : (
        <button type="button" aria-label="Open the map" onClick={openMap} className="hotspot" style={{ ...box(frame), borderRadius: px(16) }} />
      )}
      {calls > 0 && <span key={calls} aria-hidden="true" className="call-rings" style={box(call)} />}
      <button
        type="button"
        aria-label="About the 115 button"
        onClick={() => {
          setCalls(calls + 1)
          onHint(hintCall)
        }}
        className="hotspot rounded-full"
        style={box(call)}
      />
    </>
  )
}
