import { useEffect, useRef, useState } from "react";
import { rhythmJudgement, rhythmScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { TrialFrame, useTrialClock, type TrialProps } from "./Common";
/** Short taps only: 24 notes on a steady pulse, never two lanes at once. */
const NOTES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  lane: (i * 7 + Math.floor(i / 4)) % 3,
  at: 2 + i * 0.7,
}));
export function Harmonie({ onDone }: TrialProps) {
  const clock = useTrialClock(),
    [judged, setJudged] = useState<Record<number, number>>({}),
    [combo, setCombo] = useState(0),
    [flash, setFlash] = useState(-1),
    [feedback, setFeedback] = useState("D · F · J — un appui bref sur la ligne dorée.");
  const scores = useRef<Record<number, number>>({}),
    done = useRef(false);
  const record = (id: number, value: number) => {
    if (scores.current[id] !== undefined) return;
    scores.current[id] = value;
    setJudged({ ...scores.current });
    if (value > 0) {
      setCombo((c) => c + 1);
      sfx.heart();
    } else setCombo(0);
  };
  const press = (lane: number) => {
    if (clock.paused || done.current) return;
    setFlash(lane);
    const note = NOTES.filter((n) => n.lane === lane && scores.current[n.id] === undefined).sort(
      (a, b) => Math.abs(a.at - clock.time.current) - Math.abs(b.at - clock.time.current),
    )[0];
    if (!note) return;
    const quality = rhythmJudgement(note.at - clock.time.current);
    if (!quality) {
      setCombo(0);
      setFeedback("Trop tôt… attends la ligne.");
      return;
    }
    setFeedback(quality === 1 ? "Parfait !" : "Bien !");
    record(note.id, quality);
  };
  const handler = useRef(press);
  handler.current = press;
  useEffect(() => {
    const keys = ["d", "f", "j"];
    const down = (e: KeyboardEvent) => {
      const lane = keys.indexOf(e.key.toLowerCase());
      if (lane >= 0 && !e.repeat) {
        e.preventDefault();
        handler.current(lane);
      }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, []);
  useEffect(() => {
    if (clock.paused) return;
    for (const n of NOTES) {
      if (scores.current[n.id] === undefined && clock.elapsed > n.at + 0.3) {
        record(n.id, 0);
        setFeedback("Raté — retrouve le tempo.");
      }
    }
    if (clock.finished && !done.current) {
      done.current = true;
      onDone(
        rhythmScore(
          NOTES.map((n) => scores.current[n.id] ?? 0),
          NOTES.map(() => 1),
        ),
      );
    }
  }, [clock.elapsed, clock.finished, clock.paused, onDone]);
  const hit = Object.values(judged).filter((v) => v > 0).length;
  return (
    <TrialFrame id="harmonie" title="L'Harmonie des Astres" clock={clock} feedback={feedback}>
      <div className="flex justify-between mb-3 text-xs text-muted-foreground">
        <span>
          Combo {combo} · éclat ×{Math.min(4, 1 + Math.floor(combo / 5))}
        </span>
        <span>{hit}/24 notes</span>
      </div>
      <div className="rhythm-board">
        {[0, 1, 2].map((lane) => (
          <div className={`rhythm-lane lane-${lane}`} key={lane}>
            {NOTES.filter(
              (n) =>
                n.lane === lane &&
                judged[n.id] === undefined &&
                n.at - clock.elapsed < 2.2 &&
                n.at - clock.elapsed > -0.6,
            ).map((n) => (
              <div
                key={n.id}
                className="rhythm-note"
                style={{ top: `${(1 - (n.at - clock.elapsed) / 2) * 80}%` }}
              />
            ))}
          </div>
        ))}
        <div className="rhythm-line" />
      </div>
      <div className="rhythm-pads">
        {["D", "F", "J"].map((label, lane) => (
          <button
            key={lane}
            aria-label={`Piste ${lane + 1}`}
            className={`lane-${lane} ${flash === lane ? "pressed" : ""}`}
            onPointerDown={(e) => {
              e.preventDefault();
              press(lane);
            }}
            onPointerUp={() => setFlash(-1)}
            onPointerLeave={() => setFlash(-1)}
            onPointerCancel={() => setFlash(-1)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Un appui bref par note — rien à maintenir.
      </p>
    </TrialFrame>
  );
}
