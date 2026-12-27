import { Link, useParams } from 'react-router'
import { Picture } from '@/components/ui/Picture'
import { findProject, nextProject } from '@/data/projects'
import { Chapter, Facts, Gallery, Points } from '@/features/work/CaseStudy'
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
  usePageMeta(`${project.name} | KASA`, project.summary)

  return (
    <>
      <article {...sceneProps(project)} data-scene={project.slug} className="pb-12 lg:pb-20">
        <header className="wrap grid-12 gap-y-10 pt-[calc(var(--header-height)+4rem)] pb-14 lg:pt-[calc(var(--header-height)+7rem)] lg:pb-20">
          <h1 className="col-span-12 -ml-[0.05em] text-[clamp(3rem,13vw,13rem)] leading-[0.85] font-bold tracking-[-0.03em] [font-stretch:120%]">
            {project.name}
          </h1>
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

        {project.problem && (
          <Chapter title="The problem">
            <p className="type-body">{project.problem}</p>
          </Chapter>
        )}
        <Chapter title="What it does">
          <Points items={project.highlights} />
        </Chapter>
        {project.decisions.length > 0 && (
          <Chapter title="Design decisions">
            <Points items={project.decisions} />
          </Chapter>
        )}
        <Gallery project={project} />
        {project.note && <p className="type-data wrap max-w-[70ch] text-muted">{project.note}</p>}
      </article>

      {next.slug !== project.slug && (
        <nav aria-label="Next project" {...sceneProps(next)} data-scene={next.slug}>
          <Link
            to={`/work/${next.slug}`}
            className="wrap block py-20 transition-colors duration-200 hover:text-accent-text lg:py-32"
          >
            <span className="type-display">Next: {next.name}</span>
          </Link>
        </nav>
      )}
    </>
  )
}
