import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { cn } from '@/lib/cn'

/** The live site, with a note when it can't be opened freely. */
export function LiveLink({ project }) {
  if (!project.url) return null
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3">
      <TextLink href={project.url} className="font-semibold">
        Open {project.name}
      </TextLink>
      {project.urlNote && <span className="type-data text-muted">{project.urlNote}</span>}
    </span>
  )
}

export function ProjectLinks({ project, className }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-8 gap-y-3', className)}>
      <Button to={`/work/${project.slug}`}>
        Read the case study<span className="sr-only"> for {project.name}</span>
      </Button>
      <LiveLink project={project} />
    </div>
  )
}
