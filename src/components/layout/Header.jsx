import { Link, useLocation } from 'react-router'
import { FlyingMark } from '@/components/brand/BrandMark'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { navigation } from '@/data/navigation'
import { findProject } from '@/data/projects'
import { useSectionTracking } from '@/hooks/useSectionTracking'
import { cn } from '@/lib/cn'
import { contactScene, sceneProps } from '@/lib/scene'
import { CvButton } from './CvButton'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const { pathname } = useLocation()
  const { scene, section, covered, pastWordmark } = useSectionTracking(pathname)
  const colors = scene === 'contact' ? contactScene : findProject(scene)
  const active = pathname.startsWith('/work/') ? 'work' : section

  return (
    <header
      {...(colors && sceneProps(colors))}
      className={cn(
        'wrap fixed inset-x-0 top-0 z-40 flex h-(--header-height) items-center justify-between bg-bg text-text transition-[color,background-color,translate] duration-250',
        // Keyboard focus always brings it back.
        covered && 'not-focus-within:-translate-y-full',
      )}
    >
      {/* The logo is not inside the link: it starts as the large KASA in the hero, which is no link. */}
      <div className="relative">
        <FlyingMark className={cn('h-8', !pastWordmark && 'opacity-0')} />
        <Link to="/" aria-label="KASA, home" className={cn('absolute -inset-1.5', !pastWordmark && 'invisible')} />
      </div>

      <div className="flex items-center gap-8">
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8">
            {navigation.map((item) => (
              <li key={item.section}>
                <Link
                  to={item.to}
                  aria-current={active === item.section ? 'true' : undefined}
                  className="inline-flex min-h-11 items-center font-medium transition-colors duration-200 active:text-muted"
                >
                  <span className="nav-line">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="-mr-2.5 flex items-center">
          <div className="mr-2 md:mr-4">
            <CvButton />
          </div>
          <ThemeToggle />
          <MobileMenu active={active} />
        </div>
      </div>
    </header>
  )
}
