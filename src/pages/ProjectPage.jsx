import { ArrowRightIcon } from '@phosphor-icons/react'
import { Link, useParams } from 'react-router'
import { Letter } from '@/components/brand/Letter'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { Picture } from '@/components/ui/Picture'
import { TextLink } from '@/components/ui/TextLink'
import { findProject, nextProject } from '@/data/projects'
import { projectMeta } from '@/data/seo'
import { Chapter, Facts, Gallery, Highlights, Intro } from '@/features/work/CaseStudy'
import { LiveLink } from '@/features/work/ProjectLinks'
import { usePageMeta } from '@/hooks/usePageMeta'
import { sceneProps } from '@/lib/scene'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const project = findProject(useParams().slug)
  return project ? <Project key={project.slug} project={project} /> : <NotFoundPage />
}

function Project({ project }) {
  const next = nextProject(project.slug)
  usePageMeta(projectMeta[project.slug])

  // The design decisions stand beside the first screenshot; without them it stays in the gallery.
  const details = project.images.details.filter((image) => image.src)
  const { decisions, chapters: more = [] } = project
  const [lead, ...others] = details
  const chapters = decisions.length ? [{ title: 'Design decisions', points: decisions, image: lead }, ...more] : more
  const rest = decisions.length ? others : details

  return (
    <>
      <article {...sceneProps(project)} data-scene={project.slug} className="relative isolate overflow-clip pb-12 lg:pb-20">
        <Letter name={project.shape} className="-top-10 -right-[10%] -z-10 w-[90%] lg:w-[56%]" />
        <header className="wrap grid-12 gap-y-10 pt-[calc(var(--header-height)+4rem)] pb-14 lg:pt-[calc(var(--header-height)+7rem)] lg:pb-20">
          <RevealHeading
            as="h1"
            className="col-span-12 -ml-[0.05em] text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.9] font-bold tracking-[-0.03em] [font-stretch:120%]"
          >
            {project.name}
          </RevealHeading>
          <div className="col-span-12 md:col-span-6">
            <p className="type-heading font-normal [text-wrap:pretty]">{project.summary}</p>
            <div className="mt-6">
              <LiveLink project={project} />
            </div>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <Facts project={project} />
          </div>
        </header>

        <Picture image={project.images.desktop} priority />

        <Intro project={project} />
        <Highlights project={project} />
        {chapters.map((chapter, index) => (
          <Chapter key={chapter.title} {...chapter} flip={index % 2 === 1} />
        ))}
        <Gallery images={rest} />
        {project.note && (
          <div className="wrap pt-6">
            <div className="grid gap-x-16 gap-y-3 border-t border-line pt-6 lg:grid-cols-[1fr_2fr]">
              <h2 className="type-heading">Good to know</h2>
              <div>
                <p className="type-body max-w-none text-muted">{project.note}</p>
                {project.credit && (
                  <TextLink href={project.credit.url} className="mt-3 font-semibold">
                    {project.credit.label}
                  </TextLink>
                )}
              </div>
            </div>
          </div>
        )}
      </article>

      {next.slug !== project.slug && (
        <nav aria-label="Next project" {...sceneProps(next)} data-scene={next.slug}>
          <Link
            to={`/work/${next.slug}`}
            viewTransition
            className="wrap group flex items-center justify-between gap-6 py-16 transition-colors duration-200 hover:text-accent-text lg:py-24"
          >
            <span className="type-display">
              <span className="type-voice">Next:</span> {next.name}
            </span>
            <ArrowRightIcon
              size={48}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-250 group-hover:translate-x-3"
            />
          </Link>
        </nav>
      )}
    </>
  )
}
