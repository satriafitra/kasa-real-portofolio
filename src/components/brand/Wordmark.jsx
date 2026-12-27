import { useRef } from 'react'
import { useFitText } from '@/hooks/useFitText'
import { cn } from '@/lib/cn'

/** The KASA wordmark at a fixed size (header, menu). */
export function Wordmark({ className }) {
  return <span className={cn('type-wordmark', className)}>KASA</span>
}

/** The same letterforms filling their container edge to edge (hero, footer, 404). */
export function FitWordmark({ text = 'KASA', className, ...props }) {
  const ref = useRef(null)
  useFitText(ref, text)

  return (
    <div ref={ref} className={cn('fit', className)} {...props}>
      <span className="type-wordmark">{text}</span>
    </div>
  )
}
