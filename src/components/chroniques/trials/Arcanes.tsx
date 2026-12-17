import { useEffect, useRef, useState } from "react";
import { quizScore, clampScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { TrialFrame, useTrialClock, type TrialProps } from "./Common";
export function Arcanes({ config, onDone }: TrialProps) {
  const clock = useTrialClock(),
    [index, setIndex] = useState(0),
    [fifty, setFifty] = useState(false),
    [intuition, setIntuition] = useState(false),
    [removed, setRemoved] = useState<number | null>(null),
    [hint, setHint] = useState(false),
    [feedback, setFeedback] = useState("Les souvenirs sont tes meilleures armes."),
    [result, setResult] = useState<number | null>(null);
  const scores = useRef<number[]>([]),
    start = useRef(0),
    advance = useRef(-1),
    done = useRef(false);
  const q = config.quiz[index];
  const left = Math.max(0, 5 - (clock.elapsed - start.current));
  const answer = (choice: number) => {
    if (!q || result !== null || clock.paused) return;
    const correct = choice === q.correct;
    const score = quizScore(correct, 5 - (clock.time.current - start.current));
    scores.current.push(score);
    setResult(choice);
    advance.current = clock.time.current + 0.45;
    setFeedback(
      correct ? `Juste ! +${score} % de précision.` : `La réponse était : ${q.choices[q.correct]}.`,
    );
    if (correct) sfx.heart();
    else sfx.hit();
  };
  useEffect(() => {
    if (done.current || clock.paused) return;
    if (result === null && left <= 0) {
      scores.current.push(0);
      setResult(-1);
      advance.current = clock.elapsed + 0.35;
      setFeedback("Le sable s'est écoulé. Question suivante…");
    }
    if (advance.current >= 0 && clock.elapsed >= advance.current) {
      if (index >= 3) {
        done.current = true;
        onDone(clampScore(scores.current.reduce((s, v) => s + v, 0) / 4));
      } else {
        setIndex((i) => i + 1);
        setResult(null);
        setRemoved(null);
        setHint(false);
        start.current = clock.elapsed;
        advance.current = -1;
      }
    }
    if (clock.finished && !done.current) {
      done.current = true;
      onDone(clampScore(scores.current.reduce((s, v) => s + v, 0) / 4));
    }
  }, [clock.elapsed, clock.finished, clock.paused, index, left, result, onDone]);
  if (!q) return null;
  return (
    <TrialFrame id="arcanes" title="L'Épreuve des Arcanes" clock={clock} feedback={feedback}>
      <span className="overline">Question {index + 1} / 4</span>
      <div className="meter">
        <div className="meter-fill" style={{ width: `${(left / 5) * 100}%` }} />
      </div>
      <h2 className="quiz-question">{q.question}</h2>
      <div className="quiz-answers">
        {q.choices.map((c, i) =>
          i === removed ? null : (
            <button
              key={i}
              disabled={result !== null}
              className={result === i ? "!border-primary" : ""}
              onClick={() => answer(i)}
            >
              <span className="text-primary mr-3">{String.fromCharCode(65 + i)}</span>
              {c}
            </button>
          ),
        )}
      </div>
      <div className="quiz-jokers">
        <button
          disabled={fifty || result !== null}
          onClick={() => {
            setFifty(true);
            setRemoved(q.choices.findIndex((_, i) => i !== q.correct));
            setFeedback("50/50 : une mauvaise réponse a disparu.");
          }}
        >
          50/50 {fifty ? "· utilisé" : "· 1 charge"}
        </button>
        <button
          disabled={intuition || result !== null}
          onClick={() => {
            setIntuition(true);
            setHint(true);
          }}
        >
          Intuition {intuition ? "· utilisée" : "· 1 charge"}
        </button>
      </div>
      {hint && <p className="mt-4 text-xs text-primary">Indice : {q.hint}</p>}
    </TrialFrame>
  );
}
