import { useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { STEPS, tracks } from './pattern'

const MOVES = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }

/** Four letters to hit, each with eight steps to switch on. Arrow keys move between steps. */
export function StepGrid({ beat, step, letters, onHit, onType, onToggle }) {
  // Only one step is in the tab order, so the keyboard doesn't have to pass all 32.
  const [cursor, setCursor] = useState([0, 0])
  const root = useRef(null)

  const move = (event) => {
    const by = MOVES[event.key]
    if (!by) return onType(event)
    event.preventDefault()
    const track = (cursor[0] + by[0] + tracks.length) % tracks.length
    const next = (cursor[1] + by[1] + STEPS) % STEPS
    root.current.querySelector(`[data-step="${track}-${next}"]`).focus()
  }

  return (
    <div ref={root} className="space-y-2 lg:space-y-3">
      {tracks.map(({ label, letter }, track) => (
        <fieldset key={label} aria-label={label} className="flex min-w-0 items-center gap-2 lg:gap-8">
          <button
            type="button"
            aria-label={`Play ${label.toLowerCase()}`}
            onKeyDown={onType}
            onPointerDown={() => onHit(track)}
            // Keyboard and screen reader clicks have no pointer press before them.
            onClick={(event) => event.detail === 0 && onHit(track)}
            className="flex h-12 w-12 shrink-0 touch-manipulation items-center transition-colors duration-150 select-none hover:text-accent-text lg:h-18 lg:w-44 lg:gap-4"
          >
            <span
              ref={(element) => {
                letters.current[track] = element
              }}
              aria-hidden="true"
              className="type-wordmark block w-12 text-left text-[3rem] [font-stretch:75%] lg:w-24 lg:text-[5rem]"
            >
              {letter}
            </span>
            <span aria-hidden="true" className="type-data hidden text-muted lg:block">
              {label}
            </span>
          </button>
          <div className="grid flex-1 grid-cols-8 gap-1 sm:gap-1.5 lg:gap-3">
            {beat[track].map((on, index) => (
              <button
                key={index}
                type="button"
                data-step={`${track}-${index}`}
                aria-label={`${label}, step ${index + 1}`}
                aria-pressed={on}
                tabIndex={cursor[0] === track && cursor[1] === index ? 0 : -1}
                onKeyDown={move}
                onFocus={() => setCursor([track, index])}
                onClick={() => onToggle(track, index)}
                className="group h-12 touch-manipulation lg:h-18"
              >
                <span
                  className={cn(
                    'block size-full -skew-x-12 rounded-sm border transition-[background-color,scale] duration-100 group-active:scale-95 lg:rounded-md',
                    on ? 'border-text bg-accent' : 'border-muted/70 group-hover:bg-line',
                    step === index && (on ? 'scale-108 bg-accent-soft' : 'bg-line'),
                  )}
                />
              </button>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  )
}
