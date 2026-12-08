import { useMemo, useState } from "react";
import type { GameConfig } from "@/lib/joueur2";
import { sfx } from "@/lib/sfx";
import { downloadSouvenirCard } from "@/lib/souvenir-card";
import { Avatar, Boss, Chest, Heart } from "./Pixel";
import { Runner } from "./Runner";
import { Typewriter } from "./Typewriter";

type Phase = { k: "title" } | { k: "run"; i: number } | { k: "chest"; i: number } | { k: "memory"; i: number } | { k: "boss" } | { k: "final" };

export function Game({ config, onEdit }: { config: GameConfig; onEdit: () => void }) {
  const [phase, setPhase] = useState<Phase>({ k: "title" });
  const p1 = config.p1 || "Joueur 1";
  const p2 = config.p2 || "Joueur 2";
  const memories = config.memories.filter((m) => m.title.trim() || m.text.trim());
  const afterMemory = (i: number) => setPhase(i + 1 < memories.length ? { k: "run", i: i + 1 } : { k: "boss" });

  return (
    <div className={`scene-${config.theme} space-y-4`}>
      {phase.k === "title" && (
        <div className="scene-sky relative overflow-hidden border-3 border-ink px-4 pb-8 pt-10 text-center shadow-[5px_5px_0_var(--ink)]">
          <div className="scene-stars absolute inset-0 opacity-70" />
          <div className="relative">
            <p className="font-pixel text-[10px] text-accent">★ JOUEUR 2 PRÉSENTE ★</p>
            <h1 className="mt-4 font-pixel text-xl leading-relaxed text-primary-foreground [text-shadow:3px_3px_0_var(--ink)]">
              {p1} & {p2}
            </h1>
            <p className="font-pixel text-xs text-accent [text-shadow:2px_2px_0_var(--ink)]">L'Aventure</p>
            <div className="mt-8 flex items-end justify-center gap-4">
              <Avatar look={config.a1} size={88} className="animate-hop" />
              <Heart size={32} className="mb-10 animate-floaty" />
              <Avatar look={config.a2} size={88} className="animate-hop [animation-delay:0.35s]" />
            </div>
            <div className="scene-ground -mx-4 mt-0 h-6" />
            <button onClick={() => { sfx.win(); setPhase(memories.length ? { k: "run", i: 0 } : { k: "boss" }); }}
              className="btn-retro mt-8 bg-primary px-6 py-4 text-sm text-primary-foreground">
              <span className="animate-blink">PRESS START</span>
            </button>
            <p className="mt-4 text-xs text-primary-foreground/80">{memories.length} souvenirs + 1 boss à vaincre</p>
          </div>
        </div>
      )}

      {phase.k === "run" && (
        <div className="card-retro p-3">
          <Runner key={phase.i} look={config.a2} level={phase.i} onDone={() => setPhase({ k: "chest", i: phase.i })} />
          <p className="mt-3 text-center text-sm">À toi de jouer, <b>{p2}</b> !</p>
        </div>
      )}

      {phase.k === "chest" && (
        <div className="card-retro animate-pop p-6 text-center">
          <p className="font-pixel text-[10px] leading-relaxed">Un coffre apparaît…</p>
          <button aria-label="Ouvrir le coffre" onClick={() => { sfx.chest(); setPhase({ k: "memory", i: phase.i }); }} className="mx-auto mt-4 block animate-shake">
            <Chest open={false} size={140} />
          </button>
          <p className="mt-2 font-pixel text-[9px] text-primary animate-blink">TOUCHE POUR L'OUVRIR</p>
        </div>
      )}

      {phase.k === "memory" && <MemoryCard key={phase.i} index={phase.i} memory={memories[phase.i]} total={memories.length} onNext={() => { sfx.click(); afterMemory(phase.i); }} />}

      {phase.k === "boss" && <BossFight config={config} onWin={() => setPhase({ k: "final" })} />}

      {phase.k === "final" && <Final config={config} onReplay={() => setPhase({ k: "title" })} onEdit={onEdit} />}
    </div>
  );
}

function MemoryCard({ index, memory, total, onNext }: { index: number; memory: GameConfig["memories"][number] | undefined; total: number; onNext: () => void }) {
  const [typed, setTyped] = useState(false);
  if (!memory) return null;
  return (
    <div className="space-y-4">
      <div className="flex justify-center"><Chest open size={72} /></div>
      <div className="mx-auto w-64 rotate-[-2deg] border-3 border-ink bg-primary-foreground p-3 pb-4 shadow-[5px_5px_0_var(--ink)] animate-pop">
        {memory.photo ? (
          <img src={memory.photo} alt={memory.title} className="aspect-square w-full border-2 border-ink object-cover" />
        ) : (
          <div className="scene-sky grid aspect-square w-full place-items-center border-2 border-ink"><Heart size={80} className="animate-floaty" /></div>
        )}
        <p className="mt-3 text-center font-pixel text-[9px] leading-relaxed text-card-foreground">{memory.title}</p>
      </div>
      <div className="card-retro p-4">
        <p className="mb-2 font-pixel text-[9px] text-primary">SOUVENIR {index + 1}/{total}</p>
        <Typewriter text={memory.text} onDone={() => setTyped(true)} />
        <button onClick={onNext} className={`btn-retro mt-3 w-full bg-accent py-3 text-[10px] text-accent-foreground ${typed ? "" : "opacity-60"}`}>
          {index + 1 < total ? "Niveau suivant ▶" : "Affronter le boss ▶"}
        </button>
      </div>
    </div>
  );
}

