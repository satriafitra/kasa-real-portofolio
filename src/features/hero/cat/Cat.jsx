import { useRef } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import { CatDrawing } from './CatDrawing'
import { useCatClimb } from './useCatClimb'
import '@/styles/cat.css'

/** Lives on the letter A: place it inside an element with exactly the letter's size. */
export function Cat() {
  const route = useRef(null)
  const cat = useRef(null)
  const { pose, wake } = useCatClimb({ route, cat })
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  const asleep = pose === 'sleep'

  return (
    <div ref={route} className="pointer-events-none absolute inset-0">
      <div className="absolute bottom-0 left-0 w-[14.5%] min-w-15 -translate-x-1/2 translate-y-[4%]">
        <div ref={cat} data-pose={pose} className="cat">
          {still ? (
            <CatDrawing asleep />
          ) : (
            <button
              type="button"
              onClick={wake}
              aria-disabled={!asleep}
              aria-label={asleep ? 'Wake the cat' : 'The cat is climbing the letter A'}
              className={cn('pointer-events-auto block w-full', !asleep && 'cursor-default!')}
            >
              <CatDrawing asleep={asleep} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
