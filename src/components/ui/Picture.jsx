import { useState } from 'react'
import { cn } from '@/lib/cn'

function Placeholder({ image, className }) {
  return (
    <span className={cn('type-data items-center justify-center p-[1em] text-center text-muted', className)}>
      <span>
        <span className="block [overflow-wrap:anywhere] text-text">{image.file}</span>
        {image.width} × {image.height}
      </span>
    </span>
  )
}

/**
 * A screenshot that holds its space while loading and says so when it fails.
 * `portrait` swaps in another image when the viewport is taller than it is wide.
 * With `fill`, the image covers its parent instead of keeping its own ratio.
 */
export function Picture({ image, portrait, sizes = '100vw', priority = false, fill = false, className }) {
  const [status, setStatus] = useState('loading')
  const swap = portrait && portrait !== image
  const missing = !image.src || (swap && !portrait.src)

  const sources = swap ? [{ ...portrait, media: '(orientation: portrait)' }, image] : [image]
  const ratio = {
    '--ratio': `${image.width} / ${image.height}`,
    '--ratio-portrait': swap ? `${portrait.width} / ${portrait.height}` : 'var(--ratio)',
  }

  return (
    <span
      style={ratio}
      className={cn(
        'relative block overflow-hidden bg-surface',
        fill ? 'size-full' : 'aspect-(--ratio) w-full portrait:aspect-(--ratio-portrait)',
        className,
      )}
    >
      {missing && (
        <>
          <Placeholder image={image} className={cn('absolute inset-0 flex', swap && 'portrait:hidden')} />
          {swap && <Placeholder image={portrait} className="absolute inset-0 hidden portrait:flex" />}
        </>
      )}
      {!missing && status === 'error' && (
        <span className="type-data absolute inset-0 flex items-end p-[1em] text-muted">
          This image didn’t load: {image.alt}
        </span>
      )}
      {!missing && status !== 'error' && (
        <picture>
          {sources.flatMap((source) => [
            <source key={`${source.file}-avif`} type="image/avif" media={source.media} srcSet={source.avif} sizes={sizes} />,
            <source key={`${source.file}-webp`} type="image/webp" media={source.media} srcSet={source.webp} sizes={sizes} />,
          ])}
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            className={cn(
              'size-full object-cover object-top transition-opacity duration-300',
              status === 'loading' && 'opacity-0',
            )}
          />
        </picture>
      )}
    </span>
  )
}
