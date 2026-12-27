import { Wordmark } from '@/components/brand/Wordmark'
import { Button } from '@/components/ui/Button'
import { profile } from '@/data/profile'

/** Shown when a page crashes or its code can’t be downloaded. */
export function ErrorPage() {
  return (
    <main className="wrap flex min-h-svh flex-col justify-between gap-12 py-10">
      <title>Something broke | KASA</title>
      <Wordmark className="text-2xl" />
      <div>
        <h1 className="type-display max-w-[16ch]">This page broke while loading.</h1>
        <p className="type-body mt-6 text-muted">
          Reloading usually fixes it. If it doesn’t, tell me at{' '}
          <a href={`mailto:${profile.email}`} className="text-text underline underline-offset-4">
            {profile.email}
          </a>
          .
        </p>
        <div className="mt-8">
          <Button onClick={() => location.reload()}>Reload the page</Button>
        </div>
      </div>
    </main>
  )
}
