import { TurningDevice } from '@/components/device/TurningDevice'
import { RevealImage } from '@/components/motion/RevealImage'
import { Picture } from '@/components/ui/Picture'
import { phoneDemos } from './demo'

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

/** A wide screenshot with its caption, uncovered from one side. */
export function Screenshot({ image, from = 'left', className }) {
  return (
    <figure className={className}>
      <RevealImage from={from}>
        <Picture image={image} sizes="(min-width: 48rem) 75vw, 100vw" />
      </RevealImage>
      <figcaption className="type-data mt-3 text-muted">{image.caption}</figcaption>
    </figure>
  )
}

// Wide screenshots alternate sides; a phone always gets a narrow column.
const wideSpans = ['col-span-12 md:col-span-8', 'col-span-12 md:col-span-9 md:col-start-4']
const phoneSpans = { alone: 'col-span-8 md:col-span-4 md:col-start-6', beside: 'col-span-8 md:col-span-3 md:col-start-10' }
const wipes = ['left', 'up', 'right']

export function Gallery({ project }) {
  const { mobile, details } = project.images
  const [first, ...rest] = details.filter((image) => image.src)
  const images = [first, mobile.src && mobile, ...rest].filter(Boolean)
  if (!images.length) return null

  return (
    <section aria-label="Screenshots" className="wrap grid-12 items-end gap-y-10 py-12 lg:gap-y-16 lg:py-20">
      {images.map((image, index) => {
        const phone = image === mobile
        const span = phone ? phoneSpans[first ? 'beside' : 'alone'] : wideSpans[image === first ? 0 : 1]
        if (!phone) return <Screenshot key={image.file} image={image} from={wipes[index % wipes.length]} className={span} />
        return (
          <figure key={image.file} className={span}>
            <TurningDevice
              kind="phone"
              image={image}
              demo={phoneDemos[project.slug]}
              sizes="(min-width: 48rem) 33vw, 66vw"
            />
            <figcaption className="type-data mt-3 text-muted">{image.caption}</figcaption>
          </figure>
        )
      })}
    </section>
  )
}
