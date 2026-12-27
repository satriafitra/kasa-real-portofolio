import { MouseScrollIcon, WaveformIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { stack } from '@/data/stack'
import { cn } from '@/lib/cn'

// Lenis and the browser's own Web Audio have no logo to show.
const icons = { Lenis: MouseScrollIcon, 'Web Audio': WaveformIcon }

function Mark({ tool, active }) {
  const Icon = icons[tool.name]
  if (Icon) return <Icon aria-hidden="true" className="size-[1em] shrink-0" />
  return (
    <img
      src={tool.logo}
      alt=""
      className={cn('size-[1em] shrink-0 object-contain transition-[filter] duration-200', active && 'brightness-0')}
    />
  )
}

/** The tools behind this site. Picking a name shows what it does here. */
export function Stack() {
  const [selected, setSelected] = useState(stack[0])

  return (
    <section
      id="stack"
      data-section="about"
      aria-labelledby="stack-title"
      className="wrap grid-12 gap-y-10 border-t border-line py-20 lg:py-28"
    >
      <div className="col-span-12 lg:col-span-8">
        <RevealHeading id="stack-title" className="type-display">
          What this site runs on, <span className="type-voice">and where to see it.</span>
        </RevealHeading>
        <ul className="mt-10 grid grid-cols-2 gap-x-2 gap-y-2 pl-1 sm:flex sm:flex-wrap sm:gap-x-3">
          {stack.map((tool) => {
            const active = tool === selected
            return (
              <li key={tool.name}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(tool)}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setSelected(tool)}
                  className={cn(
                    'relative isolate inline-flex min-h-12 items-center gap-[0.4em] px-3 py-1 text-left text-[clamp(1.125rem,2.6vw,2.375rem)] sm:px-4 leading-tight font-bold tracking-[-0.015em] [font-stretch:108%] transition-colors duration-200',
                    active ? 'text-on-accent' : 'text-text',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-0 -z-10 origin-left -skew-x-12 rounded-md bg-accent transition-transform duration-250 ease-out',
                      !active && 'scale-x-0',
                    )}
                  />
                  <Mark tool={tool} active={active} />
                  {tool.name}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* The tallest description sets the height, so the page doesn't move while browsing. */}
      <div aria-live="polite" className="col-span-12 grid self-end lg:col-span-4">
        {stack.map((tool) => (
          <div key={tool.name} className={cn('border-l-4 border-accent pl-5 [grid-area:1/1]', tool !== selected && 'invisible')}>
            <h3 className="type-heading">{tool.name}</h3>
            <p className="type-data text-muted">
              {tool.kind}
              {tool.version && `, version ${tool.version}`}
            </p>
            <p className="type-body mt-3">{tool.use}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
