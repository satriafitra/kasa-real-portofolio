import { useRef } from 'react'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { CopyButton } from '@/components/ui/CopyButton'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { profile } from '@/data/profile'
import { useLocalTime } from '@/hooks/useLocalTime'
import { contactScene, sceneProps } from '@/lib/scene'

export function Contact() {
  const email = useRef(null)
  const time = useLocalTime(profile.timeZone.id)

  return (
    <section
      id="contact"
      data-section="contact"
      data-scene="contact"
      aria-labelledby="contact-title"
      {...sceneProps(contactScene)}
      className="wrap relative isolate overflow-clip py-20 lg:py-28"
    >
      <div aria-hidden="true" className="flow -z-10" />

      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <RevealHeading id="contact-title" className="type-display">
            Have a project or an open role? <span className="type-voice">Write to me.</span>
          </RevealHeading>
          <p className="type-body mt-5 max-w-[44ch]">
            Tell me what you’re making and what you need: a design, a build, or both.
          </p>
        </div>

        <dl className="col-span-12 space-y-7 lg:col-span-4 lg:col-start-9">
          <div>
            <dt className="type-data">Email</dt>
            <dd>
              <a
                ref={email}
                href={`mailto:${profile.email}`}
                className="group inline-flex min-h-11 items-center text-[clamp(1.25rem,2vw,1.625rem)] font-semibold [overflow-wrap:anywhere]"
              >
                <span className="link-line">{profile.email}</span>
              </a>
              <div className="mt-3 pl-1">
                <CopyButton text={profile.email} label="Copy email" targetRef={email} />
              </div>
            </dd>
          </div>
          <div>
            <dt className="type-data">Elsewhere</dt>
            <dd>
              <SocialLinks />
            </dd>
          </div>
          <div>
            <dt className="type-data">Based in</dt>
            <dd className="font-semibold">{profile.location}</dd>
            <dd className="type-data">It’s {time} there now ({profile.timeZone.label})</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
