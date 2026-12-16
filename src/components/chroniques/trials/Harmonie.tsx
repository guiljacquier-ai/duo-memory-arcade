import { useEffect, useRef, useState } from "react";
import { rhythmJudgement, rhythmScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { TrialFrame, useTrialClock, type TrialProps } from "./Common";
const NOTES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  lane: (i * 7 + Math.floor(i / 4)) % 3,
  at: 2 + i * 0.7,
  long: i % 5 === 3,
  duration: 0.48,
}));
export function Harmonie({ onDone }: TrialProps) {
  const clock = useTrialClock(),
    [judged, setJudged] = useState<Record<number, number>>({}),
    [combo, setCombo] = useState(0),
    [feedback, setFeedback] = useState("D · F · J — frappe sur la ligne dorée.");
  const scores = useRef<Record<number, number>>({}),
    holding = useRef(new Map<number, { id: number; quality: number; start: number }>()),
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
    if (clock.paused || done.current || holding.current.has(lane)) return;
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
    if (note.long) {
      holding.current.set(lane, { id: note.id, quality, start: clock.time.current });
      setFeedback("Maintiens la note…");
    } else record(note.id, quality);
  };
  const release = (lane: number) => {
    const held = holding.current.get(lane);
    if (!held) return;
    const note = NOTES[held.id]!;
    const ratio = Math.min(1, (clock.time.current - held.start) / note.duration);
    record(note.id, held.quality * Math.max(0, ratio));
    holding.current.delete(lane);
    setFeedback(ratio > 0.85 ? "Note longue maîtrisée !" : "Note lâchée trop tôt.");
  };
  const handlers = useRef({ press, release });
  handlers.current = { press, release };
  useEffect(() => {
    const keys = ["d", "f", "j"];
    const down = (e: KeyboardEvent) => {
      const lane = keys.indexOf(e.key.toLowerCase());
      if (lane >= 0 && !e.repeat) {
        e.preventDefault();
        handlers.current.press(lane);
      }
    };
    const up = (e: KeyboardEvent) => {
      const lane = keys.indexOf(e.key.toLowerCase());
      if (lane >= 0) handlers.current.release(lane);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);
  useEffect(() => {
    if (clock.paused) return;
    for (const n of NOTES) {
      if (
        scores.current[n.id] === undefined &&
        clock.elapsed > n.at + 0.3 &&
        !holding.current.has(n.lane)
      ) {
        record(n.id, 0);
        setFeedback("Raté — retrouve le tempo.");
      }
      const h = holding.current.get(n.lane);
      if (h?.id === n.id && clock.elapsed >= h.start + n.duration) {
        record(n.id, h.quality);
        holding.current.delete(n.lane);
        setFeedback("Note longue maîtrisée !");
      }
    }
    if (clock.finished && !done.current) {
      done.current = true;
      onDone(
        rhythmScore(
          NOTES.map((n) => scores.current[n.id] ?? 0),
          NOTES.map((n) => (n.long ? 1.5 : 1)),
        ),
      );
    }
  }, [clock.elapsed, clock.finished, clock.paused, onDone]);
  const hit = Object.values(judged).filter((v) => v > 0).length;
  return (
    <TrialFrame title="L'Harmonie des Astres" clock={clock} feedback={feedback}>
      <div className="flex justify-between mb-3 text-xs text-muted-foreground">
        <span>
          Combo {combo} · éclat ×{Math.min(4, 1 + Math.floor(combo / 5))}
        </span>
        <span>{hit}/24 notes</span>
      </div>
      <div className="rhythm-board">
        {[0, 1, 2].map((lane) => (
          <div className="rhythm-lane" key={lane}>
            {NOTES.filter(
              (n) =>
                n.lane === lane &&
                judged[n.id] === undefined &&
                n.at - clock.elapsed < 2.2 &&
                n.at - clock.elapsed > -0.6,
            ).map((n) => (
              <div
                key={n.id}
                className={`rhythm-note ${n.long ? "long" : ""}`}
                style={{
                  top: `${(1 - (n.at - clock.elapsed) / 2) * 80}%`,
                  height: n.long ? "44px" : "14px",
                }}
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
            onPointerDown={(e) => {
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              press(lane);
            }}
            onPointerUp={() => release(lane)}
            onPointerCancel={() => release(lane)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Cuivre : frappe · Vert : maintiens
      </p>
    </TrialFrame>
  );
}
