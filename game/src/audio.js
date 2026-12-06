// Tiny WebAudio synth: every sound the game makes is generated here, no
// audio files. One job only: sounds. Everything is guarded so the game plays
// on silently when audio is unavailable.
let ctx = null;
let rainNodes = null;

function audioContext() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

export function ensureAudio() {
  const ac = audioContext();
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
}

function tone(freq, dur, type, gain, when = 0, slideTo = 0) {
  const ac = audioContext();
  if (!ac) return;
  try {
    const t0 = ac.currentTime + when;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  } catch {
    // Silence is better than a crash.
  }
}

export function playClick() {
  tone(620, 0.07, 'triangle', 0.08);
}

export function playPickup() {
  tone(523, 0.1, 'sine', 0.1);
  tone(784, 0.16, 'sine', 0.1, 0.08);
}

export function playUnlock() {
  tone(180, 0.09, 'square', 0.06);
  tone(140, 0.12, 'square', 0.06, 0.09);
}

export function playLocked() {
  tone(110, 0.12, 'sawtooth', 0.05);
  tone(98, 0.14, 'sawtooth', 0.05, 0.1);
}

export function playGhost() {
  tone(392, 0.5, 'sine', 0.05, 0, 330);
  tone(587, 0.5, 'sine', 0.035, 0.08, 494);
}

export function playLight() {
  // A struck match, then a warm rising chord as the lamp catches.
  tone(1200, 0.05, 'sawtooth', 0.04);
  tone(262, 0.5, 'triangle', 0.09, 0.12);
  tone(330, 0.5, 'triangle', 0.09, 0.2);
  tone(392, 0.7, 'triangle', 0.1, 0.28);
  tone(523, 0.9, 'sine', 0.09, 0.36);
}

export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.55, 'triangle', 0.09, i * 0.13));
}

// Soft rain: looped filtered noise, started once, toggled by M.
export function startRain() {
  const ac = audioContext();
  if (!ac || rainNodes) return;
  try {
    const len = ac.sampleRate * 2;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    const g = ac.createGain();
    g.gain.value = 0.035;
    src.connect(filter).connect(g).connect(ac.destination);
    src.start();
    rainNodes = { src, g };
  } catch {
    rainNodes = null;
  }
}

export function setRainMuted(muted) {
  if (rainNodes) {
    try {
      rainNodes.g.gain.value = muted ? 0 : 0.035;
    } catch {
      // Ignore.
    }
  }
}
