import { EraserIcon, PlayIcon, ShuffleIcon, StopIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { RevealHeading } from '@/components/motion/RevealHeading'
import { Button } from '@/components/ui/Button'
import { openAudio } from '@/lib/audio'
import { gsap, MOTION_OK } from '@/lib/gsap'
import { emptyBeat, firstBeat, isEmpty, randomBeat, toggleStep, trackForKey, tracks } from './pattern'
import { playSound } from './sounds'
import { StepGrid } from './StepGrid'
import { useSequencer } from './useSequencer'

const plainButton =
  'inline-flex min-h-11 items-center gap-2 font-semibold transition-colors duration-200 hover:text-accent-text disabled:cursor-not-allowed disabled:opacity-55'

/** A small beat maker: every letter of KASA is an instrument. */
export function Play() {
  const root = useRef(null)
  const letters = useRef([])
  const lastTrack = useRef(-1)
  const [beat, setBeat] = useState(firstBeat)
  const [tempo, setTempo] = useState(100)
  const [step, setStep] = useState(-1)

  const stretch = (track) => {
    if (!matchMedia(MOTION_OK).matches) return
    gsap.fromTo(
      letters.current[track],
      { fontStretch: '125%' },
      { fontStretch: '75%', duration: 0.35, ease: 'power2.out', overwrite: true },
    )
  }
  const onStep = (current) => {
    setStep(current)
    beat.forEach((row, track) => row[current] && stretch(track))
  }
  const [playing, setPlaying] = useSequencer({ beat, tempo, onStep })

  // The stop button is out of reach once this scrolls away, so the sound stops too.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => !entry.isIntersecting && setPlaying(false))
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [setPlaying])

  const hit = (track) => {
    playSound(tracks[track].sound, openAudio().currentTime, Math.floor(Math.random() * 8))
    lastTrack.current = track
    stretch(track)
  }
  const onType = (event) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
    const track = trackForKey(event.key.toLowerCase(), lastTrack.current)
    if (track >= 0) hit(track)
  }

  return (
    <section
      ref={root}
      id="play"
      aria-labelledby="play-title"
      className="wrap border-t border-line py-20 lg:py-28"
    >
      <div className="grid-12 items-end gap-y-4">
        <RevealHeading id="play-title" className="type-display col-span-12 lg:col-span-7">
          My name is four letters. <span className="type-voice">Make it a beat.</span>
        </RevealHeading>
        <p className="type-body col-span-12 text-muted lg:col-span-4 lg:col-start-9">
          Tap a letter to hear it, and switch its steps on or off. With a keyboard, click a letter and type K, A, S, A.
        </p>
      </div>

      <div className="mt-10 lg:mt-14">
        <StepGrid
          beat={beat}
          step={step}
          letters={letters}
          onHit={hit}
          onType={onType}
          onToggle={(track, index) => setBeat((current) => toggleStep(current, track, index))}
        />
      </div>

      <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-3 pl-1 sm:flex sm:flex-wrap sm:gap-y-4">
        <Button onClick={() => setPlaying(!playing)} className="min-w-40 max-sm:col-span-2 max-sm:mr-1">
          {playing ? <StopIcon size={20} aria-hidden="true" /> : <PlayIcon size={20} aria-hidden="true" />}
          {playing ? 'Stop' : 'Play the beat'}
        </Button>
        <button type="button" onClick={() => setBeat(randomBeat())} className={plainButton}>
          <ShuffleIcon size={20} aria-hidden="true" />
          Surprise me
        </button>
        <button type="button" onClick={() => setBeat(emptyBeat)} disabled={isEmpty(beat)} className={plainButton}>
          <EraserIcon size={20} aria-hidden="true" />
          Clear
        </button>
        <label className="flex min-h-11 items-center gap-3 max-sm:col-span-2">
          <span className="font-semibold">Tempo</span>
          <input
            type="range"
            min="70"
            max="160"
            value={tempo}
            onChange={(event) => setTempo(Number(event.target.value))}
            aria-valuetext={`${tempo} beats per minute`}
            className="h-11 w-36 cursor-pointer max-sm:min-w-0 max-sm:flex-1 accent-accent"
          />
          <span aria-hidden="true" className="type-data w-16 text-muted tabular-nums">
            {tempo} BPM
          </span>
        </label>
      </div>
    </section>
  )
}
