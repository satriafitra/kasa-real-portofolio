import { useEffect, useRef, useState } from 'react'
import { openAudio } from '@/lib/audio'
import { STEPS, tracks } from './pattern'
import { playSound } from './sounds'

const LOOKAHEAD = 0.12
let stopOther // only one beat plays at a time: the beat maker, or a phone

/**
 * Loops a beat. A timer books sounds slightly ahead on the audio clock, which keeps
 * the rhythm steady while the page is busy; `onStep` runs when a step is heard.
 */
export function useSequencer({ beat, tempo, onStep }) {
  const [playing, setPlaying] = useState(false)
  const live = useRef({ beat, tempo, onStep })

  useEffect(() => {
    live.current = { beat, tempo, onStep }
  })

  useEffect(() => {
    if (!playing) return
    const stop = () => setPlaying(false)
    stopOther?.()
    stopOther = stop
    const context = openAudio()
    const heard = []
    let step = 0
    let time = context.currentTime + 0.06
    let frame = 0

    const book = () => {
      while (time < context.currentTime + LOOKAHEAD) {
        live.current.beat.forEach((row, track) => row[step] && playSound(tracks[track].sound, time, step))
        heard.push({ step, time })
        time += 60 / live.current.tempo / 2
        step = (step + 1) % STEPS
      }
    }
    const follow = () => {
      while (heard[0]?.time <= context.currentTime) live.current.onStep(heard.shift().step)
      frame = requestAnimationFrame(follow)
    }
    // Browsers slow timers down in a background tab, which would break the rhythm.
    const stopWhenHidden = () => document.hidden && setPlaying(false)

    book()
    follow()
    const timer = setInterval(book, 25)
    document.addEventListener('visibilitychange', stopWhenHidden)
    return () => {
      if (stopOther === stop) stopOther = null
      clearInterval(timer)
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', stopWhenHidden)
      live.current.onStep(-1)
    }
  }, [playing])

  return [playing, setPlaying]
}
