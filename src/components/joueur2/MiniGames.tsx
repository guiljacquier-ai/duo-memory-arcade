import { useEffect, useRef, useState, type ComponentType, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { AvatarLook, GameConfig, MiniGameId } from "@/lib/joueur2";
import { MINI_GAMES } from "@/lib/joueur2";
import { sfx } from "@/lib/sfx";
import { Avatar, Heart } from "./Pixel";

export type MiniGameProps = { look: AvatarLook; config: GameConfig; onDone: (score: number) => void };

function Intro({ title, rule, onStart }: { title: string; rule: string; onStart: () => void }) {
  return (
    <div className="absolute inset-0 z-20 grid place-items-center bg-background/65 p-5 text-center backdrop-blur-sm">
      <div className="card-retro animate-pop p-5">
        <p className="font-pixel text-base text-primary">{title}</p>
        <p className="mt-2 text-sm">{rule}</p>
        <button onClick={() => { sfx.click(); onStart(); }} className="btn-retro mt-4 bg-primary px-6 py-3 text-sm text-primary-foreground">C’est parti !</button>
      </div>
    </div>
  );
}

function Win({ score }: { score: number }) {
  return (
    <div className="absolute inset-0 z-20 grid place-items-center bg-background/55 backdrop-blur-sm">
      <div className="card-retro animate-pop p-6 text-center font-pixel text-primary">
        <p className="text-2xl">Bravo ! 🌻</p>
        <p className="mt-2 text-sm">Réussite : {score} %</p>
      </div>
    </div>
  );
}

function GameShell({ game, progress, children }: { game: MiniGameId; progress: string; children: ReactNode }) {
  const meta = MINI_GAMES.find((item) => item.id === game)!;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-pixel text-sm">{meta.icon} {meta.title}</span>
        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-bold">{progress}</span>
      </div>
      {children}
    </div>
  );
}

function useFinish(onDone: (score: number) => void) {
  const callback = useRef(onDone);
  callback.current = onDone;
  return (score: number) => {
    const safeScore = Math.max(0, Math.min(100, Math.round(score)));
    sfx.win();
    setTimeout(() => callback.current(safeScore), 950);
  };
}

/* 1 — Choisir la cabane qui porte le bon signe avant l’arrivée des farceurs. */
const HOME_SIGNS = ["🌻", "🍎", "🌙", "🪵"];
export function HomeChase({ config, onDone }: MiniGameProps) {
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [danger, setDanger] = useState(0);
  const [done, setDone] = useState(false);
  const finish = useFinish(onDone);
  const target = round % HOME_SIGNS.length;
  const houseOrder = [0, 1, 2].map((offset) => HOME_SIGNS[(target + offset) % HOME_SIGNS.length]!);
  useEffect(() => {
    if (!started || done) return;
    const timer = window.setInterval(() => setDanger((value) => value + 1), 650);
    return () => window.clearInterval(timer);
  }, [started, done]);
  useEffect(() => {
    if (danger < 12 || done) return;
    setAttempts((value) => value + 1);
    setDanger(0);
    sfx.hit();
  }, [danger, done]);
  const pick = (sign: string) => {
    if (done) return;
    setAttempts((value) => value + 1);
    if (sign === HOME_SIGNS[target]) {
      const next = round + 1;
      setRound(next);
      setDanger(0);
      sfx.heart();
      if (next >= 4) {
        const score = Math.round((4 / (attempts + 1)) * 100);
        setDone(true);
        finish(score);
      }
    } else {
      setDanger((value) => Math.min(11, value + 3));
      sfx.hit();
    }
  };
  const score = Math.round((4 / Math.max(4, attempts)) * 100);
  return (
    <GameShell game="home" progress={`${Math.min(round, 4)}/4 refuges`}>
      <div className="scene-sky relative h-[320px] overflow-hidden rounded-3xl p-4">
        <div className="scene-stars absolute inset-0 opacity-35" />
        <p className="relative text-center text-sm font-bold">Entre dans la cabane {HOME_SIGNS[target]} avant les farceurs !</p>
        <div className="relative mt-6 grid grid-cols-3 gap-2">
          {houseOrder.map((sign, index) => (
            <button key={`${sign}-${index}`} onClick={() => pick(sign)} className="rounded-t-[3rem] rounded-b-2xl border border-border bg-card px-1 pb-3 pt-5 shadow-[var(--shadow-soft)] transition-transform active:scale-95">
              <span className="block text-4xl">🏡</span><span className="mt-1 block text-2xl">{sign}</span>
            </button>
          ))}
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
          <span className="text-3xl transition-transform" style={{ transform: `translateX(${danger * 2}px)` }}>🦊</span>
          <Avatar look={config.a2} size={48} />
          <span className="text-3xl" style={{ transform: `translateX(-${danger * 2}px)` }}>🦝</span>
        </div>
        {!started && <Intro title="Cache-cache Maison" rule="Choisis la cabane avec le bon symbole. 4 refuges à trouver avant que les petits farceurs n’arrivent !" onStart={() => setStarted(true)} />}
        {done && <Win score={score} />}
      </div>
    </GameShell>
  );
}

