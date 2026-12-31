import { TurningDevice } from '@/components/device/TurningDevice'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { RevealImage } from '@/components/motion/RevealImage'
import { Picture } from '@/components/ui/Picture'
import { cn } from '@/lib/cn'
import { phoneDemos } from './demo'
import { Points } from './Points'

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

function Title({ className, children }) {
  return (
    <RevealHeading className={cn('text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] font-bold tracking-[-0.02em] text-balance [font-stretch:112%]', className)}>
      {children}
    </RevealHeading>
  )
}

/** What the project is and why it exists: side by side, or one of them across the page. */
export function Intro({ project }) {
  const texts = [
    [project.aboutTitle ?? 'About the app', project.overview],
    ['The problem', project.problem],
  ].filter(([, text]) => text)
  if (!texts.length) return null
  const alone = texts.length === 1

  return (
    <section className="wrap grid gap-x-16 gap-y-12 py-12 data-alone:gap-y-5 lg:grid-cols-2 lg:py-16 data-alone:lg:grid-cols-[1fr_2fr]" data-alone={alone || undefined}>
      {texts.map(([title, text]) => (
        <div key={title} className={alone ? 'contents' : undefined}>
          <Title>{title}</Title>
          <p className={cn('text-pretty', alone ? 'text-[clamp(1.25rem,2.1vw,2rem)] leading-[1.4]' : 'mt-5 text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.55]')}>
            {text}
          </p>
        </div>
      ))}
    </section>
  )
}

/** A wide screenshot with its caption, uncovered from one side. */
function Screenshot({ image, from = 'left', sizes = '100vw', className }) {
  return (
    <figure className={className}>
      <RevealImage from={from}>
        <Picture image={image} sizes={sizes} />
      </RevealImage>
      <figcaption className="type-caption mt-4">{image.caption}</figcaption>
    </figure>
  )
}

/** The list of what it does, as tall as the phone next to it. */
export function Highlights({ project }) {
  const { mobile } = project.images
  return (
    <section className="wrap grid gap-x-12 gap-y-14 py-12 md:grid-cols-[2fr_1fr] lg:py-16">
      <div className="flex flex-col">
        <Title className="mb-8">{project.highlightsTitle ?? 'What it does'}</Title>
        <Points items={project.highlights} layout="wide" />
      </div>
      {mobile.src && (
        <figure className="self-center">
          <TurningDevice
            kind="phone"
            image={mobile}
            demo={phoneDemos[project.slug]}
            sizes="(min-width: 48rem) 24rem, 80vw"
            className="[--phone-width:23rem]"
          />
          <figcaption className={cn('type-caption mx-auto max-w-[24ch] text-center', phoneDemos[project.slug] ? 'mt-3' : 'mt-10')}>{mobile.caption}</figcaption>
        </figure>
      )}
    </section>
  )
}

/** A subject with a screenshot: up to three points stand beside it, more go below it. */
export function Chapter({ title, points, image, flip }) {
  const beside = points.length < 4
  return (
    <section className="wrap py-12 lg:py-16">
      <Title className="mb-8 lg:mb-10">{title}</Title>
      <div className={cn('grid gap-x-12 gap-y-10', beside && (flip ? 'xl:grid-cols-[5fr_7fr]' : 'xl:grid-cols-[7fr_5fr]'))}>
        {image?.src && (
          <Screenshot image={image} from={flip ? 'right' : 'left'} sizes={beside ? '(min-width: 80rem) 56vw, 100vw' : '100vw'} className={cn(flip && 'xl:order-last')} />
        )}
        <Points items={points} layout={beside ? 'rows' : 'columns'} />
      </div>
    </section>
  )
}

/** The other screenshots in pairs. An odd one goes first, over the whole width. */
export function Gallery({ images }) {
  if (!images.length) return null
  const odd = images.length % 2 === 1
  return (
    <section aria-label="Screenshots" className="wrap grid gap-x-8 gap-y-12 py-12 md:grid-cols-2 lg:py-16">
      {images.map((image, index) => {
        const full = odd && index === 0
        return (
          <Screenshot
            key={image.file}
            image={image}
            from={['left', 'up', 'right'][index % 3]}
            sizes={full ? '100vw' : '(min-width: 48rem) 50vw, 100vw'}
            className={cn(full && 'md:col-span-2')}
          />
        )
      })}
    </section>
  )
}
