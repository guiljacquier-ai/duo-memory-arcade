import { useEffect, useId, useRef, useState } from "react";
import { VEILLE, infiltrationScore, veilleGuards, veilleSeen } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { TRIAL_TEXTURES } from "../trial-scenes";
import { DPad, MapViewport, TrialFrame, useTrialClock, type TrialProps } from "./Common";
const { hides, walls, start, goal } = VEILLE;
export function Veille({ onDone }: TrialProps) {
  const clock = useTrialClock(),
    [pos, setPos] = useState({ ...start }),
    [alerts, setAlerts] = useState(0),
    [feedback, setFeedback] = useState(
      "Quatre sentinelles veillent. Rejoins le refuge au nord-est.",
    ),
    [reached, setReached] = useState(false);
  const immunity = useRef(-2),
    done = useRef(false);
  const uid = useId().replace(/:/g, "");
  const t = clock.elapsed;
  const guards = veilleGuards(t);
  const hidden = hides.some(([x, y]) => x === pos.x && y === pos.y);
  useEffect(() => {
    if (clock.paused || done.current) return;
    if (t - immunity.current > 1.5 && veilleSeen(pos.x, pos.y, t)) {
      immunity.current = t;
      setAlerts((a) => a + 1);
      setFeedback("Repéré ! −20 %. Cache-toi dans les hautes herbes.");
      sfx.hit();
    }
  }, [t, pos.x, pos.y, hidden, clock.paused]);
  useEffect(() => {
    if ((clock.finished || reached) && !done.current) {
      done.current = true;
      onDone(
        infiltrationScore(alerts, t, reached, 1 - Math.hypot(goal.x - pos.x, goal.y - pos.y) / 13),
      );
    }
  }, [clock.finished, reached, alerts, t, onDone, pos]);
  const move = (dx: number, dy: number) => {
    if (clock.paused || done.current) return;
    setPos((p) => {
      const x = Math.max(1, Math.min(10, p.x + dx)),
        y = Math.max(1, Math.min(10, p.y + dy));
      if (walls.some(([wx, wy]) => wx === x && wy === y)) return p;
      if (x === goal.x && y === goal.y) {
        setReached(true);
        sfx.chest();
      }
      return { x, y };
    });
  };
  return (
    <TrialFrame
      id="veille"
      title="La Veille de la Forêt"
      clock={clock}
      feedback={hidden ? "À couvert. Observe les sentinelles…" : feedback}
    >
      <div className="flex justify-between mb-3 text-xs text-muted-foreground">
        <span>Alertes : {alerts}</span>
        <span>{hidden ? "Dissimulé" : "Visible"}</span>
      </div>
      <MapViewport onSwipe={move}>
        <svg
          viewBox="0 0 360 360"
          role="img"
          aria-label="Carte des quatre patrouilles, des trois abris et du refuge"
        >
          <defs>
            <radialGradient id={`${uid}-cone`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="120">
              <stop offset="0" stopColor="var(--art-sun)" stopOpacity=".65" />
              <stop offset=".55" stopColor="var(--art-sun)" stopOpacity=".34" />
              <stop offset="1" stopColor="var(--art-sun)" stopOpacity=".12" />
            </radialGradient>
            <radialGradient id={`${uid}-glow`}>
              <stop offset="0" stopColor="var(--art-sun)" stopOpacity=".7" />
              <stop offset="1" stopColor="var(--art-sun)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="360" fill="var(--art-tree)" />
          <image
            href={TRIAL_TEXTURES.veilleGround}
            width="360"
            height="360"
            preserveAspectRatio="none"
            style={{ imageRendering: "pixelated" }}
          />
          <rect width="360" height="360" fill="var(--art-front)" opacity=".3" />
          <path
            d="M45 322C80 250 150 272 195 200S250 92 316 54"
            stroke="var(--art-trunk)"
            strokeWidth="17"
            strokeLinecap="round"
            fill="none"
            opacity=".5"
          />
          <path
            d="M45 322C80 250 150 272 195 200S250 92 316 54"
            stroke="var(--art-mist)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="2 11"
            fill="none"
            opacity=".22"
          />
          {walls.map(([x, y], i) => (
            <g
              key={i}
              transform={`translate(${(x ?? 0) * 30} ${(y ?? 0) * 30})`}
              shapeRendering="crispEdges"
            >
              <rect x="1" y="24" width="28" height="6" fill="var(--art-front)" opacity=".45" />
              <path d="M5 3h20v2h3v19h-3v3H5v-3H2V5h3Z" fill="var(--art-stone)" />
              <path d="M5 3h20v2h3v6H2V5h3Z" fill="var(--art-stone-light)" />
              <path d="M2 20h26v4h-3v3H5v-3H2Z" fill="var(--art-front)" opacity=".42" />
              <path d="M6 4h8v3H9v2H6Zm13 0h5v2h-5Zm3 9h4v3h-4Z" fill="var(--art-leaf-light)" />
              <path d="M11 14h7v1h-7Zm-4 4h5v1H7Z" fill="var(--art-front)" opacity=".4" />
            </g>
          ))}
          {hides.map(([x, y], i) => (
            <g
              key={i}
              transform={`translate(${(x ?? 0) * 30} ${(y ?? 0) * 30})`}
              shapeRendering="crispEdges"
            >
              <rect x="2" y="12" width="26" height="17" fill="var(--art-tree)" opacity=".85" />
              <path
                d="M4 28V14h2v14Zm5 0V8h2v20Zm5 0V11h2v17Zm5 0V6h2v22Zm5 0V13h2v15Z"
                fill="var(--success)"
              />
              <path d="M9 8h2v4H9Zm10-2h2v4h-2Zm-5 5h2v3h-2Z" fill="var(--art-sun)" opacity=".85" />
            </g>
          ))}
          <g transform="translate(300 30)" shapeRendering="crispEdges">
            <circle cx="15" cy="17" r="30" fill={`url(#${uid}-glow)`} opacity=".7" />
            <rect x="2" y="12" width="26" height="18" fill="var(--art-stone-light)" />
            <rect x="2" y="26" width="26" height="4" fill="var(--art-stone)" />
            <path d="M-2 13 15 0 32 13Z" fill="var(--art-copper)" />
            <path d="M-2 13h34v2H-2Z" fill="var(--art-trunk)" />
            <rect x="10" y="16" width="10" height="14" fill="var(--art-sun)" />
          </g>
          {guards.map((g, i) => (
            <g key={i} transform={`translate(${g.x * 30 + 15} ${g.y * 30 + 15})`}>
              <path
                transform={`rotate(${(g.a * 180) / Math.PI})`}
                d="M0 0 97-70A120 120 0 0 1 97 70Z"
                className="veille-cone"
                fill={`url(#${uid}-cone)`}
                stroke="var(--art-sun)"
                strokeOpacity=".85"
                strokeWidth="1.7"
                vectorEffect="non-scaling-stroke"
                strokeDasharray="5 3"
              />
              <circle r="12" fill="var(--destructive)" opacity=".3" />
              <g shapeRendering="crispEdges">
                <path d="M-6 9V-2h2v-6h8v6h2V9Z" fill="var(--art-front)" />
                <path d="M-5 8V-1h10V8Z" fill="var(--destructive)" />
                <rect x="-3" y="-7" width="6" height="5" fill="var(--art-front)" />
                <path d="M-3-5h2v2h-2Zm4 0h2v2H1Z" fill="var(--art-sun)" />
              </g>
            </g>
          ))}
          <g transform={`translate(${pos.x * 30 + 15} ${pos.y * 30 + 15})`}>
            <circle r="15" fill={`url(#${uid}-glow)`} opacity={hidden ? 0.25 : 0.6} />
            <g shapeRendering="crispEdges">
              <rect x="-6" y="9" width="12" height="3" fill="var(--art-front)" opacity=".5" />
              <path d="M-7 10V-2h14V10Z" fill="var(--art-front)" />
              <rect x="-6" y="-1" width="12" height="10" fill="var(--primary)" />
              <rect x="-5" y="-11" width="10" height="10" fill="var(--art-front)" />
              <rect x="-4" y="-10" width="8" height="8" fill="var(--foreground)" />
              <rect x="-4" y="-10" width="8" height="3" fill="var(--art-trunk)" />
            </g>
          </g>
        </svg>
      </MapViewport>
      <p className="veille-legend">
        Vous : silhouette dorée · Sentinelles : rouge · Cônes dorés : danger · Herbes : abri
      </p>
      <DPad onMove={move} />
    </TrialFrame>
  );
}
