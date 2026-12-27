import { GithubLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

const icons = { github: GithubLogoIcon, linkedin: LinkedinLogoIcon, instagram: InstagramLogoIcon }

export function SocialLinks({ className }) {
  const links = profile.social.filter((link) => link.url)
  if (!links.length) return null

  return (
    <ul className={cn('flex flex-wrap gap-x-6', className)}>
      {links.map(({ id, label, url }) => {
        const Icon = icons[id]
        return (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 underline decoration-transparent decoration-2 underline-offset-[0.35em] transition-colors duration-200 hover:text-accent-text hover:decoration-current active:text-text"
            >
              {Icon && <Icon size={20} aria-hidden="true" />}
              {label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
