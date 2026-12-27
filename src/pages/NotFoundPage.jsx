import { FitWordmark } from '@/components/brand/Wordmark'
import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { projects } from '@/data/projects'
import { usePageMeta } from '@/hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta('Page not found | KASA')

  return (
    <section className="wrap flex min-h-svh flex-col justify-between gap-12 pt-[calc(var(--header-height)+1.5rem)] pb-14">
      <FitWordmark text="404" aria-hidden="true" />
      <div className="grid-12 items-end gap-y-8">
        <h1 className="type-display col-span-12 lg:col-span-7">There’s no page at this address.</h1>
        <div className="col-span-12 flex flex-wrap items-center gap-x-8 gap-y-3 lg:col-span-5 lg:justify-end">
          <Button to="/">Go to the home page</Button>
          {projects.map(({ slug, name }) => (
            <TextLink key={slug} to={`/work/${slug}`}>
              {name}
            </TextLink>
          ))}
        </div>
      </div>
    </section>
  )
}
