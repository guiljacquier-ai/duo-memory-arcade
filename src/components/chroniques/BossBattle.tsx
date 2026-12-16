import { useEffect, useRef, useState } from "react";
import { BOSSES, SKILLS, computePower, type Chronicle, type SkillId } from "@/lib/chroniques";
import { actionReady, bossPhase, defenseOutcome, type Defense } from "@/lib/combat-rules";
import { sfx } from "@/lib/sfx";
import { BossArt } from "./Art";
import { useTrialClock } from "./trials/Common";
const MAX_HP = 340;
export function BossBattle({
  config,
  scores,
  onWin,
}: {
  config: Chronicle;
  scores: number[];
  onWin: (hp: number) => void;
}) {
  const power = computePower(scores),
    boss = BOSSES.find((b) => b.id === config.boss)!;
  const [hp, setHp] = useState(MAX_HP),
    [life, setLife] = useState(100),
    [charge, setCharge] = useState(power.startCharge),
    [pillars, setPillars] = useState(config.boss === "architecte" ? 60 : 0),
    [illusions, setIllusions] = useState(0),
    [shield, setShield] = useState(false),
    [feedback, setFeedback] = useState("Vos lames sont prêtes. Observez ses gestes."),
    [hurt, setHurt] = useState(false),
    [retry, setRetry] = useState(0);
  const clock = useTrialClock(3600),
    lastAttack = useRef(-1),
    defense = useRef<{ type: Defense; at: number }>({ type: "none", at: -1 }),
    resolved = useRef(-1),
    cyclePrev = useRef(-1),
    counter = useRef(false),
    won = useRef(false),
    state = useRef({ hp, life, charge, pillars, illusions, shield });
  state.current = { hp, life, charge, pillars, illusions, shield };
  const phase = bossPhase(hp, MAX_HP),
    period = phase === 2 ? 3.1 : 4,
    cycle = Math.floor(clock.elapsed / period),
    step = clock.elapsed % period;
  const feint = config.boss === "sablier" && cycle % 3 === 1;
  const impact = phase === 2 ? 1.85 : 2.35;
  useEffect(() => {
    if (clock.paused || life <= 0 || won.current) return;
    if (cyclePrev.current !== cycle) {
      cyclePrev.current = cycle;
      counter.current = false;
      defense.current = { type: "none", at: -1 };
      if (cycle > 0 && cycle % 3 === 0) {
        if (config.boss === "architecte") {
          setPillars((p) => Math.max(p, phase === 2 ? 40 : 20));
          setFeedback("Un pilier protège de nouveau son cœur.");
        } else {
          setIllusions(1);
          setFeedback("Une illusion voile son corps. Dissipez-la !");
        }
      }
    }
    const hitId = cycle * 2;
    const main = step >= impact;
    const burst = config.boss === "sablier" && phase === 2 && step >= impact + 0.45 && !feint;
    const target = burst ? hitId + 1 : hitId;
    if (main && resolved.current < target) {
      resolved.current = target;
      if (feint) {
        if (defense.current.type === "parry") {
          setLife((l) => Math.max(0, l - 10));
          setFeedback("Vous avez mordu à la feinte. −10 PV.");
        } else {
          setFeedback("Feinte déjouée. Son flanc est ouvert !");
          counter.current = true;
          setCharge((c) => Math.min(100, c + 12));
        }
      } else {
        const outcome = defenseOutcome(
          config.boss,
          defense.current.type,
          step - defense.current.at,
          phase,
          state.current.shield,
        );
        setLife((l) => Math.max(0, l - outcome.damage));
        setFeedback(outcome.message);
        counter.current = outcome.counter;
        if (state.current.shield) setShield(false);
        if (outcome.counter) setCharge((c) => Math.min(100, c + 18));
        if (outcome.damage > 0) sfx.hit();
        else sfx.heart();
        defense.current = { type: "none", at: -1 };
      }
    }
  }, [clock.elapsed, clock.paused, cycle, step, impact, phase, config.boss, life, feint]);
  useEffect(() => {
    if (hp <= 0 && !won.current) {
      won.current = true;
      sfx.win();
      onWin(life);
    }
  }, [hp, life, onWin]);
  const attack = (skill?: SkillId) => {
    if (life <= 0 || clock.paused || !actionReady(clock.time.current, lastAttack.current)) return;
    const meta = skill ? SKILLS.find((s) => s.id === skill) : undefined;
    if (meta && (!power.skills.includes(meta.id) || state.current.charge < meta.cost)) return;
    lastAttack.current = clock.time.current;
    if (skill === "aegis") {
      setCharge((c) => c - 40);
      setShield(true);
      setFeedback("Égide levée : le prochain assaut sera absorbé.");
      sfx.chest();
      return;
    }
    const critical = skill === "crit" || (!skill && Math.random() * 100 < power.critChance);
    let damage = Math.round(
      power.damage * (skill === "sync" ? 2.5 : critical ? 3 : 1) * (counter.current ? 1.8 : 1),
    );
    if (meta) setCharge((c) => Math.max(0, c - meta.cost));
    else setCharge((c) => Math.min(100, c + 10));
    if (config.boss === "architecte" && state.current.pillars > 0) {
      setPillars((p) => Math.max(0, p - damage));
      setFeedback(`Pilier fissuré : −${damage}. Brisez-le pour exposer le cœur.`);
    } else if (state.current.illusions > 0) {
      setFeedback("Votre lame traverse une illusion. Utilisez Dissiper.");
    } else {
      setHp((h) => Math.max(0, h - damage));
      setFeedback(
        `${critical ? "Coup critique ! " : counter.current ? "Contre-attaque ! " : "Frappe : "}−${damage} PV.`,
      );
      counter.current = false;
      setHurt(true);
      setTimeout(() => setHurt(false), 180);
    }
    sfx.jump();
  };
  const defend = (type: Defense) => {
    if (life <= 0 || clock.paused) return;
    defense.current = { type, at: step };
    setFeedback(
      type === "parry"
        ? "Garde levée — parez à la dernière lueur."
        : "Pas de côté — esquivez juste avant l'impact.",
    );
  };
  const restart = () => {
    setHp(MAX_HP);
    setLife(100);
    setCharge(power.startCharge);
    setPillars(config.boss === "architecte" ? 60 : 0);
    setIllusions(0);
    setShield(false);
    clock.time.current = 0;
    lastAttack.current = -1;
    cyclePrev.current = -1;
    resolved.current = -1;
    defense.current = { type: "none", at: -1 };
    setRetry((r) => r + 1);
    setFeedback("Nouvelle tentative. Le duo ne renonce pas.");
  };
  const telegraph =
    step < impact
      ? feint
        ? "Feinte : ne parez pas, attendez."
        : step >= impact - 0.55
          ? config.boss === "architecte"
            ? "MAINTENANT : ESQUIVEZ !"
            : "MAINTENANT : PAREZ !"
          : config.boss === "architecte"
            ? "Il prépare une onde de choc…"
            : "Il lève sa lame astrale…"
      : phase === 2 && config.boss === "sablier" && !feint && step < impact + 0.45
        ? "RAFALE : PAREZ ENCORE !"
        : "Son cœur est vulnérable. Frappez !";
  return (
    <>
      <div className="game-heading">
        <span className="overline">Le gardien final · Phase {phase} / 2</span>
        <h1>{boss.title}</h1>
      </div>
      <div className="rpg-panel" key={retry}>
        <div className="p-4">
          <div className="hud">
            <div className="hud-stat">
              <span>
                Vie du duo <b>{life} / 100</b>
              </span>
              <div className="meter">
                <div className="meter-fill life" style={{ width: `${life}%` }} />
              </div>
            </div>
            <div className="hud-stat">
              <span>
                Charge {shield ? "· Égide active" : ""}
                <b>{charge} %</b>
              </span>
              <div className="meter">
                <div className="meter-fill" style={{ width: `${charge}%` }} />
              </div>
            </div>
          </div>
          <div className="hud-stat">
            <span>
              {phase === 2 ? "Rage du gardien" : "Vitalité du gardien"}
              <b>
                {hp} / {MAX_HP}
              </b>
            </span>
            <div className="meter">
              <div className="meter-fill life" style={{ width: `${(hp / MAX_HP) * 100}%` }} />
            </div>
          </div>
        </div>
        <div className={`boss-scene ${phase === 2 ? "phase-two" : ""}`}>
          <BossArt kind={config.boss} hurt={hurt} />
          <span className="boss-feature">
            {config.boss === "architecte"
              ? `Pilier protecteur : ${pillars} PV`
              : illusions
                ? "Illusion active"
                : "Corps véritable"}
          </span>
          {life > 0 && (
            <div className="boss-telegraph" role="status">
              {telegraph}
              <div className="telegraph-track">
                <span style={{ width: `${Math.min(100, (step / impact) * 100)}%` }} />
              </div>
            </div>
          )}
        </div>
        {life <= 0 ? (
          <div className="dialogue text-center">
            <h2 className="text-3xl">La chronique n'est pas terminée.</h2>
            <p>
              Vous pouvez réessayer avec la même puissance. Les parades et esquives se déclenchent
              juste avant l'impact.
            </p>
            <button className="rpg-button" onClick={restart}>
              Reprendre le combat
            </button>
          </div>
        ) : (
          <div className="boss-controls">
            <div className="boss-actions">
              <button onClick={() => attack()}>Frapper</button>
              <button onClick={() => defend("parry")}>Parer</button>
              <button onClick={() => defend("dodge")}>Esquiver</button>
            </div>
            {config.boss === "sablier" && illusions > 0 && (
              <button
                className="rpg-button rpg-outline w-full mt-2"
                onClick={() => {
                  setIllusions(0);
                  setCharge((c) => Math.min(100, c + 8));
                  setFeedback("Illusion dissipée. Le véritable spectre apparaît.");
                  sfx.chest();
                }}
              >
                Dissiper l'illusion
              </button>
            )}
            <div className="boss-skills">
              {SKILLS.map((s) => (
                <button
                  key={s.id}
                  disabled={!power.skills.includes(s.id) || charge < s.cost}
                  title={s.description}
                  onClick={() => attack(s.id)}
                >
                  {s.title}
                  <span className="block mt-1 opacity-70">
                    {power.skills.includes(s.id)
                      ? `${s.cost} charge`
                      : `Puissance ${s.threshold} % requise`}
                  </span>
                </button>
              ))}
            </div>
            <p className="trial-feedback">{feedback}</p>
            <button
              className="text-button block mx-auto"
              onClick={() => clock.setPaused(!clock.paused)}
            >
              {clock.paused ? "Reprendre le combat" : "Mettre le combat en pause"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
