import { useEffect, useRef, useState, type CSSProperties } from "react";
import { seeded } from "@/lib/chroniques";
import { runeScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { TRIAL_TEXTURES } from "../trial-scenes";
import { TrialFrame, useTrialClock, type TrialProps } from "./Common";
const glyphs = ["ᛟ", "ᚨ", "ᚱ", "ᛉ", "◈", "ᛞ"];
export function Runes({ config, onDone }: TrialProps) {
  const clock = useTrialClock(30);
  const [deck] = useState(() => {
    const d = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5],
      rand = seeded(config.h1.name + config.h2.name);
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [d[i], d[j]] = [d[j]!, d[i]!];
    }
    return d;
  });
  const [open, setOpen] = useState<number[]>([]),
    [matched, setMatched] = useState<number[]>([]),
    [moves, setMoves] = useState(0),
    [hint, setHint] = useState<number[]>([]),
    [feedback, setFeedback] = useState("La rune scellée s'ouvre après 2 paires.");
  const done = useRef(false),
    resolveAt = useRef(-1),
    hintUntil = useRef(-1);
  useEffect(() => {
    if (open.length === 2 && resolveAt.current < 0) {
      setMoves((m) => m + 1);
      resolveAt.current = clock.elapsed + 0.65;
      const a = deck[open[0]!]!,
        b = deck[open[1]!]!;
      if (a === b) {
        setMatched((m) => [...m, a]);
        sfx.heart();
        setFeedback("Deux fragments d'une même rune se réunissent.");
        if (a === 4) {
          const target = deck.find((v) => v !== 4 && !matched.includes(v));
          if (target !== undefined) {
            setHint(deck.map((v, i) => (v === target ? i : -1)).filter((i) => i >= 0));
            hintUntil.current = clock.elapsed + 1.4;
            setFeedback("L'Œil révèle une paire, observe-la !");
          }
        }
      } else {
        setFeedback("Ces runes ne résonnent pas ensemble.");
        sfx.click();
      }
    }
  }, [open, deck, clock.elapsed, matched]);
  useEffect(() => {
    if (resolveAt.current >= 0 && clock.elapsed >= resolveAt.current) {
      setOpen([]);
      resolveAt.current = -1;
    }
    if (hintUntil.current >= 0 && clock.elapsed >= hintUntil.current) {
      setHint([]);
      hintUntil.current = -1;
    }
    if ((clock.finished || matched.length === 6) && !done.current) {
      done.current = true;
      onDone(runeScore(matched.length, moves, clock.elapsed));
    }
  }, [clock.elapsed, clock.finished, matched, moves, onDone]);
  return (
    <TrialFrame id="runes" title="Les Runes Jumelles" clock={clock} feedback={feedback}>
      <div className="flex justify-between mb-4 text-xs text-muted-foreground">
        <span>
          {matched.length}/6 {matched.length > 1 ? "paires" : "paire"}
        </span>
        <span>
          {moves} {moves > 1 ? "coups" : "coup"} · objectif ≤ 9
        </span>
      </div>
      <div
        className="rune-grid"
        style={{ "--rune-slab": `url(${TRIAL_TEXTURES.runesSlab})` } as CSSProperties}
      >
        {deck.map((v, i) => {
          const locked = v === 5 && matched.length < 2,
            shown = open.includes(i) || matched.includes(v) || hint.includes(i);
          return (
            <button
              key={i}
              className={`rune-card ${shown ? "revealed" : ""} ${matched.includes(v) ? "matched" : ""}`}
              aria-label={`Rune ${i + 1}${matched.includes(v) ? ", paire retrouvée" : locked ? ", scellée" : shown ? `, ${glyphs[v]}` : ""}`}
              disabled={
                clock.paused ||
                locked ||
                matched.includes(v) ||
                open.includes(i) ||
                open.length >= 2
              }
              onClick={() => {
                sfx.click();
                setOpen((o) => [...o, i]);
              }}
            >
              {shown ? glyphs[v] : locked ? "⌑" : "◇"}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        ◈ Œil : une paire révélée · ⌑ Sceau : 2 paires pour l'ouvrir
      </p>
    </TrialFrame>
  );
}
