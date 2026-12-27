import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/** Pauses the looping gradients on the whole site. */
export function MotionToggle({ className }) {
  const [paused, setPaused] = useState(() => document.documentElement.dataset.motion === 'paused')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'paused' : 'running'
  }, [paused])

  if (reducedMotion) return null
  const Icon = paused ? PlayIcon : PauseIcon

  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      aria-label={paused ? 'Play background motion' : 'Pause background motion'}
      title={paused ? 'Play background motion' : 'Pause background motion'}
      className={`z-10 grid size-11 place-items-center rounded-md bg-bg text-text transition-colors duration-200 hover:text-accent-text active:text-muted ${className}`}
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  )
}
