const STORAGE_KEY = 'kb-ui-sound'

let audioCtx: AudioContext | null = null
let clickNoiseBuffer: AudioBuffer | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!Ctor) return null
    audioCtx = new Ctor()
  }
  return audioCtx
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (clickNoiseBuffer && clickNoiseBuffer.sampleRate === ctx.sampleRate) {
    return clickNoiseBuffer
  }
  const length = Math.floor(ctx.sampleRate * 0.018)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    // Exponentially decaying short noise burst for tactile switch attack
    const env = Math.pow(1 - i / length, 2.5)
    data[i] = (Math.random() * 2 - 1) * env
  }
  clickNoiseBuffer = buffer
  return buffer
}

function withRunningContext(fn: (ctx: AudioContext) => void): void {
  const ctx = getAudioContext()
  if (!ctx) return

  if (ctx.state === 'running') {
    fn(ctx)
    return
  }

  void ctx
    .resume()
    .then(() => {
      if (ctx.state === 'running') {
        fn(ctx)
      }
    })
    .catch(() => {})
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  if (enabled) {
    playClick(true)
  }
}

export function playClick(force = false): void {
  if (!force && !isSoundEnabled()) return
  withRunningContext((ctx) => {
    const start = ctx.currentTime + 0.004

    // 1. Crisp bandpass transient (cuts through laptop & Bluetooth speakers)
    const noise = ctx.createBufferSource()
    noise.buffer = getNoiseBuffer(ctx)
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(2400, start)
    filter.Q.setValueAtTime(1.4, start)
    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.28, start)
    noiseGain.gain.exponentialRampToValueAtTime(0.001, start + 0.018)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start(start)

    // 2. Soft low-mid body tone
    const osc = ctx.createOscillator()
    const oscGain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(840, start)
    osc.frequency.exponentialRampToValueAtTime(260, start + 0.045)
    oscGain.gain.setValueAtTime(0.18, start)
    oscGain.gain.exponentialRampToValueAtTime(0.001, start + 0.045)

    osc.connect(oscGain)
    oscGain.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + 0.05)
  })
}

export function playSuccess(): void {
  if (!isSoundEnabled()) return
  withRunningContext((ctx) => {
    const base = ctx.currentTime + 0.004
    const notes = [659.25, 987.77] // E5 -> B5 clean confirmation
    notes.forEach((freq, idx) => {
      const start = base + idx * 0.065
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)

      gain.gain.setValueAtTime(0.18, start)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.125)
    })
  })
}
