import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { BOSSES, calculateAttack, type GameConfig } from "@/lib/joueur2";
import { sfx } from "@/lib/sfx";
import { Avatar, Boss, Heart } from "./Pixel";
import { Typewriter } from "./Typewriter";

type Hazard = { id: number; x: number; y: number; vx: number; vy: number };
type Stage = "briefing" | "fight" | "won" | "lost";

export function DuoGate({ config, onWin }: { config: GameConfig; onWin: () => void }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const right = answer === config.quiz.correct;
  return (
    <div className="card-retro animate-pop p-5">
      <p className="font-pixel text-sm text-primary">💬 Le mot de passe du duo</p>
      <div className="mt-3"><Typewriter text={config.quiz.question} onDone={() => setReady(true)} /></div>
      {answer === null ? (
        <div className="mt-3 grid gap-2">
          {config.quiz.choices.map((choice, index) => (
            <button key={index} disabled={!ready} onClick={() => { setAnswer(index); if (index === config.quiz.correct) sfx.win(); else sfx.hit(); }} className="btn-retro bg-card px-4 py-3 text-left font-sans text-sm font-bold">
              {["A", "B", "C"][index]}. {choice}
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-4 animate-pop">
          <p className={`font-pixel text-sm ${right ? "text-success" : "text-destructive"}`}>{right ? "Bonne réponse !" : "Presque…"}</p>
          <p className="mt-2 text-sm leading-relaxed">{right ? config.quiz.good : config.quiz.bad}</p>
          {right ? <button onClick={onWin} className="btn-retro mt-4 w-full bg-primary py-3 text-sm text-primary-foreground">Voir notre puissance ▶</button> : <button onClick={() => setAnswer(null)} className="btn-retro mt-4 w-full bg-accent py-3 text-sm text-accent-foreground">↻ Réessayer</button>}
        </div>
      )}
    </div>
  );
}

export function BossArena({ config, scores, onWin }: { config: GameConfig; scores: number[]; onWin: () => void }) {
  const [stage, setStage] = useState<Stage>("briefing");
  const [bossHp, setBossHp] = useState(120);
  const [hearts, setHearts] = useState(3);
  const [critical, setCritical] = useState(false);
  const [warning, setWarning] = useState("Observe le rythme du boss");
  const [attackReady, setAttackReady] = useState(true);
  const [, tick] = useState(0);
  const arena = useRef<HTMLDivElement>(null);
  const playerX = useRef(50);
  const playerY = useRef(80);
  const heartsRef = useRef(3);
  const bossHpRef = useRef(120);
  const hazards = useRef<Hazard[]>([]);
  const spawn = useRef(0);
  const hazardId = useRef(0);
  const hurtCooldown = useRef(0);
  const attack = calculateAttack(scores);
  const meta = BOSSES.find((boss) => boss.id === config.boss)!;

  useEffect(() => {
    if (stage !== "fight") return;
    let animation = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      spawn.current -= delta;
      hurtCooldown.current = Math.max(0, hurtCooldown.current - delta);
      if (spawn.current <= 0) {
        const id = hazardId.current++;
        if (config.boss === "elephant") {
          const fromLeft = id % 2 === 0;
          hazards.current.push({ id, x: fromLeft ? -8 : 108, y: 78, vx: fromLeft ? 56 : -56, vy: 0 });
          setWarning("🐘 Charge ! Glisse hors de sa trajectoire");
          spawn.current = 1.65;
        } else {
          const positions = id % 4 === 3 ? [15, 50, 85] : [12 + ((id * 37) % 76)];
          for (const [offset, x] of positions.entries()) hazards.current.push({ id: id * 10 + offset, x, y: 20, vx: 0, vy: 43 });
          setWarning(id % 4 === 3 ? "💧 Salve de larmes : trouve une ouverture" : "Une larme arrive…");
          spawn.current = 1.05;
        }
      }
      hazards.current = hazards.current.filter((hazard) => {
        hazard.x += hazard.vx * delta;
        hazard.y += hazard.vy * delta;
        const collides = Math.abs(hazard.x - playerX.current) < 9 && Math.abs(hazard.y - playerY.current) < 8;
        if (collides && hurtCooldown.current === 0 && heartsRef.current > 0) {
          hurtCooldown.current = 1;
          heartsRef.current--;
          setHearts(heartsRef.current);
          sfx.hit();
          if (heartsRef.current <= 0) setStage("lost");
          return false;
        }
        return hazard.x > -15 && hazard.x < 115 && hazard.y < 110;
      });
      tick((value) => value + 1);
      animation = requestAnimationFrame(loop);
    };
    animation = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animation);
  }, [stage, config.boss]);

  const move = (event: ReactPointerEvent) => {
    const bounds = arena.current?.getBoundingClientRect();
    if (!bounds || stage !== "fight") return;
    playerX.current = Math.max(8, Math.min(92, ((event.clientX - bounds.left) / bounds.width) * 100));
    playerY.current = Math.max(48, Math.min(85, ((event.clientY - bounds.top) / bounds.height) * 100));
  };

  const strike = () => {
    if (stage !== "fight" || !attackReady) return;
    const isCritical = Math.random() * 100 < attack.criticalChance;
    const damage = attack.atk * (isCritical ? 2 : 1);
    const next = Math.max(0, bossHpRef.current - damage);
    bossHpRef.current = next;
    setBossHp(next);
    setCritical(isCritical);
    setAttackReady(false);
    setWarning(isCritical ? `Coup critique de duo ! −${damage} PV` : `Attaque complice ! −${damage} PV`);
    sfx.jump();
    setTimeout(() => { setCritical(false); setAttackReady(true); }, 480);
    if (next <= 0) {
      setStage("won");
      sfx.win();
      setTimeout(onWin, 1200);
    }
  };

  const retry = () => {
    hazards.current = [];
    heartsRef.current = 3;
    bossHpRef.current = 120;
    playerX.current = 50;
    playerY.current = 80;
    spawn.current = 0;
    hurtCooldown.current = 0;
    setHearts(3);
    setBossHp(120);
    setAttackReady(true);
    setWarning("Cette fois, vous êtes prêts !");
    setStage("fight");
  };

  if (stage === "briefing") {
    return (
      <div className="space-y-4">
        <div className="card-retro animate-pop p-5 text-center">
          <p className="font-pixel text-sm text-primary">🌾 Bilan des 3 mini-jeux</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {scores.map((score, index) => <div key={index} className="rounded-2xl bg-muted p-3"><p className="text-xs text-muted-foreground">Jeu {index + 1}</p><p className="mt-1 font-pixel text-lg">{score} %</p></div>)}
          </div>
          <div className="mt-4 rounded-2xl border border-border bg-accent/45 p-4">
            <p className="text-sm font-bold">Moyenne {attack.average} % → ATK {attack.atk}</p>
            <p className="mt-1 text-xs">Critiques : {attack.criticalChance} % · Bonus : {attack.bonus}</p>
            <p className="mt-2 text-xs text-muted-foreground">ATK = 10 + 30 % de ta moyenne. Un coup critique double les dégâts.</p>
          </div>
        </div>
        <button onClick={() => { sfx.chest(); setStage("fight"); }} className="btn-retro w-full bg-primary py-4 text-sm text-primary-foreground">{meta.icon} Affronter {meta.title}</button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="card-retro p-3">
        <div className="flex items-center justify-between gap-3 text-xs font-bold">
          <span>{meta.icon} {meta.title}</span><span>{bossHp}/120 PV</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-destructive transition-all duration-300" style={{ width: `${(bossHp / 120) * 100}%` }} /></div>
      </div>
      <div ref={arena} onPointerDown={move} onPointerMove={move} className="scene-sky relative h-[330px] touch-none select-none overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-soft)]">
        <div className="scene-stars absolute inset-0 opacity-30" />
        <div className={`absolute left-1/2 top-3 -translate-x-1/2 ${critical ? "animate-shake" : "animate-floaty"}`}><Boss kind={config.boss} size={120} hurt={critical} /></div>
        {hazards.current.map((hazard) => <span key={hazard.id} className="absolute -translate-x-1/2 -translate-y-1/2 text-3xl" style={{ left: `${hazard.x}%`, top: `${hazard.y}%` }}>{config.boss === "elephant" ? "🪵" : "💧"}</span>)}
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${playerX.current}%`, top: `${playerY.current}%` }}><Avatar look={config.a2} size={58} /></div>
        <p className="absolute inset-x-4 bottom-1 text-center text-xs font-bold">{warning}</p>
        {stage === "won" && <div className="absolute inset-0 z-20 grid place-items-center bg-background/65"><p className="card-retro animate-pop p-6 font-pixel text-xl text-primary">Victoire ! 🌻</p></div>}
        {stage === "lost" && <div className="absolute inset-0 z-20 grid place-items-center bg-background/70 p-5 text-center backdrop-blur-sm"><div className="card-retro animate-pop p-5"><p className="font-pixel text-lg text-primary">Petite pause !</p><p className="mt-2 text-sm">Le boss vous a surpris, mais votre ATK est conservé.</p><button onClick={retry} className="btn-retro mt-4 bg-primary px-5 py-3 text-sm text-primary-foreground">↻ Rejouer le combat</button></div></div>}
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-1" aria-label={`${hearts} vies restantes`}>{Array.from({ length: 3 }, (_, index) => <Heart key={index} size={24} className={index < hearts ? "" : "opacity-20 grayscale"} />)}</div>
        <button disabled={stage !== "fight" || !attackReady} onClick={strike} className="btn-retro flex-1 bg-primary py-4 text-sm text-primary-foreground">⚔️ Attaquer · {attack.atk} ATK</button>
      </div>
      <p className="text-center text-xs text-muted-foreground">Glisse dans l’arène pour esquiver, puis touche Attaquer.</p>
    </div>
  );
}
