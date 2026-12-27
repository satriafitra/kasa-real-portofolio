import { RevealHeading } from '@/components/motion/RevealHeading'
import { sceneProps } from '@/lib/scene'
import { MonitorZoom } from './MonitorZoom'
import { ProjectDetails } from './ProjectDetails'

/** One project on the home page: the monitor, then its details in the project's colors. */
export function ProjectScene({ project, priority, side }) {
  const titleId = `${project.slug}-title`
  const scene = sceneProps(project)

  return (
    <section aria-labelledby={titleId}>
      <MonitorZoom project={project} priority={priority} side={side}>
        <div className="grid-12 items-end gap-y-4">
          <RevealHeading id={titleId} className="type-display col-span-12 md:col-span-6">
            {project.name}
          </RevealHeading>
          <p className="type-body col-span-12 text-muted md:col-span-5 md:col-start-8">{project.summary}</p>
        </div>
      </MonitorZoom>
      <div {...scene} data-scene={project.slug} className="wrap overflow-x-clip py-24 lg:py-36">
        <ProjectDetails project={project} />
      </div>
    </section>
  )
}
