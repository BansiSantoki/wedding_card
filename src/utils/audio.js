// Dreamy Indian-inspired romantic ambient harp & tanpura synthesizer
// Uses pure Web Audio API so audio plays reliably with zero external MP3 dependencies.

class WeddingAudioPlayer {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.timer = null
    this.droneOscs = []
    this.isPlaying = false
    this.step = 0
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return false
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.0001
      this.masterGain.connect(this.ctx.destination)
    }
    return true
  }

  startDrone() {
    if (!this.ctx || !this.masterGain || this.droneOscs.length > 0) return
    // Warm C3 + G3 + C4 tanpura-like airy pad
    const freqs = [130.81, 196.0, 261.63]
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator()
      const filter = this.ctx.createBiquadFilter()
      const gain = this.ctx.createGain()
      osc.type = idx === 1 ? 'sine' : 'triangle'
      osc.frequency.value = freq
      osc.detune.value = idx === 2 ? 3 : -2
      filter.type = 'lowpass'
      filter.frequency.value = 340
      gain.gain.value = idx === 0 ? 0.045 : 0.025
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.masterGain)
      osc.start()
      this.droneOscs.push({ osc, gain })
    })
  }

  playNote(freq, duration = 2.6, velocity = 0.09) {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    const osc = this.ctx.createOscillator()
    const overtone = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    const filter = this.ctx.createBiquadFilter()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1600, now)
    filter.frequency.exponentialRampToValueAtTime(480, now + duration)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(velocity, now + 0.045)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(filter)
    const overGain = this.ctx.createGain()
    overGain.gain.value = 0.22
    overtone.connect(overGain)
    overGain.connect(filter)

    filter.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + duration + 0.08)
    overtone.stop(now + duration + 0.08)
  }

  async play() {
    if (!this.ensureContext()) return false
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume()
    }
    if (this.isPlaying) return true
    this.isPlaying = true

    this.startDrone()
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
    this.masterGain.gain.exponentialRampToValueAtTime(0.75, now + 0.8)

    // Raag Yaman-inspired gentle pentatonic harp arpeggio
    const melody = [
      261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63,
      293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 392.0, 329.63,
    ]

    const trigger = () => {
      if (!this.isPlaying) return
      const freq = melody[this.step % melody.length]
      this.playNote(freq, 2.8, this.step % 4 === 0 ? 0.1 : 0.068)
      if (this.step % 8 === 0) {
        this.playNote(freq * 1.5, 3.2, 0.04)
      }
      this.step += 1
    }

    trigger()
    this.timer = window.setInterval(trigger, 760)
    return true
  }

  pause() {
    this.isPlaying = false
    if (this.timer) {
      window.clearInterval(this.timer)
      this.timer = null
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause()
      return Promise.resolve(false)
    }
    return this.play()
  }
}

export const weddingAudio = new WeddingAudioPlayer()
