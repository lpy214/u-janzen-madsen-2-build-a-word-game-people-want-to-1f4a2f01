// SPLICE — synthesized sound effects. No audio files: every sound is
// built from WebAudio oscillators, so the game needs no network and no
// assets. The forge theme is metal on metal: short filtered pings.

let ctx = null;
let muted = false;

function audioCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = !!value;
}
export function isMuted() {
  return muted;
}

/** One short tone: frequency slide, gain envelope, optional delay. */
function tone(freqFrom, freqTo, seconds, type, gain, delay) {
  if (muted) return;
  const ac = audioCtx();
  if (!ac) return;
  const t0 = ac.currentTime + (delay || 0);
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freqFrom, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqTo), t0 + seconds);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  osc.connect(amp);
  amp.connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + seconds + 0.02);
}

/** A letter tile clicks into its slot. */
export function playClick() {
  tone(920, 700, 0.07, "triangle", 0.08);
}

/** A tile is rejected: a low dull thunk. */
export function playBad() {
  tone(180, 110, 0.16, "square", 0.07);
}

/** A round is forged: a rising two-note chime. */
export function playForge() {
  tone(523, 523, 0.12, "sine", 0.12);
  tone(784, 784, 0.2, "sine", 0.12, 0.1);
}

/** A hint is spent: a soft sparkle. */
export function playHint() {
  tone(1200, 1600, 0.12, "sine", 0.06);
}

/** The timer is nearly out: a warning tick. */
export function playTick() {
  tone(1100, 1100, 0.05, "square", 0.05);
}

/** The game ends: a short fanfare. */
export function playFanfare() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((n, i) => tone(n, n, 0.22, "triangle", 0.11, i * 0.11));
}
