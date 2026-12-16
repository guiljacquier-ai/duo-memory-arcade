import { seeded } from "./chroniques";
export const clampScore = (score: number) => Math.max(0, Math.min(100, Math.round(score)));
export function infiltrationScore(
  alerts: number,
  elapsed: number,
  reached: boolean,
  progress: number,
) {
  return clampScore(
    (reached ? 100 : Math.max(0, progress) * 55) - alerts * 20 - Math.max(0, elapsed - 8) * 1.5,
  );
}
export function runeScore(pairs: number, moves: number, elapsed: number) {
  return clampScore(
    (pairs / 6) * 100 - Math.max(0, moves - 9) * 4 - Math.max(0, elapsed - 10) * 1.5,
  );
}
export function rhythmJudgement(offset: number) {
  const d = Math.abs(offset);
  return d <= 0.16 ? 1 : d <= 0.29 ? 0.6 : 0;
}
/** Combo-weighted precision, normalized against a perfect performance. */
export function rhythmScore(results: number[], weights: number[]) {
  let combo = 0,
    earned = 0,
    maximum = 0;
  results.forEach((quality, i) => {
    combo = quality > 0 ? combo + 1 : 0;
    const weight = weights[i] ?? 1;
    earned += quality * weight * Math.min(4, 1 + Math.floor(combo / 5));
    maximum += weight * Math.min(4, 1 + Math.floor((i + 1) / 5));
  });
  return maximum ? clampScore((earned / maximum) * 100) : 0;
}
export function quizScore(correct: boolean, secondsLeft: number) {
  return correct ? clampScore(65 + Math.max(0, Math.min(5, secondsLeft)) * 7) : 0;
}
export function mazeScore(fragments: number, reached: boolean, hits: number, elapsed: number) {
  return clampScore(
    (fragments / 3) * 75 + (reached ? 25 : 0) - hits * 10 - Math.max(0, elapsed - 15),
  );
}
export function inVision(px: number, py: number, gx: number, gy: number, angle: number, range = 4) {
  const dx = px - gx,
    dy = py - gy,
    d = Math.hypot(dx, dy);
  if (d > range) return false;
  if (d < 0.7) return true;
  const a = Math.atan2(dy, dx) - angle;
  return Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < Math.PI / 5;
}
export type Maze = {
  size: number;
  cells: boolean[];
  fragments: number[];
  exit: number;
  start: number;
};
/** Seeded depth-first maze; fragments are reachable open cells, spaced along exploration. */
export function generateMaze(seed: string): Maze {
  const rand = seeded(seed),
    size = 11,
    cells = Array<boolean>(size * size).fill(false),
    start = size + 1;
  cells[start] = true;
  const stack = [start];
  while (stack.length) {
    const at = stack.at(-1)!;
    const x = at % size,
      y = Math.floor(at / size);
    const neighbours = [
      [x + 2, y],
      [x - 2, y],
      [x, y + 2],
      [x, y - 2],
    ].filter(
      ([nx, ny]) =>
        nx !== undefined &&
        ny !== undefined &&
        nx > 0 &&
        ny > 0 &&
        nx < size - 1 &&
        ny < size - 1 &&
        !cells[ny * size + nx],
    );
    if (!neighbours.length) {
      stack.pop();
      continue;
    }
    const [nx, ny] = neighbours[Math.floor(rand() * neighbours.length)]!;
    if (nx === undefined || ny === undefined) continue;
    const next = ny * size + nx;
    cells[next] = true;
    cells[((y + ny) / 2) * size + (x + nx) / 2] = true;
    stack.push(next);
  }
  const exit = 9 * size + 9;
  const dist = Array<number>(size * size).fill(-1);
  dist[start] = 0;
  const queue = [start];
  for (let q = 0; q < queue.length; q++) {
    const at = queue[q]!;
    for (const n of [at - 1, at + 1, at - size, at + size])
      if (cells[n] && dist[n] === -1) {
        dist[n] = (dist[at] ?? 0) + 1;
        queue.push(n);
      }
  }
  const open = queue
    .filter((n) => n !== start && n !== exit)
    .sort((a, b) => (dist[a] ?? 0) - (dist[b] ?? 0));
  const fragments = [
    open[Math.floor(open.length * 0.2)]!,
    open[Math.floor(open.length * 0.47)]!,
    open[Math.floor(open.length * 0.75)]!,
  ];
  return { size, cells, fragments, exit, start };
}
