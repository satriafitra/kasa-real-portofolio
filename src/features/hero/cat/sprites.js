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
  // Ears flat, brows down, teeth out.
  angry: [
    '.............',
    '.............',
    'kkk.......kkk',
    'kookkkkkkkwwk',
    'koooowwwwwwwk',
    'kooowwwwwwwwk',
    'kookwwwwwwkwk',
    'kwwkkwwwwkkwk',
    'kwwwkwkkwkwwk',
    '.kwwwkppkwwk.',
    '..kkkkkkkkk..',
  ],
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

/** The same body with the back up. */
export const archedBody = ['.....kkkkkkk.....', '...kkwooooowkk...', '.kkwwooooooowwkk.', ...body.slice(2)]

export const puffedTail = ['.kkkk..', 'kooook.', 'kooook.', 'koooook', 'kwwwwwk', '.kwwwk.', '.kwwwkk', '..kwwww', '...kkkk']

/** A front paw, raised and then brought down, and the marks it leaves in the air. */
export const pawUp = [
  '.........kkkk.',
  '........kwwwwk',
  '........kwwwwk',
  '........kwwwk.',
  '.......kwwwk..',
  '.......kwwwk..',
  '......kwwwk...',
  '.....kwwwwk...',
  'kkkkkwwwwk....',
  'wwwwwwwwk.....',
  'wwwwwwwk......',
  'kkkkkkk.......',
]
export const pawDown = ['kkkkkkkkkk...', 'wwwwwwwwwwkk.', 'wwwwwwwwwwwwk', 'kkkkkkkkwwwwk', '........kkkk.']
export const scratches = ['...t...t...t', '..tt..tt..tt', '..t...t...t.', '.tt..tt..tt.', '.t...t...t..', 't...t...t...']

// Held by the scruff: the body hangs down and the back legs kick in turn.
const hanging = [
  '..kwwwwwk..',
  '.kwwwwwwwk.',
  'kwkwwwwwkwk',
  'kwkwwwwwkwk',
  'kkkoowwwkkk',
  '.koooowwwk.',
  '.kooowwwwk.',
  '.kwwkkkwwk.',
]
export const hangs = [
  [...hanging, '.kwwk.kwwk.', '.kwwk.kkkk.', '.kkkk......'],
  [...hanging, '.kwwk.kwwk.', '.kkkk.kwwk.', '......kkkk.'],
]
export const hangingTail = ['kkk....', 'wwwk...', 'kkwwk..', '..kwwk.', '...kwk.', '...kook', '...kook', '....kk.']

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
