import { Letter } from '@/components/brand/Letter'
import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { projects } from '@/data/projects'
import { usePageMeta } from '@/hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta({ title: 'Page not found | KASA' })

  return (
    <section className="wrap relative isolate flex min-h-svh flex-col justify-end overflow-clip pt-(--header-height) pb-14 lg:pb-20">
      <Letter name="K" flow className="-top-[4%] -right-[30%] -z-10 w-[120%] md:-right-[12%] md:w-[min(72%,110svh)]" />
      <div className="grid-12 items-end gap-y-8">
        <h1 className="type-display col-span-12 lg:col-span-6">
          <span className="type-voice block">404.</span> There’s no page at this address.
        </h1>
        <div className="col-span-12 flex flex-wrap items-center gap-x-8 gap-y-3 ">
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
