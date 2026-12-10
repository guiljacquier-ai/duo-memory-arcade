import { useMemo, useState } from "react";
import { BOSSES, calculateAttack, MINI_GAMES, type GameConfig } from "@/lib/joueur2";
import { sfx } from "@/lib/sfx";
import { downloadSouvenirCard } from "@/lib/souvenir-card";
import { Avatar, Chest, Heart } from "./Pixel";
import { GAME_COMPONENTS } from "./MiniGames";
import { BossArena, DuoGate } from "./BossArena";
import { Typewriter } from "./Typewriter";

type Phase = { k: "title" } | { k: "run"; i: number } | { k: "chest"; i: number } | { k: "memory"; i: number } | { k: "quiz" } | { k: "boss" } | { k: "final" };

export function Game({ config, onEdit }: { config: GameConfig; onEdit: () => void }) {
  const [phase, setPhase] = useState<Phase>({ k: "title" });
  const [scores, setScores] = useState<number[]>([]);
  const p1 = config.p1 || "Joueur 1";
  const p2 = config.p2 || "Joueur 2";
  const memories = config.memories.filter((memory) => memory.title.trim() || memory.text.trim());
  const afterMemory = (index: number) => {
    if (index + 1 < memories.length) setPhase({ k: "run", i: index + 1 });
    else setPhase(config.selectedGames.includes("quiz") ? { k: "boss" } : { k: "quiz" });
  };
  const gameId = phase.k === "run" ? config.selectedGames[phase.i] : undefined;
  const ActiveGame = gameId ? GAME_COMPONENTS[gameId] : null;
  const gameMeta = gameId ? MINI_GAMES.find((game) => game.id === gameId) : undefined;

  return (
    <div className={`scene-${config.theme} space-y-4`}>
      {phase.k === "title" && (
        <div className="scene-sky relative overflow-hidden rounded-3xl border border-border px-4 pb-8 pt-10 text-center shadow-[var(--shadow-soft)]">
          <div className="scene-stars absolute inset-0 opacity-45" />
          <div className="relative">
            <p className="font-pixel text-sm text-primary">🌻 JOUEUR 2 PRÉSENTE 🌻</p>
            <h1 className="mt-4 font-pixel text-2xl leading-relaxed text-foreground">{p1} & {p2}</h1>
            <p className="font-pixel text-sm text-secondary-foreground">Une aventure à cultiver ensemble</p>
            <div className="mt-8 flex items-end justify-center gap-4">
              <Avatar look={config.a1} size={88} className="animate-hop" />
              <Heart size={32} className="mb-10 animate-floaty" />
              <Avatar look={config.a2} size={88} className="animate-hop [animation-delay:0.35s]" />
            </div>
            <button onClick={() => { sfx.win(); setPhase(memories.length ? { k: "run", i: 0 } : { k: "boss" }); }} className="btn-retro mt-8 bg-primary px-7 py-4 text-sm text-primary-foreground">
              <span>Commencer notre aventure</span>
            </button>
            <p className="mt-4 text-xs text-foreground/70">3 mini-jeux au choix + {BOSSES.find((boss) => boss.id === config.boss)?.icon} le boss final</p>
          </div>
        </div>
      )}

      {phase.k === "run" && ActiveGame && (
        <div className="card-retro p-3">
          <ActiveGame key={phase.i} look={config.a2} config={config} onDone={(score) => {
            setScores((current) => { const next = [...current]; next[phase.i] = score; return next; });
            setPhase({ k: "chest", i: phase.i });
          }} />
          <p className="mt-3 text-center text-sm">À toi de jouer, <b>{p2}</b> ! Ton score renforcera ton attaque.</p>
        </div>
      )}

      {phase.k === "chest" && (
        <div className="card-retro animate-pop p-6 text-center">
          <p className="font-pixel text-sm leading-relaxed">Un coffre de souvenirs apparaît…</p>
          {scores[phase.i] !== undefined && <p className="mt-2 inline-block rounded-full bg-accent/55 px-3 py-1 text-xs font-bold">{gameMeta?.icon} Réussite : {scores[phase.i]} %</p>}
          <button aria-label="Ouvrir le coffre" onClick={() => { sfx.chest(); setPhase({ k: "memory", i: phase.i }); }} className="mx-auto mt-4 block animate-shake"><Chest open={false} size={140} /></button>
          <p className="mt-2 font-pixel text-xs text-primary animate-blink">TOUCHE POUR L’OUVRIR</p>
        </div>
      )}

      {phase.k === "memory" && <MemoryCard key={phase.i} index={phase.i} memory={memories[phase.i]} total={memories.length} onNext={() => { sfx.click(); afterMemory(phase.i); }} />}
      {phase.k === "quiz" && <DuoGate config={config} onWin={() => setPhase({ k: "boss" })} />}
      {phase.k === "boss" && <BossArena config={config} scores={scores} onWin={() => setPhase({ k: "final" })} />}
      {phase.k === "final" && <Final config={config} scores={scores} onReplay={() => { setScores([]); setPhase({ k: "title" }); }} onEdit={onEdit} />}
    </div>
  );
}

