/**
 * Sound Manager using Web Audio API
 * Creates procedural sounds for interactions
 */

class SoundManager {
  constructor() {
    this.audioContext = null
    this.masterGain = null
    this.isInitialized = false
    this.isMuted = false
  }
  
  /**
   * Initialize audio context (requires user interaction)
   */
  init() {
    if (this.isInitialized) return
    
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
      this.masterGain = this.audioContext.createGain()
      this.masterGain.connect(this.audioContext.destination)
      this.masterGain.gain.value = 0.3 // Master volume
      this.isInitialized = true
    } catch (error) {
      console.warn('Web Audio API not supported:', error)
    }
  }
  
  /**
   * Play particle morph sound
   */
  playMorphSound() {
    if (!this.isInitialized || this.isMuted) return
    
    const now = this.audioContext.currentTime
    const duration = 1.5
    
    // Create oscillator for swoosh sound
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    const filter = this.audioContext.createBiquadFilter()
    
    // Swoosh effect: frequency sweep
    osc.frequency.setValueAtTime(800, now)
    osc.frequency.exponentialRampToValueAtTime(200, now + duration)
    osc.type = 'sine'
    
    // Filter for smoothness
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2000, now)
    filter.frequency.exponentialRampToValueAtTime(800, now + duration)
    
    // Envelope
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.15, now + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration)
    
    // Connect nodes
    osc.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)
    
    // Play
    osc.start(now)
    osc.stop(now + duration)
  }
  
  /**
   * Play hover/interaction sound
   */
  playHoverSound() {
    if (!this.isInitialized || this.isMuted) return
    
    const now = this.audioContext.currentTime
    const duration = 0.15
    
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    
    // Subtle beep
    osc.frequency.value = 1200
    osc.type = 'sine'
    
    // Quick fade in/out
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.08, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration)
    
    osc.connect(gain)
    gain.connect(this.masterGain)
    
    osc.start(now)
    osc.stop(now + duration)
  }
  
  /**
   * Play click sound
   */
  playClickSound() {
    if (!this.isInitialized || this.isMuted) return
    
    const now = this.audioContext.currentTime
    const duration = 0.1
    
    // Create noise for click
    const bufferSize = this.audioContext.sampleRate * duration
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate)
    const data = buffer.getChannelData(0)
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1))
    }
    
    const noise = this.audioContext.createBufferSource()
    noise.buffer = buffer
    
    const gain = this.audioContext.createGain()
    const filter = this.audioContext.createBiquadFilter()
    
    filter.type = 'highpass'
    filter.frequency.value = 1000
    
    gain.gain.setValueAtTime(0.1, now)
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration)
    
    noise.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)
    
    noise.start(now)
  }
  
  /**
   * Play ambient tone (for transitions)
   */
  playTransitionSound() {
    if (!this.isInitialized || this.isMuted) return
    
    const now = this.audioContext.currentTime
    const duration = 0.8
    
    // Create two oscillators for richer sound
    const osc1 = this.audioContext.createOscillator()
    const osc2 = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    const filter = this.audioContext.createBiquadFilter()
    
    // Harmonic frequencies
    osc1.frequency.setValueAtTime(400, now)
    osc1.frequency.exponentialRampToValueAtTime(600, now + duration)
    osc1.type = 'sine'
    
    osc2.frequency.setValueAtTime(800, now)
    osc2.frequency.exponentialRampToValueAtTime(1200, now + duration)
    osc2.type = 'sine'
    
    // Filter sweep
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(800, now)
    filter.frequency.exponentialRampToValueAtTime(1500, now + duration)
    filter.Q.value = 2
    
    // Envelope
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.12, now + 0.1)
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration)
    
    // Connect
    osc1.connect(filter)
    osc2.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)
    
    // Play
    osc1.start(now)
    osc2.start(now)
    osc1.stop(now + duration)
    osc2.stop(now + duration)
  }
  
  /**
   * Play scroll sound (subtle)
   */
  playScrollSound(velocity = 1) {
    if (!this.isInitialized || this.isMuted) return
    
    // Only play if scrolling fast enough
    if (Math.abs(velocity) < 0.5) return
    
    const now = this.audioContext.currentTime
    const duration = 0.05
    
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    
    // Frequency based on scroll velocity
    const freq = 600 + Math.abs(velocity) * 200
    osc.frequency.value = freq
    osc.type = 'sine'
    
    // Very subtle
    gain.gain.setValueAtTime(0.03, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
    
    osc.connect(gain)
    gain.connect(this.masterGain)
    
    osc.start(now)
    osc.stop(now + duration)
  }
  
  /**
   * Toggle mute
   */
  toggleMute() {
    this.isMuted = !this.isMuted
    return this.isMuted
  }
  
  /**
   * Set master volume
   */
  setVolume(volume) {
    if (this.masterGain) {
      this.masterGain.gain.value = Math.max(0, Math.min(1, volume))
    }
  }
}

// Export singleton instance
export const soundManager = new SoundManager()

// Initialize on first user interaction
let initialized = false
const initOnInteraction = () => {
  if (!initialized) {
    soundManager.init()
    initialized = true
    
    // Remove listeners after initialization
    document.removeEventListener('click', initOnInteraction)
    document.removeEventListener('touchstart', initOnInteraction)
    document.removeEventListener('keydown', initOnInteraction)
  }
}

// Add listeners
if (typeof window !== 'undefined') {
  document.addEventListener('click', initOnInteraction, { once: true })
  document.addEventListener('touchstart', initOnInteraction, { once: true })
  document.addEventListener('keydown', initOnInteraction, { once: true })
}
