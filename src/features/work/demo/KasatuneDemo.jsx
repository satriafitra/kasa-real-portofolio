import { PlayIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { kasatuneDemo } from '@/data/phoneDemos'
import { STEPS, parseBeat } from '@/features/play/pattern'
import { useSequencer } from '@/features/play/useSequencer'
import { Crop } from './Crop'
import { box, px } from './place'

const { songs, platter, record, arm, progress, buttons } = kasatuneDemo
const LENGTH = STEPS * 8 // a "song" is eight bars, then the next one starts

/** The arm of the turntable, drawn like the one in Kasatune. It turns with --played. */
function Arm({ color, ink }) {
  return (
    <svg viewBox="0 0 384 420" fill={ink} className="pointer-events-none absolute overflow-visible" style={box(arm)}>
      <circle cx="342" cy="52" r="25" opacity="0.16" />
      <g className="deck-arm" stroke={color} strokeWidth="3" strokeLinejoin="round" style={{ paintOrder: 'stroke' }}>
        <rect x="332" y="10" width="20" height="30" rx="4" />
        <rect x="339.5" y="30" width="5" height="196" rx="2.5" />
        <path d="M335 214h14l-2 46a5 5 0 0 1-10 0z" />
      </g>
      <circle cx="342" cy="52" r="13" />
      <circle cx="342" cy="52" r="4.5" fill={color} />
    </svg>
  )
}

/** The player of one song: its screen, with the record, the arm, and the progress on top. */
function Deck({ image, song, playing }) {
  const { color, ink } = song
  return (
    <>
      <img src={song.screen} alt="" className="absolute inset-0 size-full" />
      <span className="absolute overflow-hidden" style={box(song.platter)}>
        <img src={song.record} alt="" className="deck-record absolute max-w-none rounded-full" data-playing={playing} style={box(record)} />
        <Arm color={color} ink={ink} />
      </span>
      <span className="absolute" style={{ left: px(progress[0]), top: px(progress[1]), width: px(progress[2]), color: ink }}>
        <span className="absolute w-full bg-current opacity-25" style={{ height: px(6) }} />
        <span className="deck-progress absolute w-full bg-current" style={{ height: px(6) }} />
        <span className="deck-knob absolute w-full">
          <span className="absolute rounded-full bg-current" style={box([-12, -9, 24, 24])} />
        </span>
      </span>
      {songs.map(({ title, cover }) => cover && <Crop key={title} image={image} from={cover} />)}
      {!playing && (
        <span className="absolute grid place-items-center rounded-full" style={{ ...box(buttons.play), background: ink, color }}>
          <PlayIcon weight="fill" className="size-2/5" />
        </span>
      )}
    </>
  )
}

/** The Kasatune phone: its record turns, and every cover plays. The sound is made by the KASA beat maker. */
export function KasatuneDemo({ image, awake, onHint }) {
  const [index, setIndex] = useState(null)
  const root = useRef(null)
  const steps = useRef(0)
  const song = songs[index]

  const show = (played) => root.current?.style.setProperty('--played', played)
  const play = (next) => {
    steps.current = 0
    show(0)
    setIndex((next + songs.length) % songs.length)
    setPlaying(true)
  }
  const onStep = (step) => {
    if (step < 0) return
    steps.current += 1
    show(steps.current / LENGTH)
    if (steps.current >= LENGTH) play(index + 1)
  }
  const [playing, setPlaying] = useSequencer({
    beat: parseBeat(song?.beat ?? songs[0].beat),
    tempo: song?.tempo ?? 100,
    onStep,
  })
  const toggle = () => (song ? setPlaying(!playing) : play(0))

  // In use, the other songs get ready, so a tap on a cover changes the screen at once.
  useEffect(() => {
    if (!awake) return setPlaying(false)
    for (const { screen, record: disc } of songs) {
      new Image().src = screen
      new Image().src = disc
    }
  }, [awake, setPlaying])

  useEffect(() => {
    if (song) onHint(`${playing ? 'Playing' : 'Paused'}: ${song.title}. The sound is a KASA beat, not the song itself.`)
  }, [song, playing, onHint])

  return (
    <div ref={root} className="absolute inset-0" style={{ background: song?.color, '--played': 0 }}>
      {song && <Deck key={index} image={image} song={song} playing={playing} />}
      {/* The record is a larger copy of the play button, for a finger or a mouse. */}
      <span aria-hidden="true" onClick={toggle} className="absolute cursor-pointer" style={box(platter)} />
      {songs.map(
        ({ title, cover }, i) =>
          cover && (
            <button
              key={title}
              type="button"
              aria-label={`Play ${title}`}
              aria-pressed={playing && i === index}
              onClick={() => play(i)}
              className="hotspot"
              style={box(cover)}
            />
          ),
      )}
      <button type="button" aria-label="Previous song" onClick={() => play((index ?? 0) - 1)} className="hotspot rounded-full" style={box(buttons.previous)} />
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle} className="hotspot rounded-full" style={box(buttons.play)} />
      <button type="button" aria-label="Next song" onClick={() => play((index ?? 0) + 1)} className="hotspot rounded-full" style={box(buttons.next)} />
    </div>
  )
}
