import { FitWordmark } from '@/components/brand/Wordmark'
import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { profile } from '@/data/profile'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="wrap flex min-h-[72svh] flex-col justify-between gap-10 pt-[calc(var(--header-height)+1.5rem)] pb-10 md:min-h-svh md:pb-14"
    >
      <FitWordmark data-hero-wordmark />
      <div className="grid-12 items-end gap-y-6">
        <h1 id="hero-title" className="type-display col-span-12 md:col-span-6">
          {profile.name}
        </h1>
        <div className="col-span-12 md:col-span-6 lg:col-span-5 lg:col-start-8">
          <p className="type-heading max-w-[34ch] font-normal [text-wrap:pretty]">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Button to="/#work">See the work</Button>
            <TextLink to="/#contact" className="font-semibold">
              Get in touch
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}
