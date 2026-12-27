import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Letter } from '@/components/brand/Letter'
import { Picture } from '@/components/ui/Picture'
import { sceneProps } from '@/lib/scene'

/** One 16:9 slide: the project's screenshot, or a letter in its colors until there is one. */
export function ProjectSlide({ project }) {
  const { name, summary, role, year, url, image, shape, template } = project
  const facts = [role, year].filter(Boolean).join(', ')
  const { style, ...tone } = sceneProps(project)

  return (
    <article
      {...tone}
      style={{ ...style, '--shape': 'color-mix(in oklab, var(--scene-ink) 13%, var(--scene-surface))' }}
      className="relative isolate flex size-full flex-col justify-end overflow-hidden rounded-lg"
    >
      {image ? (
        <div className="absolute inset-0 -z-10">
          <Picture fill image={image} sizes="(min-width: 64rem) 56vw, 84vw" />
        </div>
      ) : (
        <Letter name={shape} className="-top-[12%] -right-[8%] -z-10 w-[72%]" />
      )}
      {template && (
        <p className="type-data absolute top-[6%] left-[4.5%] border-2 border-dashed border-current px-3 py-1">Template</p>
      )}
      <div className="flex items-end justify-between gap-6 px-[4.5%] py-[4%] data-image:bg-bg" data-image={image ? '' : undefined}>
        <div>
          <h3 className="text-[clamp(1.375rem,3.2vw,3rem)] leading-tight font-bold tracking-[-0.015em] [font-stretch:112%]">
            {name}
          </h3>
          <p className="type-data mt-1 max-w-[44ch] sm:text-base">{summary}</p>
          {facts && <p className="type-data text-muted">{facts}</p>}
        </div>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="grid size-12 shrink-0 place-items-center rounded-md bg-text text-bg transition-transform duration-200 hover:-translate-y-0.5"
          >
            <ArrowUpRightIcon size={24} aria-hidden="true" />
            <span className="sr-only">Open {name} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  )
}
