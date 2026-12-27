import { hiss, tone } from '@/lib/audio'

// A minor pentatonic: any combination of steps sounds in tune.
const MELODY = [220, 261.63, 329.63, 293.66, 392, 329.63, 440, 293.66]

const players = {
  kick: (time) => tone(time, { from: 150, to: 45, slide: 0.12, peak: 1, length: 0.32 }),
  melody: (time, step) => {
    tone(time, { type: 'triangle', from: MELODY[step], peak: 0.5, length: 0.4 })
    tone(time, { type: 'square', from: MELODY[step] / 2, peak: 0.08, length: 0.25 })
  },
  snare: (time) => {
    hiss(time, { filter: 'highpass', frequency: 1200, peak: 0.5, length: 0.17 })
    tone(time, { type: 'triangle', from: 210, to: 140, peak: 0.4, length: 0.12 })
  },
  hat: (time) => hiss(time, { filter: 'highpass', frequency: 7500, peak: 0.3, length: 0.06 }),
}

export const playSound = (sound, time, step = 0) => players[sound](time, step)
