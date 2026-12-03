// Web Audio API alarm tone — no external audio asset required, works offline.
let audioContext = null
const ALARM_REPEATS = 3
const HIGH_TONE_HZ = 880
const LOW_TONE_HZ = 660
const PEAK_GAIN = 0.3
const TONE_DURATION_S = 0.18

// Create one shared AudioContext on demand, and resume it if the browser paused it.
function getContext() {
  if (!audioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    audioContext = new AudioCtx()
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }
  return audioContext
}

// Call once from a user gesture (e.g. first click anywhere) to satisfy
// browser autoplay policies before an alarm ever needs to fire.
export function primeAudio() {
  try {
    getContext()
  } catch {
    // Web Audio unsupported — alarms will still show a visual banner.
  }
}

// One short sine tone with a quick fade in and out to avoid clicks.
function playTone(ctx, startTime, frequency, duration) {
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.value = frequency
  gain.gain.setValueAtTime(0, startTime)
  gain.gain.linearRampToValueAtTime(PEAK_GAIN, startTime + 0.02)
  gain.gain.linearRampToValueAtTime(0, startTime + duration)
  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(startTime)
  oscillator.stop(startTime + duration)
}

export function playAlarmSound() {
  try {
    const ctx = getContext()
    const now = ctx.currentTime
    // Two-tone beep, repeated ALARM_REPEATS times.
    for (let i = 0; i < ALARM_REPEATS; i++) {
      const base = now + i * 0.5
      playTone(ctx, base, HIGH_TONE_HZ, TONE_DURATION_S)
      playTone(ctx, base + 0.2, LOW_TONE_HZ, TONE_DURATION_S)
    }
  } catch {
    // Ignore — visual banner still communicates the alarm.
  }
}
