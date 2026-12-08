import { useEffect, useRef, useState } from "react";
import type { AvatarLook } from "@/lib/joueur2";
import { sfx } from "@/lib/sfx";
import { Avatar, Heart } from "./Pixel";

type Item = { id: number; x: number; y: number; kind: "heart" | "alarm" | "rain" };
const W = 340, PX = 50, PW = 40, SPEED = 175, GOAL = 5;
const PATTERN: Item["kind"][] = ["heart", "alarm", "heart", "rain", "heart", "heart", "alarm", "heart", "rain", "heart"];

export function Runner({ look, level, onDone }: { look: AvatarLook; level: number; onDone: () => void }) {
  const s = useRef({ y: 0, vy: 0, items: [] as Item[], t: 0, spawn: 0.4, n: level, hearts: 0, hurt: 0, id: 0, done: false, started: false });
  const [, tick] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const g = s.current;
      if (g.started && !g.done) {
        g.t += dt;
        g.vy -= 1500 * dt;
        g.y += g.vy * dt;
        if (g.y <= 0) { g.y = 0; g.vy = 0; }
        g.hurt = Math.max(0, g.hurt - dt);
        g.spawn -= dt;
        if (g.spawn <= 0) {
          const kind = PATTERN[g.n % PATTERN.length] ?? "heart";
          const high = kind === "heart" && g.n % 3 === 0;
          g.items.push({ id: g.id++, x: W + 10, y: high ? 85 : 4, kind });
          g.n++;
          g.spawn = 0.62 + (g.n % 2) * 0.18;
        }
        const keep: Item[] = [];
        for (const it of g.items) {
          it.x -= SPEED * dt;
          const hit = it.x < PX + PW - 8 && it.x + 26 > PX + 8 && it.y < g.y + 40 - 6 && it.y + 26 > g.y + 4;
          if (hit && it.kind === "heart") { g.hearts++; sfx.heart(); continue; }
          if (hit && g.hurt === 0) { g.hurt = 0.7; g.hearts = Math.max(0, g.hearts - 1); sfx.hit(); continue; }
          if (it.x > -40) keep.push(it);
        }
        g.items = keep;
        if (g.hearts >= GOAL) { g.done = true; setTimeout(() => doneRef.current(), 700); }
      }
      tick((v) => v + 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const jump = () => {
    const g = s.current;
    if (!g.started) { g.started = true; sfx.click(); return; }
    if (g.y === 0 && !g.done) { g.vy = 620; sfx.jump(); }
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.code === "Space" || e.code === "ArrowUp") { e.preventDefault(); jump(); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const g = s.current;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-pixel text-[10px]">NIVEAU {level + 1}</span>
        <div className="flex gap-1" aria-label={`${g.hearts} cœurs sur ${GOAL}`}>
          {Array.from({ length: GOAL }, (_, i) => <Heart key={i} size={20} className={i < g.hearts ? "" : "opacity-25 grayscale"} />)}
        </div>
      </div>
      <div role="button" tabIndex={0} aria-label="Toucher pour sauter" onPointerDown={jump}
        className="scene-sky relative h-[240px] w-full touch-none select-none overflow-hidden border-3 border-ink">
        <div className="scene-stars absolute inset-0" style={{ backgroundPositionX: `${-g.t * 20}px, ${-g.t * 35}px` }} />
        <div className="scene-ground absolute inset-x-0 bottom-0 h-[40px]" />
        {g.items.map((it) => (
          <div key={it.id} className="absolute text-[24px] leading-none" style={{ left: it.x, bottom: 40 + it.y, width: 26, height: 26 }}>
            {it.kind === "heart" ? <Heart size={26} className="animate-floaty" /> : it.kind === "alarm" ? "⏰" : "🌧️"}
          </div>
        ))}
        <div className={`absolute ${g.hurt > 0 ? "animate-blink" : ""}`} style={{ left: PX, bottom: 40 + g.y }}>
          <Avatar look={look} size={PW} />
        </div>
        {!g.started && (
          <div className="absolute inset-0 grid place-items-center bg-ink/55 p-6 text-center">
            <div className="card-retro animate-pop p-4">
              <p className="font-pixel text-[10px] leading-relaxed">Touche l'écran pour sauter !</p>
              <p className="mt-2 text-sm">Attrape 5 cœurs, évite les réveils ⏰ et la pluie 🌧️</p>
              <p className="mt-3 font-pixel text-[9px] text-primary animate-blink">TOUCHE POUR COMMENCER</p>
            </div>
          </div>
        )}
        {g.done && <div className="absolute inset-0 grid place-items-center font-pixel text-lg text-accent animate-pop">BRAVO !</div>}
      </div>
    </div>
  );
}
