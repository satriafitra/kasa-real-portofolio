import { PauseIcon, PlayIcon, SkipForwardIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { kasatuneDemo } from '@/data/phoneDemos'
import { STEPS, parseBeat } from '@/features/play/pattern'
import { useSequencer } from '@/features/play/useSequencer'
import { Crop } from './Crop'
import { box, px } from './place'

const { songs } = kasatuneDemo
const LENGTH = STEPS * 8 // a "song" is eight bars, then the next one starts

function Equalizer({ playing }) {
  return (
    <span className="equalizer" data-playing={playing}>
      <span />
      <span />
      <span />
    </span>
  )
}

/** The player bar, built from the cover and the name as they are in the screenshot. */
function PlayerBar({ image, song, playing, progress }) {
  return (
    <div className="absolute isolate overflow-hidden text-[#fff]" style={{ ...box([3, 798, 408, 53]), background: song.color, borderRadius: px(11) }}>
      <Crop image={image} from={song.cover} at={[8, 5, 42, 42]} style={{ borderRadius: px(8) }} />
      <Crop image={image} from={song.text} at={[61, 10, song.text[2], 36]} className={song.current ? '' : 'mix-blend-lighten brightness-140'} />
      <span className="absolute grid place-items-center" style={box([324, 12, 28, 28])}>
        {playing ? <PauseIcon weight="fill" className="size-4/5" /> : <PlayIcon weight="fill" className="size-4/5" />}
      </span>
      <span className="absolute grid place-items-center" style={box([368, 12, 28, 28])}>
        <SkipForwardIcon weight="fill" className="size-3/4" />
      </span>
      <span className="absolute bg-[rgb(255_255_255/0.3)]" style={box([9, 51, 389, 1.5])}>
        <span ref={progress} className="block size-full origin-left scale-x-0 bg-[#fff]" />
      </span>
    </div>
  )
}

/** Marks the song that is on in the list, and unmarks the one from the screenshot. */
function ListMarks({ image, song, playing }) {
  const first = songs.find(({ current }) => current)
  return (
    <>
      {song !== first && (
        <>
          <Crop image={image} from={first.cover} at={first.tile.with(2, 54)} style={{ borderRadius: `${px(12)} 0 0 ${px(12)}` }} />
          <span className="absolute bg-[#808080] mix-blend-saturation" style={box(first.name)} />
          <Crop image={image} from={first.name} className="mix-blend-lighten" style={{ filter: 'grayscale(1) contrast(1.7) brightness(1.7)' }} />
        </>
      )}
      {song.tile && (
        <>
          <span className="absolute grid place-items-center bg-[rgb(0_0_0/0.55)] text-[#fff]" style={{ ...box(song.tile.with(2, 54)), borderRadius: `${px(12)} 0 0 ${px(12)}` }}>
            <Equalizer playing={playing} />
          </span>
          {song !== first && <span className="absolute bg-[#ff6a33] mix-blend-multiply" style={box(song.name)} />}
        </>
      )}
    </>
  )
}

/** The Kasatune phone: every song on the screen plays. The sound is made by the KASA beat maker. */
export function KasatuneDemo({ image, awake, onHint }) {
  const [index, setIndex] = useState(null)
  const progress = useRef(null)
  const steps = useRef(0)
  const song = songs[index]

  const play = (next) => {
    steps.current = 0
    setIndex(next)
    setPlaying(true)
  }
  const onStep = (step) => {
    if (step < 0) return
    steps.current += 1
    if (progress.current) progress.current.style.transform = `scaleX(${steps.current / LENGTH})`
    if (steps.current >= LENGTH) play((index + 1) % songs.length)
  }
  const [playing, setPlaying] = useSequencer({
    beat: parseBeat(song?.beat ?? songs[0].beat),
    tempo: song?.tempo ?? 100,
    onStep,
  })

  useEffect(() => {
    if (!awake) setPlaying(false)
  }, [awake, setPlaying])

  useEffect(() => {
    if (song) onHint(`${playing ? 'Playing' : 'Paused'}: ${song.title}. The sound is a KASA beat, not the song itself.`)
  }, [song, playing, onHint])

  const pick = (next) => (next === index ? setPlaying(!playing) : play(next))
  const inBar = index ?? songs.findIndex(({ current }) => current)

  return (
    <>
      {song && <ListMarks image={image} song={song} playing={playing} />}
      {song && <PlayerBar key={index} image={image} song={song} playing={playing} progress={progress} />}
      {songs.map(({ title, tile, button }, i) => (
        <button
          key={title}
          type="button"
          aria-label={`Play ${title}`}
          aria-pressed={playing && i === index}
          onClick={() => pick(i)}
          className="hotspot"
          style={{ ...box(tile ?? button), borderRadius: px(tile ? 12 : 21) }}
        />
      ))}
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => pick(inBar)} className="hotspot rounded-full" style={box([311, 799, 50, 51])} />
      <button type="button" aria-label="Next song" onClick={() => play((inBar + 1) % songs.length)} className="hotspot rounded-full" style={box([361, 799, 50, 51])} />
    </>
  )
}
