// Every sound on the site is made here from oscillators and noise: nothing to download.
let audio

/** Browsers only allow sound after a click or key press, so call this from one. */
export function openAudio() {
  if (!audio) {
    const context = new AudioContext()
    const output = context.createDynamicsCompressor()
    const volume = context.createGain()
    volume.gain.value = 0.55
    volume.connect(output).connect(context.destination)

    const noise = context.createBuffer(1, context.sampleRate, context.sampleRate)
    const samples = noise.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    audio = { context, volume, noise }
  }
  audio.context.resume()
  return audio.context
}

/** A volume that starts at `peak` and dies away. `attack` lets it swell first, `hold` keeps it up. */
export function envelope(time, { peak, length, attack = 0, hold = 0 }) {
  const gain = audio.context.createGain()
  gain.gain.setValueAtTime(attack ? 0.001 : peak, time)
  if (attack) gain.gain.exponentialRampToValueAtTime(peak, time + attack)
  if (hold) gain.gain.setValueAtTime(peak, time + hold)
  gain.gain.exponentialRampToValueAtTime(0.001, time + length)
  gain.connect(audio.volume)
  return gain
}

export function tone(time, { type = 'sine', from, to = from, slide = 0.1, ...shape }) {
  const oscillator = audio.context.createOscillator()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(from, time)
  oscillator.frequency.exponentialRampToValueAtTime(to, time + slide)
  oscillator.connect(envelope(time, shape))
  oscillator.start(time)
  oscillator.stop(time + shape.length)
}

export function hiss(time, { filter, frequency, q = 1, ...shape }) {
  const source = audio.context.createBufferSource()
  source.buffer = audio.noise
  const band = audio.context.createBiquadFilter()
  band.type = filter
  band.frequency.value = frequency
  band.Q.value = q
  source.connect(band).connect(envelope(time, shape))
  source.start(time)
  source.stop(time + shape.length)
}
