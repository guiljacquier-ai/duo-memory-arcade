let ctx: AudioContext | null = null;
let muted = true;

export function setMuted(m: boolean) {
  muted = m;
  window.dispatchEvent(new Event("chroniques-sound"));
}

export function getMuted() {
  return muted;
}

function ac(): AudioContext | null {
  if (typeof window === "undefined" || muted) return null;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Soft marimba/bell-like note: sine fundamental + quiet overtone, fast attack, smooth decay. */
function note(freq: number, delay = 0, dur = 0.5, vol = 0.12, bell = false) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime + delay;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(c.destination);
  for (const [mult, v] of [
    [1, 1],
    [bell ? 2.76 : 4, bell ? 0.35 : 0.12],
  ] as const) {
    const o = c.createOscillator();
    const og = c.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(freq * mult, t);
    og.gain.value = v;
    o.connect(og).connect(g);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
}

export const sfx = {
  click: () => note(784, 0, 0.18, 0.06),
  jump: () => {
    note(523, 0, 0.25, 0.08);
    note(784, 0.06, 0.3, 0.06);
  },
  heart: () => {
    note(1047, 0, 0.4, 0.08, true);
    note(1568, 0.07, 0.5, 0.05, true);
  },
  hit: () => {
    note(330, 0, 0.35, 0.07);
    note(262, 0.1, 0.4, 0.06);
  },
  chest: () => [659, 784, 988, 1319].forEach((f, i) => note(f, i * 0.09, 0.7, 0.07, true)),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.12, 0.9, 0.07, true)),
  type: () => note(1760, 0, 0.06, 0.012),
};

let ambience: ReturnType<typeof setInterval> | null = null;
/** Quiet modal arpeggio, starts only after the user enables sound. */
export function startAmbience() {
  if (ambience) return;
  let step = 0;
  const melody = [220, 330, 293.66, 440, 261.63, 330, 392, 293.66];
  const play = () => {
    if (typeof document !== "undefined" && document.hidden) return;
    note(melody[step % melody.length] ?? 220, 0, 2.5, 0.018, true);
    step++;
  };
  play();
  ambience = setInterval(play, 1500);
}
