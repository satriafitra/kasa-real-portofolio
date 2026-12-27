import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

const classes =
  'inline-flex min-h-11 items-center gap-1 underline decoration-line decoration-2 underline-offset-[0.35em] transition-colors duration-200 hover:text-accent-text hover:decoration-current active:text-text'

/** An underlined link. `to` stays on the site; an http(s) `href` opens in a new tab. */
export function TextLink({ to, href, className, children, ...props }) {
  if (to) {
    return (
      <Link to={to} className={cn(classes, className)} {...props}>
        {children}
      </Link>
    )
  }

  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className={cn(classes, className)}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      {...props}
    >
      {children}
      {external && (
        <>
          <ArrowUpRightIcon size={20} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </a>
  )
}
