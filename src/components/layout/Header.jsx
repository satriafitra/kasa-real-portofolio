import { Link, useLocation } from 'react-router'
import { Wordmark } from '@/components/brand/Wordmark'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { navigation } from '@/data/navigation'
import { findProject } from '@/data/projects'
import { useSectionTracking } from '@/hooks/useSectionTracking'
import { cn } from '@/lib/cn'
import { contactScene, sceneProps } from '@/lib/scene'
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
      <Link
        to="/"
        aria-label="KASA, home"
        className={cn(
          'inline-flex min-h-11 items-center transition-[opacity,visibility] duration-200',
          !pastWordmark && 'invisible opacity-0',
        )}
      >
        <Wordmark className="text-2xl" />
      </Link>

      <div className="flex items-center gap-8">
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8">
            {navigation.map((item) => (
              <li key={item.section}>
                <Link
                  to={item.to}
                  aria-current={active === item.section ? 'true' : undefined}
                  className="inline-flex min-h-11 items-center font-medium underline decoration-transparent decoration-2 underline-offset-[0.4em] transition-colors duration-200 hover:decoration-current active:text-muted aria-[current]:decoration-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="-mr-2.5 flex items-center">
          <ThemeToggle />
          <MobileMenu active={active} />
        </div>
      </div>
    </header>
  )
}