/* 2 — Grille tactile de 12 cartes et 6 paires. */
const PAIR_ICONS = ["🌻", "🍎", "🐔", "🌙", "🧺", "🎵"];
export function Pairs({ onDone }: MiniGameProps) {
  const [cards] = useState(() => [...PAIR_ICONS, ...PAIR_ICONS].map((value, index) => ({ value, index, random: Math.random() })).sort((a, b) => a.random - b.random));
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [started, setStarted] = useState(false);
  const finish = useFinish(onDone);
  const done = found.length === PAIR_ICONS.length;
  const score = Math.max(40, 100 - Math.max(0, moves - 6) * 5);
  const flip = (index: number) => {
    if (open.length === 2 || open.includes(index) || found.includes(cards[index]!.value)) return;
    sfx.click();
    const next = [...open, index];
    setOpen(next);
    if (next.length === 2) {
      setMoves((value) => value + 1);
      const [first, second] = next.map((item) => cards[item]!.value);
      if (first === second) {
        const nextFound = [...found, first!];
        setTimeout(() => {
          setFound(nextFound);
          setOpen([]);
          sfx.heart();
          if (nextFound.length === PAIR_ICONS.length) finish(Math.max(40, 100 - Math.max(0, moves + 1 - 6) * 5));
        }, 300);
      } else setTimeout(() => setOpen([]), 700);
    }
  };
  return (
    <GameShell game="pairs" progress={`${found.length}/6 paires`}>
      <div className="scene-sky relative h-[360px] overflow-hidden rounded-3xl p-3">
        <div className="grid h-full grid-cols-4 grid-rows-3 gap-2">
          {cards.map((card, index) => {
            const shown = open.includes(index) || found.includes(card.value);
            return (
              <button key={card.index} onClick={() => flip(index)} aria-label={shown ? card.value : `Carte cachée ${index + 1}`}
                className={`grid place-items-center rounded-2xl border border-border text-3xl shadow-[var(--shadow-soft)] transition-all ${shown ? "rotate-y-0 bg-card" : "bg-primary/75"} ${found.includes(card.value) ? "opacity-70" : ""}`}>
                {shown ? card.value : <Heart size={25} className="opacity-90" />}
              </button>
            );
          })}
        </div>
        {!started && <Intro title="Paires 4 × 3" rule="Retourne les 12 cartes et retrouve les 6 paires en faisant le moins d’essais possible." onStart={() => setStarted(true)} />}
        {done && <Win score={score} />}
      </div>
    </GameShell>
  );
}

