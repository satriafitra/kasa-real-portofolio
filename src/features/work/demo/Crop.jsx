import { cn } from '@/lib/cn'
import { box } from './place'

/** A piece of the screenshot, `from` one place, shown `at` another. */
export function Crop({ image, from, at = from, className, style }) {
  const [left, top, width, height] = from
  return (
    <span
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      style={{
        ...box(at),
        backgroundImage: `url(${image.src})`,
        backgroundSize: `${(image.width / width) * 100}% ${(image.height / height) * 100}%`,
        backgroundPosition: `${(left / (image.width - width)) * 100}% ${(top / (image.height - height)) * 100}%`,
        ...style,
      }}
    />
  )
}
