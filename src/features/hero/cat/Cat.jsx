import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import { CatDrawing } from './CatDrawing'
import { useCatClimb } from './useCatClimb'
import { useCatGrab } from './useCatGrab'
import '@/styles/cat.css'

/**
 * Lives on the letter A: place it inside an element with exactly the letter's size.
 * A click wakes it, a click while it is awake makes it angry, and it can be dragged around.
 */
export function Cat() {
  const route = useRef(null)
  const cat = useRef(null)
  const held = useRef(null)
  const { pose, poke, lift, putBack } = useCatClimb({ route, cat })
  const { handlers, wasDragged } = useCatGrab({ route, held, lift, putBack })
  const still = useMediaQuery('(prefers-reduced-motion: reduce)')
  const hanging = pose === 'hang'

  return (
    <div ref={route} className="pointer-events-none absolute inset-0">
      <div className="absolute bottom-0 left-0 w-[15%] min-w-15 -translate-x-1/2">
        <div ref={cat} data-pose={pose} className="cat">
          {still ? (
            <CatDrawing pose="sleep" />
          ) : (
            <button
              type="button"
              onClick={() => !wasDragged() && poke()}
              {...handlers}
              aria-label={pose === 'sleep' ? 'Wake the cat' : 'Annoy the cat'}
              className={cn(
                'pointer-events-auto block w-full cursor-grab! touch-none select-none active:cursor-grabbing!',
                // It keeps the pointer during the drag, so it only looks gone.
                hanging && 'opacity-0',
              )}
            >
              <CatDrawing pose={pose} />
            </button>
          )}
        </div>
      </div>
      {/* On top of the page, so the cat can be carried past the photo and the text. */}
      {hanging &&
        createPortal(
          <div
            ref={held}
            data-pose="hang"
            aria-hidden="true"
            className="cat pointer-events-none fixed top-0 left-0 z-50 origin-top! w-0"
          >
            <CatDrawing pose="hang" />
          </div>,
          document.body,
        )}
    </div>
  )
}
