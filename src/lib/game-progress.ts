import type { Chronicle } from "./chroniques";

export const PROGRESS_KEY = "chroniques-game-progress-v1";
export type Checkpoint = {
  phase: "brief" | "memory" | "power";
  chapter: number;
  scores: number[];
  life: number;
  path: string;
  signature: string;
};
/** Local, resumable checkpoints, never a draft or an in-flight timer. */
export function parseCheckpoint(raw: string | null): Checkpoint | null {
  try {
    const p = JSON.parse(raw ?? "null") as Checkpoint | null;
    if (
      !p ||
      !["brief", "memory", "power"].includes(p.phase) ||
      !Number.isInteger(p.chapter) ||
      p.chapter < 0 ||
      p.chapter > 2 ||
      !Array.isArray(p.scores) ||
      p.scores.some((s) => !Number.isFinite(s) || s < 0 || s > 100) ||
      p.scores.length !==
        (p.phase === "brief" ? p.chapter : p.phase === "memory" ? p.chapter + 1 : 3) ||
      !Number.isFinite(p.life) ||
      p.life < 0 ||
      p.life > 100 ||
      typeof p.signature !== "string" ||
      !p.signature ||
      typeof p.path !== "string" ||
      !/^\/(aventure|play\/[A-Za-z0-9_-]+)(#[A-Za-z0-9_-]+)?$/.test(p.path)
    )
      return null;
    return p;
  } catch {
    return null;
  }
}
export function chronicleSignature(config: Chronicle) {
  return JSON.stringify(config);
}
