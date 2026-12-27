import { envelope, hiss, openAudio } from '@/lib/audio'

const follow = (param, start, points) =>
  points.forEach(([at, value], index) => param[index ? 'linearRampToValueAtTime' : 'setValueAtTime'](value, start + at))

/**
 * A cat's cry: a buzzing voice through a mouth that opens and closes. `pitch` and `mouth`
 * are [seconds, hertz] points; `rasp` shakes the pitch, from a purr of vibrato to a growl.
 */
function cry(context, start, { pitch, mouth, rasp: [speed, depth], peak }) {
  const length = pitch.at(-1)[0]
  const voice = new OscillatorNode(context, { type: 'sawtooth' })
  const shake = new OscillatorNode(context, { frequency: speed })
  const amount = new GainNode(context, { gain: depth })
  const lips = new BiquadFilterNode(context, { type: 'bandpass', Q: 2.5 })

  follow(voice.frequency, start, pitch)
  follow(lips.frequency, start, mouth)
  shake.connect(amount).connect(voice.frequency)
  voice.connect(lips).connect(envelope(start, { peak, length, attack: length * 0.15, hold: length * 0.55 }))
  for (const node of [voice, shake]) {
    node.start(start)
    node.stop(start + length)
  }
}

const swipe = (time) => hiss(time, { filter: 'bandpass', frequency: 2600, q: 0.8, peak: 0.45, length: 0.11 })

const sounds = {
  /** Woken up: "mrrow?" */
  meow: (context, now) =>
    cry(context, now, {
      pitch: [[0, 430], [0.16, 700], [0.34, 640], [0.6, 400]],
      mouth: [[0, 700], [0.2, 2000], [0.36, 1700], [0.6, 750]],
      rasp: [7, 12],
      peak: 0.9,
    }),
  /** Picked up: a short, high "mew!" */
  mew: (context, now) =>
    cry(context, now, {
      pitch: [[0, 640], [0.1, 980], [0.32, 760]],
      mouth: [[0, 1100], [0.12, 2600], [0.32, 1300]],
      rasp: [9, 18],
      peak: 0.8,
    }),
  /** Angry: a growling yowl under a hiss, with a swoosh for each of the four swipes. */
  hiss: (context, now) => {
    cry(context, now, {
      pitch: [[0, 340], [0.3, 560], [0.7, 480], [1.1, 260]],
      mouth: [[0, 900], [0.3, 1900], [0.7, 1500], [1.1, 800]],
      rasp: [38, 70],
      peak: 0.7,
    })
    hiss(now, { filter: 'highpass', frequency: 3200, peak: 0.35, length: 0.95, attack: 0.06, hold: 0.5 })
    for (let index = 0; index < 4; index++) swipe(now + 0.16 + index * 0.32)
  },
}

/** Call it from a click or a drag: browsers block sound before one. */
export function speak(sound) {
  const context = openAudio()
  sounds[sound](context, context.currentTime + 0.02)
}
