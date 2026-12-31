import { cn } from '@/lib/cn'

// `wide` rows share the height of the phone next to them, `columns` share the width, and
// `rows` are columns until there is room for them beside a screenshot.
const columns = 'grid gap-x-8 gap-y-8 sm:grid-cols-2 data-[count="3"]:md:grid-cols-3 data-[count="4"]:lg:grid-cols-4'
const layouts = {
  rows: [`${columns} xl:flex xl:flex-col xl:gap-0`, 'pt-5 xl:flex xl:grow xl:flex-col xl:justify-center xl:pb-5'],
  wide: ['flex grow flex-col', 'grid grow content-center gap-x-8 gap-y-1 py-6 md:grid-cols-[4fr_5fr] md:items-center'],
  columns: [columns, 'pt-5'],
}

/** Titles with a line of text, set so that they fill the place they get. */
export function Points({ items, layout }) {
  const [list, item] = layouts[layout]
  const wide = layout === 'wide'
  return (
    <ul className={list} data-count={items.length}>
      {items.map(({ title, body }) => (
        <li key={title} className={cn('border-t border-line', item)}>
          <h3 className={cn('leading-tight font-semibold text-balance', wide ? 'text-[clamp(1.375rem,2.1vw,2rem)] tracking-[-0.01em] [font-stretch:106%]' : 'text-[clamp(1.1875rem,1.6vw,1.5rem)]')}>{title}</h3>
          <p className={cn('type-body max-w-none text-pretty text-muted', wide ? 'lg:text-lg' : 'mt-2')}>{body}</p>
        </li>
      ))}
    </ul>
  )
}
