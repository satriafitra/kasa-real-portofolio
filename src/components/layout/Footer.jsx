import { Link } from 'react-router'
import { FitWordmark } from '@/components/brand/Wordmark'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { TextLink } from '@/components/ui/TextLink'
import { navigation } from '@/data/navigation'
import { profile } from '@/data/profile'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="wrap overflow-clip pt-14">
      <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-8 pb-16">
        <div>
          <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          <p className="type-data text-muted">
            © {year} {profile.name}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {navigation.map((item) => (
              <li key={item.section}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-11 items-center transition-colors duration-200 active:text-accent-text"
                >
                  <span className="nav-line">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      {/* The page ends partway through the letters, as if KASA continues below the screen. */}
      <div aria-hidden="true" className="aspect-[3.524/0.42] min-h-0 overflow-clip text-shape">
        <FitWordmark />
      </div>
    </footer>
  )
}
