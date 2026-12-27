// The cat as pixel art. Every character is one pixel; the letters are in `colors`.
export const colors = { k: '#2b1d16', w: '#fffaf4', s: '#e6d3c2', o: '#f58a2b', p: '#ff9d84', t: 'var(--text)' }

const earsAndForehead = [
  '..k.......k..',
  '.kok.....kwk.',
  '.kopk...kpwk.',
  '.koookkkwwwk.',
  'koooowwwwwwwk',
  'kooowwwwwwwwk',
]
const mouth = ['kwpwwwppwwwpk', '.kwwwwkkwwwk.', '..kkkkkkkkk..']

export const head = {
  awake: [...earsAndForehead, 'koowkwwwwkwwk', 'kwwwkwwwwkwwk', ...mouth],
  asleep: [...earsAndForehead, 'koowwwwwwwwwk', 'kwwkkwwwkkwwk', ...mouth],
}

export const body = [
  '..kkkkkkkkkkkkk..',
  '.kwwwooooowwwwwk.',
  'kwwwwoooooowwwwwk',
  'koowwwooooowwwwwk',
  'kooowwwwwwwwwwwwk',
  'koowwwwwwwwwwwwwk',
  'kwwwwwwwwwwwwwssk',
  '.ksssssssssssssk.',
  '..kkkkkkkkkkkkk..',
]

export const tails = [
  ['.kkk...', 'koook..', 'kook...', 'kwk....', 'kwk....', 'kwwk...', '.kwwkk.', '..kwwww', '...kkkk'],
  ['..kkk..', '..kook.', '..kook.', '.kwk...', '.kwk...', '.kwwk..', '..kwwkk', '...kwww', '....kkk'],
]

export const leg = ['kwwk.', 'kwwk.', 'kwwwk', 'kkkkk']
export const farLeg = leg.map((row) => row.replaceAll('w', 's'))

const curlTop = [
  '......kkkkkkkk......',
  '....kkwwoooooowkk...',
  '..kkwwwooooooowwwk..',
  '.kwwwwwooooooowwwwk.',
]
const curlSide = '.kowwwwwooooowwwwwk.'
const curlBottom = [
  'kooowwwwwwwwwwwwwwwk',
  'koooowwwwwwwwwwwwwwk',
  'koookkkkkkkkwwwwwwwk',
  'kwwwwwwwooookwwwwwsk',
  '.kkkkkkkkkkkkkkkkkk.',
]

/** Breathing out and in: the second frame is one row taller. */
export const curls = [
  [...curlTop, curlSide, ...curlBottom],
  [...curlTop, curlSide, curlSide, ...curlBottom],
]

export const letterZ = [
  { rows: ['tttt', '..t.', '.t..', 'tttt'], x: 28, y: 9 },
  { rows: ['ttttt', '...t.', '..t..', '.t...', 'ttttt'], x: 33, y: 4 },
]

// How far each leg is from standing, per frame: [x, y]. Diagonal legs move together.
const forward = [[-2, 0], [0, -1], [2, 0], [0, 0]]
const back = [[2, 0], [0, 0], [-2, 0], [0, -1]]
export const steps = forward.map((_, frame) => ({ a: forward[frame], b: back[frame] }))
export const standing = [{ a: [0, 0], b: [0, 0] }]
