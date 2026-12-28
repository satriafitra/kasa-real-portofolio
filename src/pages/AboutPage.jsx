import { Letter } from '@/components/brand/Letter'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { TextLink } from '@/components/ui/TextLink'
import { career } from '@/data/career'
import { profile } from '@/data/profile'
import { aboutMeta } from '@/data/seo'
import { Chapter, Points } from '@/features/work/CaseStudy'
import { usePageMeta } from '@/hooks/usePageMeta'

function Timeline({ items }) {
  return (
    <ul className="space-y-8">
      {items.map(({ title, when, body }) => (
        <li key={title}>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="type-data mt-1">{when}</p>
          <p className="type-body mt-1 text-muted">{body}</p>
        </li>
      ))}
    </ul>
  )
}

export function AboutPage() {
  usePageMeta(aboutMeta)

  return (
    <article className="relative isolate overflow-clip pb-12 lg:pb-20">
      <Letter name="K" className="-top-10 -right-[10%] -z-10 w-[90%] lg:w-[50%]" />
      <header className="wrap grid-12 gap-y-10 pt-[calc(var(--header-height)+4rem)] pb-10 lg:pt-[calc(var(--header-height)+6rem)]">
        <RevealHeading as="h1" className="type-display col-span-12">
          {profile.fullName}
        </RevealHeading>
        <div className="col-span-12 md:col-span-6">
          <p className="type-heading font-normal [text-wrap:pretty]">{career.intro}</p>
          {profile.cv && (
            <TextLink href={profile.cv} className="mt-6 font-semibold">
              Download my CV (PDF)
            </TextLink>
          )}
        </div>
        <dl className="col-span-12 space-y-4 md:col-span-4 md:col-start-9">
          {career.facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="type-data text-muted">{label}</dt>
              <dd className="type-data text-base">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Chapter title="Work">
        <Timeline items={career.work} />
      </Chapter>
      <Chapter title="Projects">
        <ul className="space-y-6">
          {career.projects.map(({ name, role, summary, to }) => (
            <li key={to}>
              <TextLink to={to} className="text-xl font-semibold">
                {name}
              </TextLink>
              <p className="type-data">{role}</p>
              <p className="type-body mt-1 text-muted">{summary}</p>
            </li>
          ))}
        </ul>
      </Chapter>
      <Chapter title="Skills">
        <Points items={career.skills} />
      </Chapter>
      <Chapter title="Education">
        <Timeline items={career.education} />
      </Chapter>
      <Chapter title="Contact">
        <TextLink href={`mailto:${profile.email}`} className="font-semibold">
          {profile.email}
        </TextLink>
        <SocialLinks className="mt-1" />
      </Chapter>
    </article>
  )
}
