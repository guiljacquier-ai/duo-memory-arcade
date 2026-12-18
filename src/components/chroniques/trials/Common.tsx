import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import type { Chronicle, TrialId } from "@/lib/chroniques";
import { TRIAL_BACKDROPS, TRIAL_SCENES } from "../trial-scenes";
export type TrialProps = { config: Chronicle; onDone: (score: number) => void };
export function useTrialClock(duration = 20) {
  const [elapsed, setElapsed] = useState(0),
    [paused, setPaused] = useState(false);
  const time = useRef(0);
  useEffect(() => {
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      if (!paused && !document.hidden) {
        time.current = Math.min(duration, time.current + (now - last) / 1000);
        setElapsed(time.current);
      }
      last = now;
    }, 40);
    return () => clearInterval(id);
  }, [duration, paused]);
  return {
    elapsed,
    time,
    paused,
    setPaused,
    remaining: Math.max(0, duration - elapsed),
    finished: elapsed >= duration,
  };
}
export function TrialFrame({
  id,
  title,
  clock,
  children,
  feedback,
}: {
  id: TrialId;
  title: string;
  clock: ReturnType<typeof useTrialClock>;
  children: ReactNode;
  feedback: string;
}) {
  return (
    <section
      className={`rpg-panel trial-frame trial-frame-${id}`}
      style={{ "--trial-backdrop": `url(${TRIAL_BACKDROPS[id]})` } as CSSProperties}
    >
      <header
        className="trial-head"
        style={{ backgroundImage: `var(--trial-head-veil), url(${TRIAL_SCENES[id]})` }}
      >
        <span>{title}</span>
        <div className="flex items-center gap-3">
          <span className="timer" role="timer">
            {Math.ceil(clock.remaining)} s
          </span>
          <button
            aria-label={clock.paused ? "Reprendre l'épreuve" : "Mettre l'épreuve en pause"}
            onClick={() => clock.setPaused(!clock.paused)}
          >
            {clock.paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      </header>
      <div
        className="trial-content"
        style={{
          pointerEvents: clock.paused ? "none" : undefined,
          opacity: clock.paused ? 0.4 : 1,
        }}
      >
        {children}
      </div>
      <div className="trial-feedback" aria-live="polite">
        {clock.paused ? "Épreuve en pause" : feedback}
      </div>
    </section>
  );
}
export function DPad({ onMove }: { onMove: (dx: number, dy: number) => void }) {
  const ref = useRef(onMove);
  ref.current = onMove;
  const repeat = useRef<ReturnType<typeof setInterval> | null>(null);
  const stop = () => {
    if (repeat.current) clearInterval(repeat.current);
    repeat.current = null;
  };
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const directions: Record<string, [number, number]> = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      };
      const d = directions[e.key];
      if (d) {
        e.preventDefault();
        ref.current(...d);
      }
    };
    window.addEventListener("keydown", down);
    return () => {
      window.removeEventListener("keydown", down);
      stop();
    };
  }, []);
  return (
    <div className="dpad">
      {[
        { name: "Haut", glyph: "↑", dx: 0, dy: -1, cls: "up" },
        { name: "Gauche", glyph: "←", dx: -1, dy: 0, cls: "left" },
        { name: "Bas", glyph: "↓", dx: 0, dy: 1, cls: "down" },
        { name: "Droite", glyph: "→", dx: 1, dy: 0, cls: "right" },
      ].map((d) => (
        <button
          key={d.name}
          aria-label={d.name}
          className={d.cls}
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            stop();
            ref.current(d.dx, d.dy);
            repeat.current = setInterval(() => ref.current(d.dx, d.dy), 120);
          }}
          onPointerUp={stop}
          onPointerCancel={stop}
          onLostPointerCapture={stop}
        >
          {d.glyph}
        </button>
      ))}
    </div>
  );
}
/** Cursor-anchored, delta-normalized wheel zoom with two-pointer pinch. */
export function MapViewport({
  children,
  onSwipe,
}: {
  children: ReactNode;
  onSwipe?: (dx: number, dy: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null),
    view = useRef({ z: 1, x: 0, y: 0 });
  const [transform, setTransform] = useState(view.current);
  const pointers = useRef(new Map<number, { x: number; y: number }>()),
    lastPinch = useRef(0),
    origin = useRef({ x: 0, y: 0 });
  const zoom = (next: number, px: number, py: number) => {
    const prev = view.current;
    const z = Math.max(1, Math.min(2.5, next));
    const k = z / prev.z;
    view.current = { z, x: px - (px - prev.x) * k, y: py - (py - prev.y) * k };
    if (z === 1) view.current = { z: 1, x: 0, y: 0 };
    setTransform(view.current);
  };
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      zoomRef.current(
        view.current.z * Math.exp(-dy * 0.0015),
        e.clientX - r.left,
        e.clientY - r.top,
      );
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  return (
    <div
      ref={ref}
      className="map-viewport"
      data-testid="trial-map"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        origin.current = { x: e.clientX, y: e.clientY };
        lastPinch.current = 0;
      }}
      onPointerMove={(e) => {
        if (!pointers.current.has(e.pointerId)) return;
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const pts = [...pointers.current.values()];
        if (pts.length >= 2) {
          const a = pts[0]!,
            b = pts[1]!,
            d = Math.hypot(a.x - b.x, a.y - b.y);
          if (lastPinch.current) {
            const r = e.currentTarget.getBoundingClientRect();
            zoom(
              (view.current.z * d) / lastPinch.current,
              (a.x + b.x) / 2 - r.left,
              (a.y + b.y) / 2 - r.top,
            );
          }
          lastPinch.current = d;
        } else if (onSwipe) {
          const dx = e.clientX - origin.current.x,
            dy = e.clientY - origin.current.y;
          if (Math.hypot(dx, dy) > 22) {
            onSwipe(
              Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0,
              Math.abs(dy) >= Math.abs(dx) ? Math.sign(dy) : 0,
            );
            origin.current = { x: e.clientX, y: e.clientY };
          }
        }
      }}
      onPointerUp={(e) => {
        pointers.current.delete(e.pointerId);
        lastPinch.current = 0;
      }}
      onPointerCancel={() => pointers.current.clear()}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `translate(${transform.x}px,${transform.y}px) scale(${transform.z})`,
          transformOrigin: "0 0",
        }}
      >
        {children}
      </div>
      <div className="map-tools">
        <button
          aria-label="Dézoomer la carte"
          onClick={() =>
            zoom(
              view.current.z / 1.2,
              (ref.current?.clientWidth ?? 300) / 2,
              (ref.current?.clientHeight ?? 300) / 2,
            )
          }
        >
          −
        </button>
        <button
          aria-label="Zoomer la carte"
          onClick={() =>
            zoom(
              view.current.z * 1.2,
              (ref.current?.clientWidth ?? 300) / 2,
              (ref.current?.clientHeight ?? 300) / 2,
            )
          }
        >
          +
        </button>
        <button
          aria-label="Recentrer la carte"
          onClick={() => {
            view.current = { z: 1, x: 0, y: 0 };
            setTransform(view.current);
          }}
        >
          ↺
        </button>
      </div>
    </div>
  );
}
