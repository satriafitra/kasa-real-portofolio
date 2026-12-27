import { Link } from 'react-router'
import { cn } from '@/lib/cn'

const styles = {
  base: 'inline-flex min-h-12 items-center justify-center gap-2 px-6 font-semibold [font-stretch:108%] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50',
  primary: 'bg-accent text-on-accent hover:bg-accent-soft active:bg-text active:text-bg',
  outline: 'border border-text text-text hover:bg-text hover:text-bg active:bg-muted active:text-bg',
}

/** Renders a router link (`to`), a plain link (`href`), or a button. */
export function Button({ variant = 'primary', className, children, ...props }) {
  const classes = cn(styles.base, styles[variant], className)
  if (props.to) return (
      <Link className={classes} {...props}>
        {children}
      </Link>
    )
  if (props.href) return (
      <a className={classes} {...props}>
        {children}
      </a>
    )
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
