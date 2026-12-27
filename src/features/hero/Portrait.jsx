import { useState } from 'react'
import { profile } from '@/data/profile'

const { portrait } = profile

/** The cutout photo. If it can't load, the letter shapes behind it carry the page. */
export function Portrait({ className }) {
  const [failed, setFailed] = useState(false)
  if (!portrait.src || failed) return null

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={portrait.avif} sizes="(min-width: 64rem) 39vw, 82vw" />
      <img
        src={portrait.src}
        srcSet={portrait.webp}
        sizes="(min-width: 64rem) 39vw, 82vw"
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        fetchPriority="high"
        onError={() => setFailed(true)}
        className="block h-auto w-full"
      />
    </picture>
  )
}