function MemoryCard({ index, memory, total, onNext }: { index: number; memory: GameConfig["memories"][number] | undefined; total: number; onNext: () => void }) {
  const [typed, setTyped] = useState(false);
  if (!memory) return null;
  return (
    <div className="space-y-4">
      <div className="flex justify-center"><Chest open size={72} /></div>
      <div className="mx-auto w-64 rotate-[-2deg] rounded-3xl border border-border bg-card p-3 pb-4 shadow-[var(--shadow-soft)] animate-pop">
        {memory.photo ? <img src={memory.photo} alt={memory.title} className="aspect-square w-full rounded-2xl border border-border object-cover" /> : <div className="scene-sky grid aspect-square w-full place-items-center rounded-2xl border border-border"><Heart size={80} className="animate-floaty" /></div>}
        <p className="mt-3 text-center font-pixel text-sm leading-relaxed text-card-foreground">{memory.title}</p>
      </div>
      <div className="card-retro p-4">
        <p className="mb-2 font-pixel text-xs text-primary">SOUVENIR {index + 1}/{total}</p>
        <Typewriter text={memory.text} onDone={() => setTyped(true)} />
        <button onClick={onNext} className={`btn-retro mt-3 w-full bg-accent py-3 text-sm text-accent-foreground ${typed ? "" : "opacity-60"}`}>{index + 1 < total ? "Souvenir suivant ▶" : "Préparer le boss ▶"}</button>
      </div>
    </div>
  );
}

function Final({ config, scores, onReplay, onEdit }: { config: GameConfig; scores: number[]; onReplay: () => void; onEdit: () => void }) {
  const [busy, setBusy] = useState(false);
  const attack = calculateAttack(scores);
  const pieces = useMemo(() => Array.from({ length: 32 }, (_, index) => ({ left: (index * 37) % 100, delay: (index % 10) * 0.25, duration: 2.5 + (index % 5) * 0.5, color: ["bg-primary", "bg-accent", "bg-secondary", "bg-success"][index % 4] })), []);
  return (
    <div className="relative space-y-4">
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden" aria-hidden>
        {pieces.map((piece, index) => <span key={index} className={`absolute top-0 size-2.5 rounded-full ${piece.color}`} style={{ left: `${piece.left}%`, animation: `confetti ${piece.duration}s linear ${piece.delay}s infinite` }} />)}
      </div>
      <div className="card-retro animate-pop p-5 text-center">
        <p className="font-pixel text-lg leading-relaxed text-primary">VICTOIRE ! 🌻</p>
        <div className="mt-3 flex justify-center gap-2"><Avatar look={config.a1} size={64} className="animate-hop" /><Avatar look={config.a2} size={64} className="animate-hop [animation-delay:0.3s]" /></div>
        <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-2xl bg-muted p-3 text-xs">
          {scores.map((score, index) => <div key={index}><p className="text-muted-foreground">Jeu {index + 1}</p><p className="font-bold">{score} %</p></div>)}
          <div><p className="text-muted-foreground">ATK</p><p className="font-bold text-primary">{attack.atk}</p></div>
        </div>
        <div className="mt-4 rounded-2xl border border-dashed border-primary/35 bg-card p-4 text-left">
          <p className="font-pixel text-xs text-muted-foreground">Un message pour toi 💌</p>
          <p className="mt-2 whitespace-pre-line leading-relaxed">{config.finalMessage}</p>
          <p className="mt-2 text-right font-bold">— {config.p1}</p>
        </div>
        <div className="btn-retro mt-4 bg-accent p-4 text-accent-foreground"><p className="text-xs">🏆 RÉCOMPENSE DÉBLOQUÉE</p><p className="mt-2 font-sans text-lg font-extrabold">{config.reward}</p></div>
      </div>
      <button disabled={busy} onClick={async () => { sfx.click(); setBusy(true); try { await downloadSouvenirCard(config, scores); } finally { setBusy(false); } }} className="btn-retro relative z-20 w-full bg-primary py-4 text-sm text-primary-foreground">{busy ? "Création…" : "⬇ Télécharger notre carte souvenir"}</button>
      <div className="relative z-20 flex gap-3">
        <button onClick={() => { sfx.click(); onReplay(); }} className="btn-retro flex-1 bg-card py-3 text-xs text-card-foreground">↻ Rejouer</button>
        <button onClick={() => { sfx.click(); onEdit(); }} className="btn-retro flex-1 bg-secondary py-3 text-xs text-secondary-foreground">✎ Modifier</button>
      </div>
    </div>
  );
}
