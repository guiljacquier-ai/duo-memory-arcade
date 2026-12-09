import { useEffect, useRef, useState } from "react";
import type { AvatarLook } from "@/lib/joueur2";
import { sfx } from "@/lib/sfx";
import { Avatar, Heart } from "./Pixel";

type Props = { look: AvatarLook; onDone: () => void };

function Intro({ title, rule, onStart }: { title: string; rule: string; onStart: () => void }) {
  return (
    <div className="absolute inset-0 z-10 grid place-items-center bg-background/60 p-6 text-center backdrop-blur-sm">
      <div className="card-retro animate-pop p-5">
        <p className="font-pixel text-base text-primary">{title}</p>
        <p className="mt-2 text-sm">{rule}</p>
        <button onClick={() => { sfx.click(); onStart(); }} className="btn-retro mt-4 bg-primary px-6 py-3 text-sm text-primary-foreground">C'est parti !</button>
      </div>
    </div>
  );
}

function Win() {
  return <div className="absolute inset-0 z-10 grid place-items-center font-pixel text-2xl text-primary animate-pop">Bravo ! 💖</div>;
}

function Dots({ n, goal }: { n: number; goal: number }) {
  return (
    <div className="flex gap-1" aria-label={`${n} sur ${goal}`}>
      {Array.from({ length: goal }, (_, i) => <Heart key={i} size={18} className={i < n ? "" : "opacity-25 grayscale"} />)}
    </div>
  );
}

function useFinish(onDone: () => void) {
  const r = useRef(onDone); r.current = onDone;
  return () => { sfx.win(); setTimeout(() => r.current(), 900); };
}

/* Niveau 1 — Pluie de Cœurs : glisser le personnage pour attraper les cœurs. */
const RAIN_GOAL = 8;
export function HeartRain({ look, onDone }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 50, items: [] as { id: number; x: number; y: number; bad: boolean }[], id: 0, spawn: 0, caught: 0, hurt: 0 });
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [, tick] = useState(0);
  const finish = useFinish(onDone);
  useEffect(() => {
    if (!started || done) return;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const g = s.current;
      g.hurt = Math.max(0, g.hurt - dt);
      g.spawn -= dt;
      if (g.spawn <= 0) { g.items.push({ id: g.id++, x: 8 + Math.random() * 84, y: -8, bad: g.id % 4 === 3 }); g.spawn = 0.7; }
      g.items = g.items.filter((it) => {
        it.y += 38 * dt;
        if (it.y > 78 && it.y < 92 && Math.abs(it.x - g.x) < 11) {
          if (it.bad) { if (g.hurt === 0) { g.hurt = 0.6; g.caught = Math.max(0, g.caught - 1); sfx.hit(); } }
          else { g.caught++; sfx.heart(); }
          return false;
        }
        return it.y < 105;
      });
      if (g.caught >= RAIN_GOAL) { setDone(true); finish(); return; }
      tick((v) => v + 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [started, done]);
  const move = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect(); if (!r) return;
    s.current.x = Math.max(6, Math.min(94, ((e.clientX - r.left) / r.width) * 100));
  };
  const g = s.current;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between"><span className="font-pixel text-sm">Pluie de Cœurs</span><Dots n={Math.min(g.caught, RAIN_GOAL)} goal={RAIN_GOAL} /></div>
      <div ref={box} onPointerDown={move} onPointerMove={move} className="scene-sky relative h-[300px] touch-none select-none overflow-hidden rounded-3xl">
        <div className="scene-stars absolute inset-0 opacity-60" />
        {g.items.map((it) => (
          <div key={it.id} className="absolute -translate-x-1/2 text-2xl leading-none" style={{ left: `${it.x}%`, top: `${it.y}%` }}>
            {it.bad ? "🌧️" : <Heart size={26} />}
          </div>
        ))}
        <div className={`absolute bottom-2 -translate-x-1/2 ${g.hurt > 0 ? "opacity-50" : ""}`} style={{ left: `${g.x}%` }}><Avatar look={look} size={52} /></div>
        {!started && <Intro title="Niveau 1 · Pluie de Cœurs" rule={`Fais glisser ton doigt pour attraper ${RAIN_GOAL} cœurs. Évite les nuages 🌧️`} onStart={() => setStarted(true)} />}
        {done && <Win />}
      </div>
    </div>
  );
}