function BossFight({ config, onWin }: { config: GameConfig; onWin: () => void }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const right = answer === config.quiz.correct;
  const pick = (i: number) => {
    setAnswer(i);
    if (i === config.quiz.correct) sfx.win(); else sfx.hit();
  };
  return (
    <div className="space-y-4">
      <div className="scene-sky relative grid place-items-center overflow-hidden border-3 border-ink py-6 shadow-[5px_5px_0_var(--ink)]">
        <div className="scene-stars absolute inset-0" />
        <p className="relative font-pixel text-[10px] text-accent [text-shadow:2px_2px_0_var(--ink)]">NIVEAU FINAL</p>
        <div className={`relative mt-3 ${answer === null ? "animate-floaty" : right ? "animate-shake opacity-60" : "animate-hop"}`}>
          <Boss size={130} hurt={right} />
        </div>
        <p className="relative mt-2 font-pixel text-[9px] text-primary-foreground">BOSS DU SOUVENIR</p>
        <div className="relative mt-2 h-3 w-40 border-2 border-ink bg-ink">
          <div className="h-full bg-destructive transition-all duration-700" style={{ width: right ? "0%" : "100%" }} />
        </div>
      </div>
      <div className="card-retro p-4">
        {answer === null ? (
          <>
            <Typewriter text={config.quiz.question} onDone={() => setReady(true)} />
            <div className="mt-3 grid gap-2">
              {config.quiz.choices.map((c, i) => (
                <button key={i} disabled={!ready} onClick={() => pick(i)} className="btn-retro bg-card px-3 py-3 text-left font-sans text-sm font-bold">
                  {["A", "B", "C"][i]}. {c}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="animate-pop">
            <p className={`font-pixel text-[10px] ${right ? "text-success" : "text-destructive"}`}>{right ? "BONNE RÉPONSE !" : "AÏE AÏE AÏE…"}</p>
            <p className="mt-2">{right ? config.quiz.good : config.quiz.bad}</p>
            {right ? (
              <button onClick={() => { sfx.win(); onWin(); }} className="btn-retro mt-4 w-full bg-primary py-3 text-[10px] text-primary-foreground">Récupérer la récompense ▶</button>
            ) : (
              <button onClick={() => { sfx.click(); setAnswer(null); }} className="btn-retro mt-4 w-full bg-accent py-3 text-[10px] text-accent-foreground">↻ Réessayer</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Final({ config, onReplay, onEdit }: { config: GameConfig; onReplay: () => void; onEdit: () => void }) {
  const [busy, setBusy] = useState(false);
  const pieces = useMemo(
    () => Array.from({ length: 40 }, (_, i) => ({ left: (i * 37) % 100, delay: (i % 10) * 0.25, dur: 2.5 + (i % 5) * 0.5, c: ["bg-primary", "bg-accent", "bg-secondary", "bg-success"][i % 4] })),
    [],
  );
  return (
    <div className="relative space-y-4">
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden" aria-hidden>
        {pieces.map((p, i) => (
          <span key={i} className={`absolute top-0 size-2.5 ${p.c}`}
            style={{ left: `${p.left}%`, animation: `confetti ${p.dur}s linear ${p.delay}s infinite` }} />
        ))}
      </div>
      <div className="card-retro animate-pop p-5 text-center">
        <p className="font-pixel text-sm leading-relaxed text-primary">VICTOIRE !</p>
        <div className="mt-3 flex justify-center gap-2">
          <Avatar look={config.a1} size={64} className="animate-hop" />
          <Avatar look={config.a2} size={64} className="animate-hop [animation-delay:0.3s]" />
        </div>
        <div className="mt-4 border-3 border-dashed border-ink bg-primary-foreground p-4 text-left">
          <p className="font-pixel text-[9px] text-muted-foreground">Un message pour toi 💌</p>
          <p className="mt-2 whitespace-pre-line leading-relaxed">{config.finalMessage}</p>
          <p className="mt-2 text-right font-bold">— {config.p1}</p>
        </div>
        <div className="btn-retro mt-4 bg-accent p-4 text-accent-foreground">
          <p className="text-[9px]">🏆 RÉCOMPENSE DÉBLOQUÉE</p>
          <p className="mt-2 font-sans text-lg font-extrabold">{config.reward}</p>
        </div>
      </div>
      <button disabled={busy} onClick={async () => { sfx.click(); setBusy(true); try { await downloadSouvenirCard(config); } finally { setBusy(false); } }}
        className="btn-retro relative z-20 w-full bg-primary py-4 text-[10px] text-primary-foreground">
        {busy ? "Création…" : "⬇ Télécharger notre carte souvenir"}
      </button>
      <div className="relative z-20 flex gap-3">
        <button onClick={() => { sfx.click(); onReplay(); }} className="btn-retro flex-1 bg-card py-3 text-[9px] text-card-foreground">↻ Rejouer</button>
        <button onClick={() => { sfx.click(); onEdit(); }} className="btn-retro flex-1 bg-secondary py-3 text-[9px] text-secondary-foreground">✎ Modifier</button>
      </div>
    </div>
  );
}
