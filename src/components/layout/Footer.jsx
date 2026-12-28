import { ArrowUpIcon } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { FitWordmark } from '@/components/brand/Wordmark'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { TextLink } from '@/components/ui/TextLink'
import { footer } from '@/data/navigation'
import { profile } from '@/data/profile'
import { CatDrawing } from '@/features/hero/cat/CatDrawing'
import { useLocalTime } from '@/hooks/useLocalTime'
import '@/styles/cat.css'

const year = new Date().getFullYear()

function LinkList({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="type-data text-muted">{title}</h2>
      <ul className="mt-1">
        {links.map(({ label, to }) => (
          <li key={to}>
            <Link
              to={to}
              className="inline-flex min-h-11 items-center transition-colors duration-200 active:text-accent-text"
            >
              <span className="nav-line">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Introduction() {
  const time = useLocalTime(profile.timeZone.id)

  return (
    <div className="col-span-2 lg:col-span-1">
      <p className="type-heading max-w-[24ch]">{footer.lead}</p>
      <p className="type-body mt-3 max-w-[36ch] text-muted">{footer.body}</p>
      <TextLink href={`mailto:${profile.email}`} className="mt-4 font-semibold">
        {profile.email}
      </TextLink>
      <p className="type-data text-muted">
        It’s {time} in Indonesia ({profile.timeZone.label})
      </p>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="wrap overflow-clip pt-16 lg:pt-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2.2fr_1fr_1fr_1fr] lg:gap-x-10">
        <Introduction />
        <LinkList title="On this site" links={footer.pages} />
        {/* On a phone these two share the column next to the longer list. */}
        <div className="space-y-6 lg:contents">
          <LinkList title="Projects" links={footer.projects} />
          <div>
            <h2 className="type-data text-muted">Elsewhere</h2>
            <SocialLinks className="mt-1 flex-col" />
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t border-line pt-5">
        <p className="type-data text-muted">
          © {year} {profile.name} ({profile.brand}). {footer.colophon}
        </p>
        <a href="#top" className="group inline-flex min-h-11 items-center gap-2 font-semibold">
          <span className="nav-line">Back to top</span>
          <ArrowUpIcon
            size={20}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        </a>
      </div>

      {/* The page ends partway through the letters, as if KASA continues below the screen. */}
      <div aria-hidden="true" className="relative mt-20 lg:mt-28">
        <div className="cat-still absolute right-[8.7%] bottom-full mb-[-1.4%] w-[9%] min-w-14">
          <CatDrawing pose="sleep" />
        </div>
        <div className="aspect-[3.524/0.42] min-h-0 overflow-clip text-shape">
          <FitWordmark />
        </div>
      </div>
    </footer>
  )
}
