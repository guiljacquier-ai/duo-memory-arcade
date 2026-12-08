let ctx: AudioContext | null = null;
let muted = false;

export function setMuted(m: boolean) {
  muted = m;
}

function ac(): AudioContext | null {
  if (typeof window === "undefined" || muted) return null;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType, to?: number, delay = 0, vol = 0.12) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export const sfx = {
  click: () => tone(660, 0.06, "square", 880, 0, 0.07),
  jump: () => tone(300, 0.18, "square", 720),
  heart: () => {
    tone(880, 0.08, "square");
    tone(1320, 0.12, "square", undefined, 0.07);
  },
  hit: () => tone(220, 0.25, "sawtooth", 60, 0, 0.1),
  chest: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.12, "triangle", undefined, i * 0.08)),
  win: () =>
    [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.16, "square", undefined, i * 0.11, 0.09)),
  type: () => tone(1200, 0.02, "square", undefined, 0, 0.025),
};