/* 3 — Trois pistes, une note à frapper près de la ligne dorée. */
export function Rhythm({ onDone }: MiniGameProps) {
  const [started, setStarted] = useState(false);
  const [note, setNote] = useState({ lane: 0, born: 0, id: 0 });
  const [hits, setHits] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("");
  const [, setFrame] = useState(0);
  const finish = useFinish(onDone);
  const done = hits >= 8;
  const score = Math.round((hits / Math.max(8, attempts)) * 100);
  const nextNote = (id: number) => setNote({ lane: id % 3, born: performance.now(), id });
  useEffect(() => {
    if (!started || done) return;
    nextNote(note.id);
    const animation = window.setInterval(() => setFrame((value) => value + 1), 50);
    return () => window.clearInterval(animation);
    // A new note restarts the visual timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, note.id, done]);
  useEffect(() => {
    if (!started || done) return;
    const timer = window.setTimeout(() => {
      setAttempts((value) => value + 1);
      setMessage("La note s’en va…");
      sfx.hit();
      nextNote(note.id + 1);
    }, 1900);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, note.id, done]);
  const tap = (lane: number) => {
    if (!started || done) return;
    const age = (performance.now() - note.born) / 1000;
    setAttempts((value) => value + 1);
    if (lane === note.lane && age >= 1.05 && age <= 1.7) {
      const nextHits = hits + 1;
      setHits(nextHits);
      setMessage(age > 1.25 && age < 1.5 ? "Parfait !" : "Joli tempo !");
      sfx.heart();
      if (nextHits >= 8) finish(Math.round((nextHits / (attempts + 1)) * 100));
      else nextNote(note.id + 1);
    } else {
      setMessage(lane !== note.lane ? "Mauvaise piste" : "Écoute le tempo…");
      sfx.hit();
      nextNote(note.id + 1);
    }
  };
  const noteAge = Math.max(0, (performance.now() - note.born) / 1000);
  return (
    <GameShell game="rhythm" progress={`${hits}/8 notes`}>
      <div className="scene-sky relative h-[340px] overflow-hidden rounded-3xl p-3">
        <div className="relative mx-auto grid h-[260px] max-w-[270px] grid-cols-3 gap-2 rounded-2xl bg-background/35 p-2">
          {[0, 1, 2].map((lane) => <div key={lane} className="rounded-xl border-x border-border bg-card/20" />)}
          {started && !done && (
            <div className="pointer-events-none absolute left-2 right-2 top-2 h-[220px]">
              <span className="absolute text-3xl transition-[top] duration-75" style={{ left: `${note.lane * 33.33 + 10}%`, top: `${Math.min(190, noteAge * 135)}px` }}>🎵</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-2 bottom-[58px] h-1 rounded-full bg-accent" />
        </div>
        <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 gap-2">
          {["🥁", "🪕", "🎹"].map((icon, lane) => <button key={icon} onPointerDown={() => tap(lane)} className="btn-retro bg-card py-3 text-xl" aria-label={`Piste ${lane + 1}`}>{icon}</button>)}
        </div>
        {message && <p className="absolute inset-x-0 top-2 text-center text-xs font-bold">{message}</p>}
        {!started && <Intro title="Rythme du Ruisseau" rule="Touche la piste de la note quand elle arrive sur la ligne dorée. Réussis 8 notes !" onStart={() => setStarted(true)} />}
        {done && <Win score={score} />}
      </div>
    </GameShell>
  );
}

/* 4 — Répondre aux demandes des animaux avec le bon soin. */
const CARE = [{ icon: "🖐️", label: "Caresser" }, { icon: "🥕", label: "Nourrir" }, { icon: "🪮", label: "Brosser" }];
const ANIMALS = ["🐔", "🐮", "🐱", "🦊"];
export function Animals({ onDone }: MiniGameProps) {
  const [started, setStarted] = useState(false);
  const [happiness, setHappiness] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("Quel soin veux-tu offrir ?");
  const finish = useFinish(onDone);
  const done = happiness >= 6;
  const wanted = happiness % CARE.length;
  const score = Math.round((6 / Math.max(6, attempts)) * 100);
  const care = (index: number) => {
    if (done) return;
    setAttempts((value) => value + 1);
    if (index === wanted) {
      const next = happiness + 1;
      setHappiness(next);
      setMessage("Ça fait du bien !");
      sfx.heart();
      if (next >= 6) finish(Math.round((6 / (attempts + 1)) * 100));
    } else {
      setMessage("Essaie un autre soin, tout en douceur.");
      sfx.hit();
    }
  };
  return (
    <GameShell game="animals" progress={`${happiness}/6 bonheur`}>
      <div className="scene-sky relative h-[320px] overflow-hidden rounded-3xl p-4 text-center">
        <div className="mt-4 text-7xl animate-floaty">{ANIMALS[happiness % ANIMALS.length]}</div>
        <p className="mt-3 text-sm font-bold">{message}</p>
        <div className="mt-2 flex justify-center gap-1" aria-label={`${happiness} points de bonheur`}>
          {Array.from({ length: 6 }, (_, index) => <Heart key={index} size={20} className={index < happiness ? "" : "opacity-20 grayscale"} />)}
        </div>
        <div className="absolute inset-x-4 bottom-5 grid grid-cols-3 gap-2">
          {CARE.map((item, index) => <button key={item.label} onClick={() => care(index)} className={`btn-retro bg-card px-1 py-3 text-xs ${wanted === index ? "outline-2 outline-accent" : ""}`}><span className="block text-2xl">{item.icon}</span>{item.label}</button>)}
        </div>
        {!started && <Intro title="Soin des Animaux" rule="Caresse, nourris et brosse les petits pensionnaires. Le pictogramme entouré indique le soin attendu." onStart={() => setStarted(true)} />}
        {done && <Win score={score} />}
      </div>
    </GameShell>
  );
}

/* 5 — Trois questions, dont la question personnalisée du créateur. */
export function DuoQuiz({ config, onDone }: MiniGameProps) {
  const extra = config.mode === "love"
    ? [{ q: "Quel est le plus beau super-pouvoir du duo ?", c: ["Se comprendre", "Voler", "Gagner au loto"], a: 0 }, { q: "Où trouve-t-on les meilleurs souvenirs ?", c: ["Dans nos moments ensemble", "Dans un coffre fermé", "Dans un manuel"], a: 0 }]
    : config.mode === "friendship"
      ? [{ q: "Le meilleur ingrédient d’une belle amitié ?", c: ["La complicité", "Le silence", "La compétition"], a: 0 }, { q: "Que faire après une journée difficile ?", c: ["Appeler son ami", "Tout garder pour soi", "Abandonner le jeu"], a: 0 }]
      : [{ q: "Quel est le trésor d’une famille ?", c: ["Ses souvenirs", "Son grenier", "Ses clés"], a: 0 }, { q: "Quelle est la meilleure place à table ?", c: ["Celle près des siens", "Celle près de la porte", "Aucune"], a: 0 }];
  const questions = [{ q: config.quiz.question, c: config.quiz.choices, a: config.quiz.correct }, ...extra];
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const finish = useFinish(onDone);
  const done = index >= 3;
  const score = Math.round((correct / 3) * 100);
  const pick = (choice: number) => {
    if (picked !== null) return;
    setPicked(choice);
    const isCorrect = choice === questions[index]!.a;
    if (isCorrect) { setCorrect((value) => value + 1); sfx.heart(); } else sfx.hit();
    setTimeout(() => {
      const next = index + 1;
      setIndex(next);
      setPicked(null);
      if (next >= 3) finish(Math.round(((correct + (isCorrect ? 1 : 0)) / 3) * 100));
    }, 800);
  };
  return (
    <GameShell game="quiz" progress={`${Math.min(index + 1, 3)}/3 questions`}>
      <div className="scene-sky relative min-h-[340px] overflow-hidden rounded-3xl p-5">
        {index < 3 && <>
          <p className="font-pixel text-base leading-relaxed">{questions[index]!.q}</p>
          <div className="mt-5 grid gap-2">
            {questions[index]!.c.map((choice, choiceIndex) => <button key={choiceIndex} onClick={() => pick(choiceIndex)} disabled={picked !== null} className={`btn-retro px-4 py-3 text-left text-sm ${picked === choiceIndex ? "bg-accent" : "bg-card"}`}>{choice}</button>)}
          </div>
          {picked !== null && <p className="mt-4 text-center text-sm font-bold">{picked === questions[index]!.a ? "Bonne réponse 🌻" : "Pas tout à fait, on continue !"}</p>}
        </>}
        {!started && <Intro title="Quiz du Duo" rule="Trois questions sur votre complicité. Chaque bonne réponse améliore ton score !" onStart={() => setStarted(true)} />}
        {done && <Win score={score} />}
      </div>
    </GameShell>
  );
}

/* 6 — Glisser le panier pour récolter les bons objets et éviter les pièges. */
export function Harvest({ look, onDone }: MiniGameProps) {
  const box = useRef<HTMLDivElement>(null);
  const state = useRef({ x: 50, items: [] as { id: number; x: number; y: number; bad: boolean }[], id: 0, spawn: 0, caught: 0, traps: 0, missed: 0 });
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [finalScore, setFinalScore] = useState(100);
  const [, tick] = useState(0);
  const finish = useFinish(onDone);
  useEffect(() => {
    if (!started || done) return;
    let animation = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      const game = state.current;
      game.spawn -= delta;
      if (game.spawn <= 0) {
        game.items.push({ id: game.id++, x: 8 + Math.random() * 84, y: -8, bad: game.id % 5 === 0 });
        game.spawn = 0.62;
      }
      game.items = game.items.filter((item) => {
        item.y += 40 * delta;
        if (item.y > 77 && item.y < 93 && Math.abs(item.x - game.x) < 12) {
          if (item.bad) { game.traps++; sfx.hit(); } else { game.caught++; sfx.heart(); }
          return false;
        }
        if (item.y >= 105 && !item.bad) game.missed++;
        return item.y < 105;
      });
      if (game.caught >= 8) {
        const score = Math.max(25, 100 - game.traps * 15 - game.missed * 3);
        setFinalScore(score);
        setDone(true);
        finish(score);
        return;
      }
      tick((value) => value + 1);
      animation = requestAnimationFrame(loop);
    };
    animation = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animation);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, done]);
  const move = (event: ReactPointerEvent) => {
    const bounds = box.current?.getBoundingClientRect();
    if (!bounds) return;
    state.current.x = Math.max(7, Math.min(93, ((event.clientX - bounds.left) / bounds.width) * 100));
  };
  const game = state.current;
  return (
    <GameShell game="harvest" progress={`${Math.min(game.caught, 8)}/8 récoltes`}>
      <div ref={box} onPointerDown={move} onPointerMove={move} className="scene-sky relative h-[330px] touch-none select-none overflow-hidden rounded-3xl">
        <div className="scene-stars absolute inset-0 opacity-30" />
        {game.items.map((item) => <div key={item.id} className="absolute -translate-x-1/2 text-2xl" style={{ left: `${item.x}%`, top: `${item.y}%` }}>{item.bad ? "🕸️" : ["🍎", "🥕", "🌻"][item.id % 3]}</div>)}
        <div className="absolute bottom-2 -translate-x-1/2 text-center" style={{ left: `${game.x}%` }}><Avatar look={look} size={50} /><span className="-mt-2 block text-3xl">🧺</span></div>
        {!started && <Intro title="Chasse aux Trésors" rule="Glisse ton personnage pour récolter 8 fruits et fleurs. Évite les toiles d’araignée !" onStart={() => setStarted(true)} />}
        {done && <Win score={finalScore} />}
      </div>
    </GameShell>
  );
}

/* 7 — Petit labyrinthe ouvert, trois souvenirs à rejoindre case par case. */
const MAZE_ITEMS = [{ x: 3, y: 0, icon: "💌" }, { x: 1, y: 4, icon: "🌻" }, { x: 0, y: 0, icon: "🎵" }];
const ROCKS = new Set(["2,0", "2,1", "2,2", "2,3"]);
export function Maze({ look, onDone }: MiniGameProps) {
  const [started, setStarted] = useState(false);
  const [player, setPlayer] = useState({ x: 4, y: 0 });
  const [collected, setCollected] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const finish = useFinish(onDone);
  const done = collected.length === 3;
  const score = Math.max(45, 100 - Math.max(0, moves - 12) * 3);
  const move = (dx: number, dy: number) => {
    if (done) return;
    const x = Math.max(0, Math.min(4, player.x + dx));
    const y = Math.max(0, Math.min(4, player.y + dy));
    if (ROCKS.has(`${x},${y}`) || (x === player.x && y === player.y)) { sfx.hit(); return; }
    const nextMoves = moves + 1;
    setPlayer({ x, y });
    setMoves(nextMoves);
    sfx.click();
    const item = MAZE_ITEMS.find((entry) => entry.x === x && entry.y === y && !collected.includes(entry.icon));
    if (item) {
      const next = [...collected, item.icon];
      setCollected(next);
      sfx.heart();
      if (next.length === 3) finish(Math.max(45, 100 - Math.max(0, nextMoves - 12) * 3));
    }
  };
  return (
    <GameShell game="maze" progress={`${collected.length}/3 indices`}>
      <div className="scene-sky relative h-[380px] overflow-hidden rounded-3xl p-3">
        <div className="mx-auto grid aspect-square max-h-[275px] grid-cols-5 overflow-hidden rounded-2xl border border-border bg-card/35">
          {Array.from({ length: 25 }, (_, index) => {
            const x = index % 5;
            const y = Math.floor(index / 5);
            const item = MAZE_ITEMS.find((entry) => entry.x === x && entry.y === y && !collected.includes(entry.icon));
            return <div key={index} className="grid place-items-center border border-border/40 text-2xl">{ROCKS.has(`${x},${y}`) ? "🪨" : player.x === x && player.y === y ? <Avatar look={look} size={39} /> : item?.icon ?? ""}</div>;
          })}
        </div>
        <div className="absolute inset-x-0 bottom-3 grid grid-cols-3 gap-1 px-20">
          <span />
          <button onClick={() => move(0, -1)} className="btn-retro bg-card py-2" aria-label="Monter">↑</button><span />
          <button onClick={() => move(-1, 0)} className="btn-retro bg-card py-2" aria-label="Aller à gauche">←</button>
          <button onClick={() => move(0, 1)} className="btn-retro bg-card py-2" aria-label="Descendre">↓</button>
          <button onClick={() => move(1, 0)} className="btn-retro bg-card py-2" aria-label="Aller à droite">→</button>
        </div>
        {!started && <Intro title="Labyrinthe des Souvenirs" rule="Guide ton personnage avec les flèches. Ramasse les 3 indices en évitant les rochers." onStart={() => setStarted(true)} />}
        {done && <Win score={score} />}
      </div>
    </GameShell>
  );
}

/* 8 — Faire monter une bulle en passant dans les ouvertures des haies. */
const GATES = [{ y: 70, gap: 28 }, { y: 45, gap: 70 }, { y: 20, gap: 42 }];
export function Balance({ onDone }: MiniGameProps) {
  const box = useRef<HTMLDivElement>(null);
  const state = useRef({ x: 50, y: 88, hits: 0, cooldown: 0 });
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [finalScore, setFinalScore] = useState(100);
  const [, tick] = useState(0);
  const finish = useFinish(onDone);
  useEffect(() => {
    if (!started || done) return;
    let animation = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      const game = state.current;
      game.cooldown = Math.max(0, game.cooldown - delta);
      game.y -= 6.2 * delta;
      for (const gate of GATES) {
        if (Math.abs(game.y - gate.y) < 1.4 && Math.abs(game.x - gate.gap) > 17 && game.cooldown === 0) {
          game.hits++;
          game.cooldown = 1;
          game.y += 5;
          sfx.hit();
        }
      }
      if (game.y <= 7) {
        const score = Math.max(30, 100 - game.hits * 20);
        setFinalScore(score);
        setDone(true);
        finish(score);
        return;
      }
      tick((value) => value + 1);
      animation = requestAnimationFrame(loop);
    };
    animation = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animation);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, done]);
  const move = (event: ReactPointerEvent) => {
    const bounds = box.current?.getBoundingClientRect();
    if (!bounds) return;
    state.current.x = Math.max(7, Math.min(93, ((event.clientX - bounds.left) / bounds.width) * 100));
  };
  const game = state.current;
  return (
    <GameShell game="balance" progress={`${game.hits} accroc${game.hits > 1 ? "s" : ""}`}>
      <div ref={box} onPointerDown={move} onPointerMove={move} className="scene-sky relative h-[340px] touch-none overflow-hidden rounded-3xl">
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-4xl">🐦</span>
        {GATES.map((gate) => <div key={gate.y} className="absolute inset-x-0 h-5" style={{ top: `${gate.y}%` }}><div className="absolute left-0 top-0 h-full rounded-full bg-primary/55" style={{ width: `${Math.max(0, gate.gap - 17)}%` }} /><div className="absolute right-0 top-0 h-full rounded-full bg-primary/55" style={{ width: `${Math.max(0, 83 - gate.gap)}%` }} /></div>)}
        <div className="absolute -translate-x-1/2 -translate-y-1/2 text-4xl" style={{ left: `${game.x}%`, top: `${game.y}%` }}>🫧</div>
        {!started && <Intro title="Bulle d’Adresse" rule="Glisse horizontalement pour guider la bulle dans les ouvertures des haies, jusqu’au petit oiseau." onStart={() => setStarted(true)} />}
        {done && <Win score={finalScore} />}
      </div>
    </GameShell>
  );
}

