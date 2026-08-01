/**
 * SoundEngine — Generates all UI sounds via Web Audio API.
 * No audio files needed. All sounds muted by default.
 * User must explicitly enable via enable().
 */

let ctx: AudioContext | null = null
let enabled = false
let masterGain: GainNode | null = null

function getCtx(): AudioContext {
  if (!ctx) {
    ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
    masterGain = ctx.createGain()
    masterGain.gain.value = enabled ? 0.4 : 0
    masterGain.connect(ctx.destination)
  }
  return ctx
}

export function enableSound() {
  enabled = true
  if (masterGain) masterGain.gain.setTargetAtTime(0.4, getCtx().currentTime, 0.05)
  if (typeof window !== 'undefined') localStorage.setItem('fv_sound', '1')
}

export function disableSound() {
  enabled = false
  if (masterGain) masterGain.gain.setTargetAtTime(0, getCtx().currentTime, 0.05)
  if (typeof window !== 'undefined') localStorage.setItem('fv_sound', '0')
}

export function isSoundEnabled(): boolean {
  return enabled
}

export function initSoundFromStorage() {
  if (typeof window === 'undefined') return
  const stored = localStorage.getItem('fv_sound')
  if (stored === '1') enableSound()
}

// ─── Internal helpers ─────────────────────────────────────────

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainVal = 0.25,
  delay = 0,
  fadeOut = true,
) {
  if (!enabled) return
  try {
    const c = getCtx()
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = type
    osc.frequency.value = freq
    gain.gain.value = gainVal
    osc.connect(gain)
    gain.connect(masterGain!)
    const start = c.currentTime + delay
    osc.start(start)
    if (fadeOut) {
      gain.gain.setTargetAtTime(0, start + duration * 0.6, duration * 0.15)
    }
    osc.stop(start + duration)
  } catch {}
}

function noise(duration: number, gainVal = 0.06, delay = 0) {
  if (!enabled) return
  try {
    const c = getCtx()
    const bufLen = c.sampleRate * duration
    const buf = c.createBuffer(1, bufLen, c.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.6
    const src = c.createBufferSource()
    src.buffer = buf
    const gain = c.createGain()
    gain.gain.value = gainVal
    const filter = c.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1200
    filter.Q.value = 0.5
    src.connect(filter)
    filter.connect(gain)
    gain.connect(masterGain!)
    const start = c.currentTime + delay
    src.start(start)
    gain.gain.setTargetAtTime(0, start + duration * 0.7, 0.05)
    src.stop(start + duration)
  } catch {}
}

// ─── Public sound functions ───────────────────────────────────

/** Soft paper whoosh when envelope arrives */
export function playEnvelopeWhoosh() {
  noise(0.3, 0.08)
  tone(200, 0.3, 'triangle', 0.08, 0, true)
}

/** Gentle crinkle when envelope opens */
export function playEnvelopeOpen() {
  noise(0.5, 0.07, 0.05)
  tone(350, 0.2, 'triangle', 0.06, 0.1, true)
  tone(500, 0.15, 'sine', 0.04, 0.25, true)
}

/** Soft paper rustle when letter unfolds */
export function playLetterUnfold() {
  noise(0.4, 0.05)
  tone(280, 0.4, 'triangle', 0.05, 0.1, true)
}

/** Loop-friendly scratch sound — call repeatedly while dragging */
export function playScratchTick() {
  if (!enabled) return
  noise(0.05, 0.12)
}

/** Chime + sparkle for scratch reveal */
export function playScratchReveal() {
  tone(880, 0.4, 'sine', 0.15)
  tone(1100, 0.35, 'sine', 0.1, 0.08)
  tone(1320, 0.3, 'sine', 0.08, 0.16)
  tone(1760, 0.25, 'sine', 0.06, 0.24)
}

/** 3-note ascending chime for card created success */
export function playSuccessChime() {
  tone(523, 0.3, 'sine', 0.15)       // C5
  tone(659, 0.3, 'sine', 0.15, 0.15) // E5
  tone(784, 0.5, 'sine', 0.18, 0.3)  // G5
}

/** Very subtle click for button presses */
export function playButtonTap() {
  tone(600, 0.06, 'triangle', 0.08)
  noise(0.06, 0.04)
}

// ─── Golden Memories Theme Sounds ─────────────────────────────

/** Book page flip — white noise burst + low tone */
export function playPageTurn() {
  noise(0.18, 0.1)
  tone(180, 0.15, 'triangle', 0.06, 0.02, true)
  tone(260, 0.1, 'triangle', 0.04, 0.06, true)
}

/** Sticker pop — bouncy high tone */
export function playStickerPop() {
  tone(800, 0.08, 'sine', 0.12)
  tone(1200, 0.06, 'sine', 0.08, 0.03)
  noise(0.04, 0.05)
}

/** Quiz correct — warm ascending bell */
export function playQuizCorrect() {
  tone(660, 0.2, 'sine', 0.12)
  tone(880, 0.25, 'sine', 0.1, 0.1)
  tone(1100, 0.3, 'sine', 0.08, 0.2)
}

/** Quiz wrong — gentle low tone */
export function playQuizWrong() {
  tone(220, 0.3, 'triangle', 0.08)
  tone(200, 0.25, 'triangle', 0.06, 0.08)
}

/** Firework whoosh — sweeping noise */
export function playFirework() {
  noise(0.4, 0.12)
  tone(300, 0.5, 'sawtooth', 0.04, 0, true)
  tone(500, 0.3, 'sine', 0.06, 0.15, true)
  tone(800, 0.2, 'sine', 0.05, 0.25, true)
}

/** Camera shutter — click + mechanical feel */
export function playCameraShutter() {
  noise(0.06, 0.15)
  tone(1800, 0.03, 'square', 0.08)
  noise(0.04, 0.1, 0.08)
}

/** Book close — thud + settle */
export function playBookClose() {
  tone(100, 0.3, 'triangle', 0.12)
  noise(0.15, 0.1, 0.05)
  tone(80, 0.2, 'triangle', 0.06, 0.15)
}

/** Golden chime — warm metallic shimmer */
export function playGoldenChime() {
  tone(1047, 0.5, 'sine', 0.1)        // C6
  tone(1319, 0.45, 'sine', 0.08, 0.08) // E6
  tone(1568, 0.4, 'sine', 0.06, 0.16)  // G6
  tone(2093, 0.35, 'sine', 0.05, 0.24) // C7
}

/** Seal break — pop + crackle */
export function playSealBreak() {
  tone(400, 0.1, 'triangle', 0.1)
  noise(0.08, 0.12, 0.02)
  tone(600, 0.06, 'sine', 0.06, 0.06)
}
