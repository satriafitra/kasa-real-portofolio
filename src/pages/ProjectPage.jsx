import { ArrowRightIcon } from '@phosphor-icons/react'
import { Fragment } from 'react'
import { Link, useParams } from 'react-router'
import { Letter } from '@/components/brand/Letter'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { Picture } from '@/components/ui/Picture'
import { TextLink } from '@/components/ui/TextLink'
import { findProject, nextProject } from '@/data/projects'
import { projectMeta } from '@/data/seo'
import { Chapter, Facts, Gallery, Points, Screenshot } from '@/features/work/CaseStudy'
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

        {project.overview && (
          <Chapter title="About the app">
            <p className="type-body">{project.overview}</p>
          </Chapter>
        )}
        {project.problem && (
          <Chapter title="The problem">
            <p className="type-body">{project.problem}</p>
          </Chapter>
        )}
        <Chapter title={project.highlightsTitle ?? 'What it does'}>
          <Points items={project.highlights} />
        </Chapter>
        {project.decisions.length > 0 && (
          <Chapter title="Design decisions">
            <Points items={project.decisions} />
          </Chapter>
        )}
        <Gallery project={project} />
        {project.chapters?.map(({ title, points, image }) => (
          <Fragment key={title}>
            <Chapter title={title}>
              <Points items={points} />
            </Chapter>
            {image?.src && <Screenshot image={image} className="wrap pb-12 lg:pb-20" />}
          </Fragment>
        ))}
        {project.note && (
          <div className="wrap">
            <p className="type-data max-w-[70ch] text-muted">{project.note}</p>
            {project.credit && (
              <TextLink href={project.credit.url} className="type-data mt-2">
                {project.credit.label}
              </TextLink>
            )}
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
