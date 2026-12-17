import { useEffect, useRef, useState } from "react";
import { clampScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { TrialFrame, useTrialClock, type TrialProps } from "./Common";
const NEEDS = ["Nourrir", "Soigner", "Apaiser", "Abriter"];
const NAMES = ["Cerf des brumes", "Corbeau d'argent", "Loup des sources"];
const SYMBOLS = ["♜", "◈", "⋈"];
type Companion = { patience: number; need: number; next: number; served: boolean };
export function Sanctuaire({ onDone }: TrialProps) {
  const clock = useTrialClock(),
    [selected, setSelected] = useState(0),
    [companions, setCompanions] = useState<Companion[]>([
      { patience: 90, need: 0, next: 0, served: false },
      { patience: 70, need: 1, next: 0, served: false },
      { patience: 55, need: 2, next: 0, served: false },
    ]),
    [feedback, setFeedback] = useState("Priorise la patience la plus basse."),
    [actions, setActions] = useState(0);
  const state = useRef(companions),
    last = useRef(0),
    integral = useRef(0),
    done = useRef(false);
  useEffect(() => {
    if (clock.paused || done.current) return;
    const dt = clock.elapsed - last.current;
    last.current = clock.elapsed;
    if (dt <= 0) return;
    const next = state.current.map((c, i) => {
      if (c.served && clock.elapsed < c.next) return c;
      if (c.served) return { ...c, served: false, need: (c.need + 1 + i) % 4 };
      return { ...c, patience: Math.max(0, c.patience - dt * (7 + i * 1.2)) };
    });
    integral.current += (next.reduce((s, c) => s + c.patience, 0) / 3) * dt;
    state.current = next;
    setCompanions(next);
    if (clock.finished && !done.current) {
      done.current = true;
      onDone(clampScore(integral.current / 20));
    }
  }, [clock.elapsed, clock.paused, clock.finished, onDone]);
  const act = (need: number) => {
    const c = state.current[selected];
    if (!c || c.served || clock.paused) return;
    const ok = c.need === need;
    const next = state.current.map((v, i) =>
      i === selected
        ? {
            ...v,
            patience: ok ? 100 : Math.max(0, v.patience - 20),
            served: ok,
            next: clock.time.current + 1.5,
          }
        : v,
    );
    state.current = next;
    setCompanions(next);
    setFeedback(
      ok
        ? `${NAMES[selected]} retrouve son harmonie.`
        : "Ce n'est pas le besoin annoncé. −20 patience.",
    );
    if (ok) {
      setActions((a) => a + 1);
      sfx.heart();
    } else sfx.hit();
  };
  const harmony = Math.round(companions.reduce((s, c) => s + c.patience, 0) / 3);
  return (
    <TrialFrame id="sanctuaire" title="Le Sanctuaire Sylvestre" clock={clock} feedback={feedback}>
      <div className="hud">
        <div className="hud-stat">
          <span>
            Harmonie du sanctuaire <b>{harmony} %</b>
          </span>
          <div className="meter">
            <div className="meter-fill harmony" style={{ width: `${harmony}%` }} />
          </div>
        </div>
      </div>
      <div className="companion-grid">
        {companions.map((c, i) => (
          <button
            key={i}
            aria-label={`Choisir ${NAMES[i]}`}
            className={`companion ${selected === i ? "selected" : ""}`}
            onClick={() => setSelected(i)}
          >
            <span className="companion-symbol">{SYMBOLS[i]}</span>
            <strong>{NAMES[i]}</strong>
            <small>{c.served ? "En harmonie" : NEEDS[c.need]}</small>
            <div className="meter">
              <div className="meter-fill harmony" style={{ width: `${c.patience}%` }} />
            </div>
            <small>{Math.round(c.patience)} %</small>
          </button>
        ))}
      </div>
      <div className="action-grid">
        {NEEDS.map((need, i) => (
          <button key={need} onClick={() => act(i)} disabled={companions[selected]?.served}>
            {need}
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        {actions} soins réussis · Le score est l'harmonie moyenne maintenue pendant les 20 secondes.
      </p>
    </TrialFrame>
  );
}
