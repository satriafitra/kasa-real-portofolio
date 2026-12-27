import { Link } from 'react-router'
import { cn } from '@/lib/cn'

const classes =
  'relative isolate inline-flex min-h-12 items-center justify-center gap-2 px-7 font-semibold text-on-accent [font-stretch:106%] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-55 [&>svg]:transition-transform [&>svg]:duration-250 hover:not-disabled:text-[#212121] focus-visible:text-[#212121] hover:[&>svg]:translate-x-0.5'

/** Renders a router link (`to`), a plain link (`href`), or a button. */
export function Button({ className, children, ...props }) {
  const content = (
    <>
      <span aria-hidden="true" className="btn-fill" />
      {children}
    </>
  )
  if (props.to) {
    return (
      <Link className={cn(classes, className)} viewTransition={!props.to.includes('#')} {...props}>
        {content}
      </Link>
    )
  }
  if (props.href) {
    return (
      <a className={cn(classes, className)} {...props}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cn(classes, className)} {...props}>
      {content}
    </button>
  )
}
