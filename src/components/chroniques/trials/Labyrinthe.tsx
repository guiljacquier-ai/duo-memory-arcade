import { useEffect, useRef, useState } from "react";
import { generateMaze, mazeScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { DPad, MapViewport, TrialFrame, useTrialClock, type TrialProps } from "./Common";
export function Labyrinthe({ config, onDone }: TrialProps) {
  const [maze] = useState(() => generateMaze(config.h1.name + config.h2.name));
  const clock = useTrialClock(25),
    [position, setPosition] = useState(maze.start),
    [fragments, setFragments] = useState<number[]>([]),
    [hits, setHits] = useState(0),
    [reached, setReached] = useState(false),
    [feedback, setFeedback] = useState("La torche ne révèle que quelques pas autour de toi.");
  const done = useRef(false),
    immune = useRef(-2),
    collected = useRef<number[]>([]);
  const x = position % maze.size,
    y = Math.floor(position / maze.size),
    remaining = 20 + fragments.length * 2 - hits * 2 - clock.elapsed;
  const open = maze.cells
    .map((c, i) => (c ? i : -1))
    .filter((i) => i >= 0 && i !== maze.start && i !== maze.exit);
  const shadows = [
    open[Math.floor(clock.elapsed * 1.9) % open.length]!,
    open[(Math.floor(clock.elapsed * 2.1) + 30) % open.length]!,
  ];
  useEffect(() => {
    if (done.current || clock.paused) return;
    if (shadows.includes(position) && clock.elapsed - immune.current > 1.5) {
      immune.current = clock.elapsed;
      setHits((h) => h + 1);
      setFeedback("Une ombre a dévoré ta lumière. −2 s de torche.");
      sfx.hit();
    }
    if ((remaining <= 0 || clock.finished || reached) && !done.current) {
      done.current = true;
      onDone(mazeScore(fragments.length, reached, hits, clock.elapsed));
    }
  }, [
    clock.elapsed,
    clock.paused,
    clock.finished,
    position,
    reached,
    remaining,
    fragments,
    hits,
    onDone,
  ]);
  const move = (dx: number, dy: number) => {
    if (done.current || clock.paused) return;
    setPosition((p) => {
      const nx = (p % maze.size) + dx,
        ny = Math.floor(p / maze.size) + dy,
        n = ny * maze.size + nx;
      if (nx < 0 || ny < 0 || nx >= maze.size || ny >= maze.size || !maze.cells[n]) return p;
      if (maze.fragments.includes(n) && !collected.current.includes(n)) {
        collected.current = [...collected.current, n];
        setFragments(collected.current);
        setFeedback("Fragment retrouvé. La torche se ravive !");
        sfx.chest();
      }
      if (n === maze.exit) {
        if (collected.current.length === 3) {
          setReached(true);
          sfx.win();
        } else setFeedback("La sortie attend encore les 3 fragments.");
      }
      return n;
    });
  };
  return (
    <TrialFrame id="labyrinthe" title="Le Labyrinthe des Échos" clock={clock} feedback={feedback}>
      <div className="flex justify-between mb-3 text-xs text-muted-foreground">
        <span>Fragments {fragments.length}/3</span>
        <span>Torche {Math.max(0, Math.ceil(remaining))} s</span>
      </div>
      <MapViewport onSwipe={move}>
        <svg
          viewBox="0 0 330 330"
          role="img"
          aria-label="Labyrinthe à vision limitée, trois fragments et sortie"
        >
          <rect width="330" height="330" fill="var(--art-front)" />
          {maze.cells.map((isOpen, i) => {
            const cx = i % 11,
              cy = Math.floor(i / 11),
              visible = Math.hypot(cx - x, cy - y) <= 2.6;
            return (
              <g key={i} opacity={visible ? 1 : 0.07}>
                <rect
                  x={cx * 30}
                  y={cy * 30}
                  width="30"
                  height="30"
                  fill={isOpen ? "var(--art-ground)" : "var(--art-stone)"}
                />
                {!isOpen && (
                  <path d={`M${cx * 30} ${cy * 30 + 15}h30`} stroke="var(--art-stone-light)" />
                )}
                {maze.fragments.includes(i) && !fragments.includes(i) && (
                  <path d={`M${cx * 30 + 15} ${cy * 30 + 6}l8 9-8 9-8-9Z`} fill="var(--primary)" />
                )}
                {i === maze.exit && (
                  <rect
                    x={cx * 30 + 6}
                    y={cy * 30 + 6}
                    width="18"
                    height="20"
                    stroke="var(--primary)"
                    fill="var(--art-trunk)"
                  />
                )}
                {shadows.includes(i) && (
                  <circle cx={cx * 30 + 15} cy={cy * 30 + 15} r="9" fill="var(--art-spectral)" />
                )}
              </g>
            );
          })}
          <circle cx={x * 30 + 15} cy={y * 30 + 15} r="11" fill="var(--primary)" opacity=".2" />
          <rect x={x * 30 + 10} y={y * 30 + 8} width="10" height="15" fill="var(--foreground)" />
          <rect x={x * 30 + 21} y={y * 30 + 10} width="4" height="5" fill="var(--primary)" />
        </svg>
      </MapViewport>
      <DPad onMove={move} />
    </TrialFrame>
  );
}
