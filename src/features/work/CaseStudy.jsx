import { RevealImage } from '@/components/motion/RevealImage'
import { Picture } from '@/components/ui/Picture'

export function Facts({ project }) {
  const facts = [
    ['Role', project.role],
    ['Year', project.year],
    ['Stack', project.stack.join(', ')],
    ['What it includes', project.features?.join(', ')],
  ].filter(([, value]) => value)
  if (!facts.length) return null

  return (
    <dl className="space-y-4">
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt className="type-data text-muted">{label}</dt>
          <dd className="type-data text-base">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Heading on the left, content on the right. */
export function Chapter({ title, children }) {
  return (
    <section className="wrap grid-12 gap-y-6 py-12 lg:py-20">
      <h2 className="type-heading col-span-12 md:col-span-4">{title}</h2>
      <div className="col-span-12 md:col-span-7 md:col-start-6">{children}</div>
    </section>
  )
}

export function Points({ items }) {
  return (
    <ul className="space-y-8">
      {items.map(({ title, body }) => (
        <li key={title}>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="type-body mt-1 text-muted">{body}</p>
        </li>
      ))}
    </ul>
  )
}

const spans = ['col-span-12 md:col-span-8', 'col-span-8 md:col-span-3 md:col-start-10', 'col-span-12 md:col-span-9 md:col-start-4']
const sizes = ['(min-width: 48rem) 66vw, 100vw', '(min-width: 48rem) 25vw, 66vw', '(min-width: 48rem) 75vw, 100vw']

const wipes = ['left', 'up', 'right']

export function Gallery({ project }) {
  const [first, ...rest] = project.images.details
  const images = [first, project.images.mobile, ...rest].filter(Boolean)

  return (
    <section aria-label="Screenshots" className="wrap grid-12 items-end gap-y-10 py-12 lg:gap-y-16 lg:py-20">
      {images.map((image, index) => (
        <figure key={image.file} className={spans[index % spans.length]}>
          <RevealImage from={wipes[index % wipes.length]}>
            <Picture image={image} sizes={sizes[index % sizes.length]} />
          </RevealImage>
          <figcaption className="type-data mt-3 text-muted">{image.caption ?? 'On a phone'}</figcaption>
        </figure>
      ))}
    </section>
  )
}
