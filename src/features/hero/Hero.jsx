import { ArrowDownIcon } from '@phosphor-icons/react'
import { useRef } from 'react'
import { Letter } from '@/components/brand/Letter'
import { Wordmark } from '@/components/brand/Wordmark'
import { Button } from '@/components/ui/Button'
import { MotionToggle } from '@/components/ui/MotionToggle'
import { TextLink } from '@/components/ui/TextLink'
import { profile } from '@/data/profile'
import { Cat } from './cat/Cat'
import { Portrait } from './Portrait'
import { useHeroMotion } from './useHeroMotion'

function Intro() {
  return (
    <div className="relative z-10 lg:self-end">
      <h1 id="hero-title">
        <span data-hero-line className="type-voice block text-[clamp(1.375rem,2.5vw,2.25rem)] leading-tight">
          I’m {profile.name}, and I build as
        </span>
        <span data-hero-wordmark className="mt-4 -ml-[0.085em] block text-[clamp(5rem,11.2vw,12rem)]">
          <Wordmark className="block w-max" />
        </span>
        <span
          data-hero-line
          className="mt-5 block max-w-[20ch] text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.015em] [font-stretch:110%]"
        >
          {profile.role}
        </span>
      </h1>
      <p data-hero-line className="type-body mt-5 max-w-[46ch] text-muted">
        {profile.intro}
      </p>
      <div data-hero-line className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 pl-1">
        <Button to="/#work">
          See the work
          <ArrowDownIcon size={20} aria-hidden="true" />
        </Button>
        <TextLink to="/#contact" className="font-semibold">
          Get in touch
        </TextLink>
      </div>
    </div>
  )
}

function Facts() {
  return (
    <dl
      data-hero-line
      className="relative z-10 flex flex-wrap gap-x-10 gap-y-4 py-8 lg:mt-10 lg:w-fit lg:max-w-[46vw] lg:self-start lg:border-t lg:border-line lg:pt-5 lg:pb-10"
    >
      {profile.facts.map(({ label, value }) => (
        <div key={label}>
          <dt className="type-data text-muted">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Hero() {
  const root = useRef(null)
  useHeroMotion(root)

  return (
    <section
      ref={root}
      data-section="home"
      aria-labelledby="hero-title"
      className="wrap relative isolate grid overflow-clip pt-[calc(var(--header-height)+1.5rem)] lg:min-h-[max(100svh,40rem)] lg:content-center lg:pt-(--header-height)"
    >
      <Letter
        name="S"
        data-drift="-60"
        className="top-[4%] -left-[40%] -z-10 w-[110%] lg:top-[18%] lg:-left-[22%] lg:w-[62%]"
      />
      <Intro />
      {/* The letter is placed relative to the photo, so the head stays inside it at any size. */}
      <div className="relative -mr-(--gutter) mt-28 [clip-path:inset(-100vh_-100vw_0)] ml-auto w-[min(62vw,20rem)] lg:absolute lg:right-0 lg:bottom-0 lg:m-0 lg:w-[min(30vw,max(48svh,19rem))]">
        <div
          data-drift="70"
          className="absolute bottom-[-3%] left-[-63%] aspect-[903/688] w-[210%] lg:left-[-70%] lg:w-[224%]"
        >
          <Letter name="A" flow className="inset-0" />
          <Cat />
        </div>
        <Portrait className="relative block" />
      </div>
      <MotionToggle className="absolute right-6 bottom-6 max-lg:static max-lg:-mt-15 max-lg:mb-4" />
      <Facts />
    </section>
  )
}
