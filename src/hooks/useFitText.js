import { useEffect } from 'react'

const SAMPLE = 1000

// Measures the ink (not the advance width) at the widest setting, so the result
// stays valid while the letters are animated to a narrower width.
function measureInk(text) {
  const context = document.createElement('canvas').getContext('2d')
  context.font = `800 expanded ${SAMPLE}px "Archivo Variable"`
  const { actualBoundingBoxLeft, actualBoundingBoxRight } = context.measureText(text)
  return {
    left: -actualBoundingBoxLeft / SAMPLE,
    width: (actualBoundingBoxLeft + actualBoundingBoxRight) / SAMPLE,
  }
}

/** Sizes the text inside `ref` so its letterforms touch both edges of the container. */
export function useFitText(ref, text) {
  useEffect(() => {
    const container = ref.current
    let observer
    let cancelled = false

    document.fonts.ready.then(() => {
      if (cancelled) return
      const ink = measureInk(text)
      container.style.setProperty('--fit-left', ink.left)
      observer = new ResizeObserver(([entry]) => {
        container.style.setProperty('--fit-size', `${entry.contentRect.width / ink.width}px`)
      })
      observer.observe(container)
    })

    return () => {
      cancelled = true
      observer?.disconnect()
    }
  }, [ref, text])
}
