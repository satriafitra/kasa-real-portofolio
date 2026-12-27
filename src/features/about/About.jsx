import { TextLink } from '@/components/ui/TextLink'
import { about, profile } from '@/data/profile'

export function About() {
  return (
    <section id="about" data-section="about" aria-labelledby="about-title" className="wrap py-28 lg:py-44">
      <h2 id="about-title" className="type-display max-w-[14ch]">
        {about.title}
      </h2>
      <div className="grid-12 mt-14 gap-y-14 lg:mt-24">
        <div className="col-span-12 grid grid-cols-2 gap-8 self-start md:col-span-4 md:grid-cols-1 lg:col-span-5 lg:grid-cols-2">
          {about.lists.map(({ title, items }) => (
            <div key={title}>
              <h3 className="font-semibold">{title}</h3>
              <ul className="type-data mt-3 space-y-1 text-muted">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="col-span-12 space-y-6 md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
          {about.paragraphs.map((text, index) => (
            <p key={text} className={index === 0 ? 'type-heading font-normal [text-wrap:pretty]' : 'type-body text-muted'}>
              {text}
            </p>
          ))}
          {profile.cv && <TextLink href={profile.cv}>Download my CV (PDF)</TextLink>}
        </div>
      </div>
    </section>
  )
}
