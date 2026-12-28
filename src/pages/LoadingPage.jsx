import { BrandMark } from '@/components/brand/BrandMark'

/** Shown while the code for a directly opened project page downloads. */
export function LoadingPage() {
  return (
    <output className="wrap flex h-(--header-height) items-center">
      <BrandMark className="h-8" />
      <span className="sr-only">Loading</span>
    </output>
  )
}
