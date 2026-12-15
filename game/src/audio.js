// WebAudio sound effects, synthesized — no audio files. A soft
// chime arpeggio for finds (rising with the combo), a low thud for
// mistakes, a sparkle for hints and a little fanfare for clears.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export function soundFound(combo = 1) {
  const base = SCALE[Math.min(SCALE.length - 1, combo - 1)];
  tone(base, 0, 0.34, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.13);
  tone(base * 2, 0.14, 0.46, 'triangle', 0.09);
}

export function soundWrong() {
  tone(146.83, 0, 0.26, 'triangle', 0.2);
  tone(110, 0.05, 0.32, 'sine', 0.18);
}

export function soundHint() {
  tone(1567.98, 0, 0.3, 'sine', 0.1);
  tone(2093, 0.09, 0.38, 'sine', 0.08);
}

export function soundClear() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.55, 'triangle', 0.16));
  tone(1318.51, 0.46, 0.8, 'sine', 0.14);
}

export function soundFail() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.16, 0.5, 'triangle', 0.15));
}

export function soundClick() {
  tone(880, 0, 0.08, 'sine', 0.06);
}
