export const STEPS = 8

/** One track per letter of KASA. `odds` is the chance of a hit on each step in a new beat. */
export const tracks = [
  { letter: 'K', sound: 'kick', label: 'Kick', odds: [1, 0.05, 0.15, 0.4, 0.8, 0.25, 0.3, 0.1] },
  { letter: 'A', sound: 'melody', label: 'Melody', odds: [0.6, 0.35, 0.45, 0.6, 0.3, 0.6, 0.45, 0.5] },
  { letter: 'S', sound: 'snare', label: 'Snare', odds: [0, 0.05, 1, 0.05, 0.05, 0.1, 1, 0.3] },
  { letter: 'A', sound: 'hat', label: 'Hi-hat', odds: [0.9, 0.5, 0.9, 0.5, 0.9, 0.5, 0.9, 0.6] },
]

/** Reads a beat written as four rows such as 'x--xx---'. */
export const parseBeat = (rows) => rows.map((row) => [...row].map((step) => step === 'x'))

export const firstBeat = parseBeat(['x--xx---', 'x--x-xx-', '--x---x-', 'x-xxx-xx'])
export const emptyBeat = tracks.map(() => Array(STEPS).fill(false))

export const isEmpty = (beat) => beat.every((row) => !row.includes(true))

/** A new beat. The kick stays on one and the snare on the backbeat, so it always holds together. */
export const randomBeat = () => tracks.map(({ odds }) => odds.map((chance) => Math.random() < chance))

export const toggleStep = (beat, track, step) =>
  beat.map((row, t) => (t === track ? row.map((on, s) => (s === step ? !on : on)) : row))

/** Typing k, a, s, a plays the four tracks: an A right after an S is the second one. */
export function trackForKey(key, previousTrack) {
  if (key === 'k') return 0
  if (key === 's') return 2
  if (key === 'a') return previousTrack === 2 ? 3 : 1
  return -1
}