/* Niveau 2 — Rythme & Étincelles : toucher les bulles quand l'anneau se referme. */
const BEAT_GOAL = 6;
const SPOTS = [[25, 30], [70, 25], [50, 55], [22, 72], [75, 70], [45, 25], [60, 80]];
export function Rhythm({ onDone }: Props) {
  const [started, setStarted] = useState(false);
  const [hits, setHits] = useState(0);
  const [k, setK] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const born = useRef(0);
  const finish = useFinish(onDone);
  const done = hits >= BEAT_GOAL;
  useEffect(() => {
    if (!started || done) return;
    born.current = performance.now();
    const t = setTimeout(() => { setMsg("Trop tard !"); setK((v) => v + 1); }, 1700);
    return () => clearTimeout(t);
  }, [started, k, done]);
  const tap = () => {
    const age = (performance.now() - born.current) / 1300; // ring closes at 1.3s
    if (age > 0.75 && age < 1.25) {
      const n = hits + 1; setHits(n); setMsg(age > 0.9 && age < 1.1 ? "Parfait ✨" : "Joli !"); sfx.heart();
      if (n >= BEAT_GOAL) finish(); else setK((v) => v + 1);
    } else { setMsg("Trop tôt…"); sfx.hit(); setK((v) => v + 1); }
  };
  const [x, y] = SPOTS[k % SPOTS.length]!;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between"><span className="font-pixel text-sm">Rythme & Étincelles</span><Dots n={hits} goal={BEAT_GOAL} /></div>
      <div className="scene-sky relative h-[300px] select-none overflow-hidden rounded-3xl">
        <div className="scene-stars absolute inset-0 opacity-60" />
        {started && !done && (
          <button key={k} onPointerDown={tap} aria-label="Toucher la bulle" className="absolute size-24 -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <span className="absolute inset-0 rounded-full border-4 border-primary/70" style={{ animation: "ring-close 1.3s linear forwards" }} />
            <span className="absolute inset-6 grid place-items-center rounded-full bg-card shadow-[var(--shadow-soft)]"><Heart size={26} /></span>
          </button>
        )}
        {msg && !done && <p key={`m${k}`} className="absolute inset-x-0 bottom-4 text-center font-pixel text-sm text-primary animate-pop">{msg}</p>}
        {!started && <Intro title="Niveau 2 · Rythme & Étincelles" rule={`Touche la bulle quand l'anneau se referme sur elle. ${BEAT_GOAL} réussites pour passer !`} onStart={() => setStarted(true)} />}
        {done && <Win />}
      </div>
    </div>
  );
}

/* Niveau 3 — Mémoire Express : retrouver les 3 paires. */
const ICONS = ["💌", "🌙", "🎵"];
export function MemoryMatch({ onDone }: Props) {
  const [cards] = useState(() => [...ICONS, ...ICONS].map((v, i) => ({ v, r: Math.random(), i })).sort((a, b) => a.r - b.r));
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [started, setStarted] = useState(false);
  const finish = useFinish(onDone);
  const done = found.length === ICONS.length;
  const flip = (idx: number) => {
    if (open.length === 2 || open.includes(idx) || found.includes(cards[idx]!.v)) return;
    sfx.click();
    const next = [...open, idx]; setOpen(next);
    if (next.length === 2) {
      const [a, b] = next.map((n) => cards[n]!.v);
      if (a === b) { const f = [...found, a!]; setTimeout(() => { setFound(f); setOpen([]); sfx.heart(); if (f.length === ICONS.length) finish(); }, 350); }
      else setTimeout(() => setOpen([]), 800);
    }
  };
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between"><span className="font-pixel text-sm">Mémoire Express</span><Dots n={found.length} goal={ICONS.length} /></div>
      <div className="scene-sky relative grid h-[300px] grid-cols-3 gap-3 overflow-hidden rounded-3xl p-4">
        {cards.map((c, idx) => {
          const shown = open.includes(idx) || found.includes(c.v);
          return (
            <button key={c.i} onClick={() => flip(idx)} aria-label={shown ? c.v : "Carte cachée"}
              className={`grid place-items-center rounded-2xl text-4xl shadow-[var(--shadow-soft)] transition-all duration-300 ${shown ? "bg-card" : "bg-primary/80"} ${found.includes(c.v) ? "scale-95 opacity-80" : ""}`}>
              {shown ? c.v : <Heart size={28} className="opacity-80" />}
            </button>
          );
        })}
        {!started && <Intro title="Niveau 3 · Mémoire Express" rule="Retourne les cartes et retrouve les 3 paires !" onStart={() => setStarted(true)} />}
        {done && <Win />}
      </div>
    </div>
  );
}

export const LEVELS = [HeartRain, Rhythm, MemoryMatch];
