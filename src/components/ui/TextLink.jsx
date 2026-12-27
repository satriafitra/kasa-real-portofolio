import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

const classes = 'inline-flex min-h-11 items-center gap-1 transition-colors duration-200 active:text-accent-text'

/** An underlined link. `to` stays on the site; an http(s) `href` opens in a new tab. */
export function TextLink({ to, href, className, children, ...props }) {
  const label = <span className="link-line pb-0.5">{children}</span>

  if (to) {
    return (
      <Link to={to} viewTransition={!to.includes('#')} className={cn(classes, className)} {...props}>
        {label}
      </Link>
    )
  }

  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className={cn(classes, 'group', className)}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      {...props}
    >
      {label}
      {external && (
        <>
          <ArrowUpRightIcon
            size={20}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  )
}
