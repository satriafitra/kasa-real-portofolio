import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { profile } from '@/data/profile'

/** Downloads the CV. It is outlined, so "See the work" stays the loudest button on the page. */
export function CvButton() {
  if (!profile.cv) return null

  return (
    <a
      href={profile.cv}
      download="CV-Satria-Fitra-Alamsyah.pdf"
      aria-label="Get CV (PDF)"
      className="group relative isolate inline-flex min-h-11 items-center gap-1.5 px-4 font-semibold whitespace-nowrap transition-colors duration-200 hover:text-[#212121] sm:px-5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 inset-y-0.5 -z-10 -skew-x-12 rounded-sm border-2 border-current transition-colors duration-200 group-hover:border-accent group-hover:bg-accent"
      />
      Get CV
      <DownloadSimpleIcon
        size={18}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-y-0.5 max-[22rem]:hidden"
      />
    </a>
  )
}
