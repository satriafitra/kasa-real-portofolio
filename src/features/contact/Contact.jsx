import { useRef } from 'react'
import { CopyButton } from '@/components/ui/CopyButton'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { profile } from '@/data/profile'
import { contactScene, sceneProps } from '@/lib/scene'

export function Contact() {
  const email = useRef(null)

  return (
    <section
      id="contact"
      data-section="contact"
      data-scene="contact"
      aria-labelledby="contact-title"
      {...sceneProps(contactScene)}
      className="wrap py-24 lg:py-36"
    >
      <h2 id="contact-title" className="type-heading max-w-[28ch]">
        Have a project or an open role in mind? Write to me.
      </h2>
      <a
        ref={email}
        href={`mailto:${profile.email}`}
        className="mt-6 block w-fit max-w-full py-2 text-[calc((100vw-2*var(--gutter))/8.8)] leading-none font-bold tracking-[-0.03em] [font-stretch:75%] [overflow-wrap:anywhere] underline decoration-transparent decoration-[0.06em] underline-offset-[0.14em] transition-colors duration-200 hover:decoration-current"
      >
        {profile.email}
      </a>
      <div className="mt-10">
        <CopyButton text={profile.email} label="Copy email" targetRef={email} />
      </div>
      <div className="mt-20 flex flex-wrap items-center justify-between gap-x-12 gap-y-4 border-t border-line pt-6 lg:mt-32">
        <p>I’m in {profile.location} (UTC+7).</p>
        <SocialLinks />
      </div>
    </section>
  )
}
