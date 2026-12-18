import { useEffect, useId, useRef, useState } from "react";
import { generateMaze, mazeScore } from "@/lib/trial-rules";
import { sfx } from "@/lib/sfx";
import { TRIAL_TEXTURES } from "../trial-scenes";
import { DPad, MapViewport, TrialFrame, useTrialClock, type TrialProps } from "./Common";
export function Labyrinthe({ config, onDone }: TrialProps) {
  const [maze] = useState(() => generateMaze(config.h1.name + config.h2.name));
  const uid = useId().replace(/:/g, "");
  const [wallPath] = useState(() =>
    maze.cells
      .map((c, i) => (c ? "" : `M${(i % 11) * 30} ${Math.floor(i / 11) * 30}h30v30h-30Z`))
      .join(""),
  );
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
          <defs>
            <clipPath id={`${uid}-walls`}>
              <path d={wallPath} />
            </clipPath>
            <radialGradient id={`${uid}-torch`}>
              <stop offset="0" stopColor="var(--art-sun)" stopOpacity=".42" />
              <stop offset=".45" stopColor="var(--art-fire)" stopOpacity=".2" />
              <stop offset="1" stopColor="var(--art-fire)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="330" height="330" fill="var(--art-front)" />
          <image
            href={TRIAL_TEXTURES.labyrintheFloor}
            width="330"
            height="330"
            preserveAspectRatio="none"
            style={{ imageRendering: "pixelated" }}
          />
          <rect width="330" height="330" fill="var(--art-front)" opacity=".28" />
          <image
            href={TRIAL_TEXTURES.labyrintheWall}
            width="330"
            height="330"
            preserveAspectRatio="none"
            clipPath={`url(#${uid}-walls)`}
            style={{ imageRendering: "pixelated" }}
          />
          {maze.cells.map((isOpen, i) => {
            const cx = i % 11,
              cy = Math.floor(i / 11),
              visible = Math.hypot(cx - x, cy - y) <= 2.6;
            return (
              <g key={i} shapeRendering="crispEdges">
                {!isOpen && (
                  <>
                    <rect
                      x={cx * 30}
                      y={cy * 30}
                      width="30"
                      height="2"
                      fill="var(--art-stone-light)"
                      opacity=".55"
                    />
                    <rect
                      x={cx * 30}
                      y={cy * 30 + 24}
                      width="30"
                      height="6"
                      fill="var(--art-front)"
                      opacity=".55"
                    />
                  </>
                )}
                {maze.fragments.includes(i) && !fragments.includes(i) && (
                  <>
                    <circle
                      cx={cx * 30 + 15}
                      cy={cy * 30 + 15}
                      r="13"
                      fill="var(--primary)"
                      opacity=".28"
                    />
                    <path
                      d={`M${cx * 30 + 15} ${cy * 30 + 6}l8 9-8 9-8-9Z`}
                      fill="var(--primary)"
                    />
                    <path
                      d={`M${cx * 30 + 15} ${cy * 30 + 6}l8 9h-8Z`}
                      fill="var(--art-sun)"
                      opacity=".8"
                    />
                  </>
                )}
                {i === maze.exit && (
                  <>
                    <circle
                      cx={cx * 30 + 15}
                      cy={cy * 30 + 16}
                      r="14"
                      fill="var(--art-sun)"
                      opacity=".25"
                    />
                    <path
                      d={`M${cx * 30 + 5} ${cy * 30 + 28}v-18h3v-4h14v4h3v18Z`}
                      fill="var(--art-trunk)"
                      stroke="var(--primary)"
                    />
                    <path d={`M${cx * 30 + 10} ${cy * 30 + 28}v-15h10v15Z`} fill="var(--art-sun)" />
                  </>
                )}
                {shadows.includes(i) && (
                  <>
                    <circle
                      cx={cx * 30 + 15}
                      cy={cy * 30 + 15}
                      r="13"
                      fill="var(--art-spectral)"
                      opacity=".3"
                    />
                    <path
                      d={`M${cx * 30 + 8} ${cy * 30 + 25}v-12h2v-4h10v4h2v12h-3v-3h-2v3h-4v-3h-2v3Z`}
                      fill="var(--art-spectral)"
                    />
                    <path
                      d={`M${cx * 30 + 11} ${cy * 30 + 13}h3v3h-3Zm5 0h3v3h-3Z`}
                      fill="var(--art-spectral-light)"
                    />
                  </>
                )}
                {!visible && (
                  <rect
                    x={cx * 30}
                    y={cy * 30}
                    width="30"
                    height="30"
                    fill="var(--art-front)"
                    opacity=".93"
                  />
                )}
              </g>
            );
          })}
          <circle cx={x * 30 + 15} cy={y * 30 + 15} r="92" fill={`url(#${uid}-torch)`} />
          <g transform={`translate(${x * 30} ${y * 30})`} shapeRendering="crispEdges">
            <rect x="8" y="25" width="13" height="3" fill="var(--art-front)" opacity=".6" />
            <path d="M8 26V13h1V5h10v8h1v13Z" fill="var(--art-front)" />
            <rect x="9" y="14" width="10" height="11" fill="var(--art-copper)" />
            <rect x="10" y="6" width="8" height="8" fill="var(--foreground)" />
            <rect x="10" y="6" width="8" height="3" fill="var(--art-trunk)" />
            <rect x="22" y="12" width="2" height="10" fill="var(--art-trunk)" />
            <path d="M21 12V8h1V5h2v3h1v4Z" fill="var(--art-fire)" />
            <rect x="22" y="9" width="2" height="3" fill="var(--art-sun)" />
          </g>
        </svg>
      </MapViewport>
      <DPad onMove={move} />
    </TrialFrame>
  );
}
