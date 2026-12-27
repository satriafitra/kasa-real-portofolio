import { Wordmark } from '@/components/brand/Wordmark'

/** Shown while the code for a directly opened project page downloads. */
export function LoadingPage() {
  return (
    <output className="wrap flex h-(--header-height) items-center">
      <Wordmark className="text-2xl" />
      <span className="sr-only">Loading</span>
    </output>
  )
}