/* 9 — Cibles lumineuses à toucher avant disparition. */
const STAR_SPOTS = [[20, 25], [70, 20], [45, 50], [18, 72], [75, 68], [52, 28], [32, 78], [80, 43]];
export function Stars({ onDone }: MiniGameProps) {
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [hits, setHits] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [visible, setVisible] = useState(true);
  const finish = useFinish(onDone);
  const done = hits >= 8;
  const score = Math.round((hits / Math.max(8, attempts)) * 100);
  useEffect(() => {
    if (!started || done || !visible) return;
    const timer = setTimeout(() => {
      setAttempts((value) => value + 1);
      setRound((value) => value + 1);
      setVisible(true);
      sfx.hit();
    }, 1400);
    return () => clearTimeout(timer);
  }, [started, round, visible, done]);
  const tap = () => {
    if (!visible || done) return;
    const nextHits = hits + 1;
    setHits(nextHits);
    setAttempts((value) => value + 1);
    setVisible(false);
    sfx.heart();
    if (nextHits >= 8) finish(Math.round((nextHits / (attempts + 1)) * 100));
    else setTimeout(() => { setRound((value) => value + 1); setVisible(true); }, 250);
  };
  const [x, y] = STAR_SPOTS[round % STAR_SPOTS.length]!;
  return (
    <GameShell game="stars" progress={`${hits}/8 lucioles`}>
      <div className="scene-sky relative h-[330px] overflow-hidden rounded-3xl">
        <div className="scene-stars absolute inset-0 opacity-60" />
        {started && visible && !done && <button onPointerDown={tap} aria-label="Attraper la luciole" className="absolute grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent/35 text-4xl animate-pop" style={{ left: `${x}%`, top: `${y}%` }}>⭐</button>}
        {!started && <Intro title="Attrape-Étoiles" rule="Touche 8 lucioles avant qu’elles ne disparaissent. La rapidité et la précision font ton score !" onStart={() => setStarted(true)} />}
        {done && <Win score={score} />}
      </div>
    </GameShell>
  );
}

export const GAME_COMPONENTS: Record<MiniGameId, ComponentType<MiniGameProps>> = {
  home: HomeChase,
  pairs: Pairs,
  rhythm: Rhythm,
  animals: Animals,
  quiz: DuoQuiz,
  harvest: Harvest,
  maze: Maze,
  balance: Balance,
  stars: Stars,
};
