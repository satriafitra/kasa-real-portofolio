import { ArrowRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { Letter } from '@/components/brand/Letter'
import { Picture } from '@/components/ui/Picture'
import { cn } from '@/lib/cn'
import { sceneProps } from '@/lib/scene'

/**
 * One slide: the project's screenshot, or a letter in its colors until there is one.
 * With a `slug`, the whole slide is a link to the project's own page.
 */
export function ProjectSlide({ project }) {
  const { slug, name, summary, made, url, image, shape } = project
  const { style, ...tone } = sceneProps(project)

  return (
    <article
      {...tone}
      style={{ ...style, '--shape': 'color-mix(in oklab, var(--scene-ink) 13%, var(--scene-surface))' }}
      className="relative isolate flex size-full flex-col justify-end overflow-hidden rounded-lg"
    >
      {image ? (
        // On a phone the slide is taller than the picture, which leaves room for the text below it.
        <div className="absolute inset-0 -z-10 bg-[#000]">
          <Picture image={image} sizes="(min-width: 64rem) 56vw, 84vw" className="portrait:aspect-video" />
          <div className="slide-shade absolute inset-0" />
        </div>
      ) : (
        <Letter name={shape} className="-top-[12%] -right-[8%] -z-10 w-[72%]" />
      )}
      <div className="flex items-end justify-between gap-6 px-[4.5%] py-[4%] data-image:text-[#fff]" data-image={image ? '' : undefined}>
        <div>
          <h3 className="text-[clamp(1.375rem,3.2vw,3rem)] leading-tight max-sm:text-[min(1.375rem,5.6vw)] font-bold tracking-[-0.015em] [font-stretch:112%]">
            {name}
          </h3>
          <p className="type-body mt-1 max-w-[44ch] font-medium max-sm:text-[0.9375rem] max-sm:leading-snug">{summary}</p>
          <p className={cn('type-data', image && 'max-sm:hidden')}>{made}</p>
        </div>
        {slug && (
          <Link
            to={`/work/${slug}`}
            viewTransition
            draggable={false}
            className={cn(
              'group flex h-12 shrink-0 items-center gap-2 rounded-md px-3 font-semibold after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-6 focus-visible:after:outline-focus sm:px-5',
              // A dark button would disappear in the black below a screenshot.
              image && tone['data-tone'] === 'light' ? 'bg-bg text-text' : 'bg-text text-bg',
            )}
          >
            <span className="max-sm:sr-only">
              View details<span className="sr-only"> of {name}</span>
            </span>
            <ArrowRightIcon size={22} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        )}
        {url && !slug && (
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
