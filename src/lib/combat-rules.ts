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
