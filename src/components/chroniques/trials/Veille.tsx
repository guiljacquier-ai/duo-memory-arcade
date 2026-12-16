import { useEffect, useRef, useState } from "react";
import { inVision, infiltrationScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { DPad, MapViewport, TrialFrame, useTrialClock, type TrialProps } from "./Common";
const hides = [
  [2, 8],
  [3, 8],
  [5, 5],
  [5, 6],
  [8, 3],
  [9, 3],
];
const walls = [
  [3, 3],
  [4, 3],
  [3, 4],
  [7, 7],
  [8, 7],
  [7, 8],
];
export function Veille({ onDone }: TrialProps) {
  const clock = useTrialClock(),
    [pos, setPos] = useState({ x: 1, y: 10 }),
    [alerts, setAlerts] = useState(0),
    [feedback, setFeedback] = useState("Rejoins le refuge au nord-est."),
    [reached, setReached] = useState(false);
  const immunity = useRef(-2),
    done = useRef(false);
  const t = clock.elapsed;
  const guards = [
    { x: 5 + Math.sin(t * 0.7) * 2, y: 3.6, a: t * 0.75 },
    { x: 6.5, y: 7 + Math.sin(t * 0.85) * 1.7, a: Math.PI + t * 0.6 },
  ];
  const hidden = hides.some(([x, y]) => x === pos.x && y === pos.y);
  useEffect(() => {
    if (clock.paused || done.current) return;
    if (
      !hidden &&
      t - immunity.current > 1.5 &&
      guards.some((g) => inVision(pos.x, pos.y, g.x, g.y, g.a))
    ) {
      immunity.current = t;
      setAlerts((a) => a + 1);
      setFeedback("Repéré ! −20 %. Cache-toi dans les hautes herbes.");
      sfx.hit();
    }
  }, [t, pos.x, pos.y, hidden, clock.paused]);
  useEffect(() => {
    if ((clock.finished || reached) && !done.current) {
      done.current = true;
      onDone(infiltrationScore(alerts, t, reached, 1 - Math.hypot(10 - pos.x, 1 - pos.y) / 13));
    }
  }, [clock.finished, reached, alerts, t, onDone, pos]);
  const move = (dx: number, dy: number) => {
    if (clock.paused || done.current) return;
    setPos((p) => {
      const x = Math.max(1, Math.min(10, p.x + dx)),
        y = Math.max(1, Math.min(10, p.y + dy));
      if (walls.some(([wx, wy]) => wx === x && wy === y)) return p;
      if (x === 10 && y === 1) {
        setReached(true);
        sfx.chest();
      }
      return { x, y };
    });
  };
  return (
    <TrialFrame
      title="La Veille de la Forêt"
      clock={clock}
      feedback={hidden ? "À couvert. Observe les sentinelles…" : feedback}
    >
      <div className="flex justify-between mb-3 text-xs text-muted-foreground">
        <span>Alertes : {alerts}</span>
        <span>{hidden ? "Dissimulé" : "Visible"}</span>
      </div>
      <MapViewport onSwipe={move}>
        <svg viewBox="0 0 360 360" role="img" aria-label="Carte des patrouilles, abris et refuge">
          <rect width="360" height="360" fill="var(--art-ground)" />
          {Array.from({ length: 144 }, (_, i) => (
            <path
              key={i}
              d={`M${(i % 12) * 30 + 5} ${Math.floor(i / 12) * 30 + 13}l3-5 3 5`}
              stroke="var(--art-leaf-light)"
              fill="none"
              opacity=".4"
            />
          ))}
          {walls.map(([x, y], i) => (
            <g key={i}>
              <rect
                x={(x ?? 0) * 30}
                y={(y ?? 0) * 30}
                width="30"
                height="30"
                fill="var(--art-stone)"
              />
              <path
                d={`M${(x ?? 0) * 30} ${(y ?? 0) * 30 + 15}h30`}
                stroke="var(--art-stone-light)"
              />
            </g>
          ))}
          {hides.map(([x, y], i) => (
            <g key={i} fill="var(--success)">
              <rect
                x={(x ?? 0) * 30 + 3}
                y={(y ?? 0) * 30 + 6}
                width="24"
                height="22"
                opacity=".4"
              />
              <path
                d={`M${(x ?? 0) * 30 + 5} ${(y ?? 0) * 30 + 26}v-16m8 16v-20m8 20v-16`}
                stroke="var(--success)"
              />
            </g>
          ))}
          <g transform="translate(300 30)">
            <path d="M0 10 15 0 30 10V30H0Z" fill="var(--art-stone-light)" />
            <rect x="10" y="15" width="10" height="15" fill="var(--art-sun)" />
          </g>
          {guards.map((g, i) => (
            <g key={i} transform={`translate(${g.x * 30 + 15} ${g.y * 30 + 15})`}>
              <path
                transform={`rotate(${(g.a * 180) / Math.PI})`}
                d="M0 0 97-70A120 120 0 0 1 97 70Z"
                fill="var(--art-sun)"
                opacity=".19"
                stroke="var(--art-sun)"
              />
              <circle r="8" fill="var(--destructive)" />
              <path d="M-4-4H4V4H-4Z" fill="var(--art-stone-light)" />
            </g>
          ))}
          <g transform={`translate(${pos.x * 30 + 15} ${pos.y * 30 + 15})`}>
            <circle r="13" fill="var(--primary)" opacity=".2" />
            <rect x="-6" y="-7" width="12" height="14" fill="var(--primary)" />
            <rect x="-3" y="-10" width="6" height="6" fill="var(--foreground)" />
          </g>
        </svg>
      </MapViewport>
      <DPad onMove={move} />
    </TrialFrame>
  );
}
