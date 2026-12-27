import { Picture } from '@/components/ui/Picture'
import { ProjectLinks } from './ProjectLinks'

/** The phone screenshot stands beside a tall list. */
function PortraitDetails({ project }) {
  const { desktop, mobile } = project.images
  return (
    <div className="grid-12 gap-y-16">
      <div className="col-span-12 md:col-span-7">
        <ul className="space-y-12 lg:space-y-16">
          {project.highlights.map(({ title, body }) => (
            <li key={title}>
              <h3 className="text-[clamp(1.5rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.01em] [font-stretch:108%]">
                {title}
              </h3>
              <p className="type-body mt-3 max-w-[48ch] text-muted">{body}</p>
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} className="mt-16" />
      </div>
      {/* Portrait screens already showed the phone version in the monitor. */}
      <div className="order-first col-span-12 md:order-none md:col-span-4 md:col-start-9">
        <Picture image={mobile} portrait={desktop} sizes="(orientation: portrait) 100vw, 33vw" />
      </div>
    </div>
  )
}

/** A wide screenshot runs off the right edge, with the list set as rows below. */
function WideDetails({ project }) {
  const image = project.images.details[0] ?? project.images.desktop
  return (
    <>
      <div className="-mr-(--gutter) md:ml-[16.6667%]">
        <Picture image={image} sizes="(min-width: 48rem) 83vw, 100vw" />
      </div>
      <dl className="mt-16 border-t border-line lg:mt-24">
        {project.highlights.map(({ title, body }) => (
          <div key={title} className="grid-12 gap-y-2 border-b border-line py-6 lg:py-8">
            <dt className="type-heading col-span-12 md:col-span-5">{title}</dt>
            <dd className="type-body col-span-12 text-muted md:col-span-6 md:col-start-7">{body}</dd>
          </div>
        ))}
      </dl>
      <ProjectLinks project={project} className="mt-12" />
    </>
  )
}

export function ProjectDetails({ project }) {
  return project.layout === 'wide' ? <WideDetails project={project} /> : <PortraitDetails project={project} />
}
