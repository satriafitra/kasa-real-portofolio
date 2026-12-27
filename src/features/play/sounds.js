// Every sound is made here from oscillators and noise, so there is nothing to download.
let audio

/** Browsers only allow sound after a click or key press, so call this from one. */
export function openAudio() {
  if (!audio) {
    const context = new AudioContext()
    const output = context.createDynamicsCompressor()
    const volume = context.createGain()
    volume.gain.value = 0.55
    volume.connect(output).connect(context.destination)

    const noise = context.createBuffer(1, context.sampleRate / 2, context.sampleRate)
    const samples = noise.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    audio = { context, volume, noise }
  }
  audio.context.resume()
  return audio.context
}

function envelope(time, peak, length) {
  const gain = audio.context.createGain()
  gain.gain.setValueAtTime(peak, time)
  gain.gain.exponentialRampToValueAtTime(0.001, time + length)
  gain.connect(audio.volume)
  return gain
}

function tone(time, { type = 'sine', from, to = from, slide = 0.1, peak, length }) {
  const oscillator = audio.context.createOscillator()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(from, time)
  oscillator.frequency.exponentialRampToValueAtTime(to, time + slide)
  oscillator.connect(envelope(time, peak, length))
  oscillator.start(time)
  oscillator.stop(time + length)
}

function hiss(time, { filter, frequency, peak, length }) {
  const source = audio.context.createBufferSource()
  source.buffer = audio.noise
  const shape = audio.context.createBiquadFilter()
  shape.type = filter
  shape.frequency.value = frequency
  source.connect(shape).connect(envelope(time, peak, length))
  source.start(time)
  source.stop(time + length)
}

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
