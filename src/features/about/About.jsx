import { Letter } from '@/components/brand/Letter'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { TextLink } from '@/components/ui/TextLink'
import { about, profile } from '@/data/profile'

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
          <div className="mt-8">
            <h3 className="font-semibold">What I use</h3>
            <p className="type-body text-muted">{about.tools.join(', ')}</p>
          </div>
          {profile.cv && (
            <TextLink href={profile.cv} className="mt-4 font-semibold">
              Download my CV (PDF)
            </TextLink>
          )}
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:mt-24">
          <h3 className="sr-only">What I do</h3>
          <dl>
            {about.services.map(({ title, body }) => (
              <div key={title} className="border-t border-line py-5 last:border-b">
                <dt className="type-heading">{title}</dt>
                <dd className="type-body mt-1 text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
