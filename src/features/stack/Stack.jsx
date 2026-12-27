import { useState } from 'react'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { stack } from '@/data/stack'
import { cn } from '@/lib/cn'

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
          What I build with, <span className="type-voice">and where to see it.</span>
        </RevealHeading>
        <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-2 pl-1">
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
                    'relative isolate min-h-12 px-4 py-1 text-[clamp(1.375rem,2.9vw,2.625rem)] leading-tight font-bold tracking-[-0.015em] [font-stretch:108%] transition-colors duration-200',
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
