import type { BossId } from "./chroniques";
export type Defense = "none" | "parry" | "dodge";
export function bossPhase(hp: number, max: number) {
  return hp <= max * 0.5 ? 2 : 1;
}
export function defenseOutcome(
  boss: BossId,
  defense: Defense,
  timing: number,
  phase: number,
  shield: boolean,
) {
  if (shield) return { damage: 0, counter: false, message: "Égide absorbe l'assaut." };
  const perfect = timing >= 0 && timing <= 0.55;
  if (defense === "dodge" && perfect)
    return {
      damage: 0,
      counter: boss === "architecte",
      message: "Esquive parfaite. Son cœur s'expose !",
    };
  if (defense === "parry" && perfect && boss === "sablier")
    return { damage: 0, counter: true, message: "Parade parfaite. Contre-attaque disponible !" };
  if (defense === "parry" && perfect)
    return {
      damage: phase === 2 ? 10 : 6,
      counter: false,
      message: "L'onde traverse ta garde. Esquive la prochaine.",
    };
  return {
    damage: phase === 2 ? 24 : 16,
    counter: false,
    message: "L'assaut vous touche. Attendez la lueur du télégraphe.",
  };
}
export function actionReady(now: number, last: number, cooldown = 0.6) {
  return now - last >= cooldown;
}

/** Clock anchored at the phase change, so a lower period never replays old impacts. */
export function combatTiming(elapsed: number, started: number, phase: number) {
  const period = phase === 2 ? 3.1 : 4;
  const time = Math.max(0, elapsed - started);
  return {
    cycle: Math.floor(time / period),
    step: time % period,
    impact: phase === 2 ? 1.85 : 2.35,
  };
}
export function strikeTarget(
  boss: BossId,
  hp: number,
  pillars: number,
  illusions: number,
  damage: number,
) {
  if (boss === "architecte" && pillars > 0)
    return { hp, pillars: Math.max(0, pillars - damage), blocked: "pillar" as const };
  if (illusions > 0) return { hp, pillars, blocked: "illusion" as const };
  return { hp: Math.max(0, hp - damage), pillars, blocked: null };
}
export const VICTORY_HOLD_SECONDS = 1.6;
