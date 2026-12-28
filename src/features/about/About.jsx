import { Letter } from '@/components/brand/Letter'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { TextLink } from '@/components/ui/TextLink'
import { about, profile } from '@/data/profile'
import { Skills } from './Skills'

export function About() {
  return (
    <section
      id="about"
      data-section="about"
      aria-labelledby="about-title"
      className="wrap relative isolate overflow-clip pt-12 pb-24 lg:pt-20 lg:pb-32"
    >
      <Letter name="K" className="top-[6%] -right-[12%] -z-10 w-[80%] lg:-right-[6%] lg:w-[46%]" />

      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-6">
          <RevealHeading id="about-title" className="type-display">
            {about.title} <span className="type-voice">{about.titleVoice}</span>
          </RevealHeading>
          <div className="mt-8 space-y-5">
            {about.paragraphs.map((text, index) => (
              <p key={text} className={index ? 'type-body text-muted' : 'type-body'}>
                {text}
              </p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 font-semibold">
            <TextLink to="/about">Read my full profile</TextLink>
            {profile.cv && <TextLink href={profile.cv}>Download my CV (PDF)</TextLink>}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:mt-4">
          <h3 className="sr-only">What I do</h3>
          <ul>
            {about.services.map((service) => (
              <li key={service} className="type-heading border-t border-line py-4 last:border-b">
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Skills />
    </section>
  )
}
