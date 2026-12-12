import { describe, expect, it } from "vitest";
import { DEFAULT_CONFIG, MAX_TEXT, applyDuoMode, calculateAttack, embellish, normalizeConfig, selectGameForSlot } from "@/lib/joueur2";
import { decodeGame, encodeGame } from "@/lib/share";

describe("JOUEUR 2 rules", () => {
  it("keeps every embellished memory at or under 140 characters", () => {
    for (let variant = 0; variant < 8; variant++) {
      expect(embellish("Un souvenir ".repeat(20), variant).length).toBeLessThanOrEqual(MAX_TEXT);
    }
  });

  it("keeps exactly three unique games when a duplicate is swapped", () => {
    const selected = selectGameForSlot(["home", "rhythm", "pairs"], 0, "pairs");
    expect(selected).toEqual(["pairs", "rhythm", "home"]);
    expect(new Set(selected).size).toBe(3);
  });

  it("turns three perfect scores into 40 ATK and 30% critical chance", () => {
    expect(calculateAttack([100, 100, 100])).toMatchObject({ average: 100, atk: 40, criticalChance: 30 });
  });

  it("turns three zero scores into 10 ATK and 5% critical chance", () => {
    expect(calculateAttack([0, 0, 0])).toMatchObject({ average: 0, atk: 10, criticalChance: 5 });
  });

  it("adapts the examples to friendship while keeping the chosen names", () => {
    const config = applyDuoMode(DEFAULT_CONFIG, "friendship");
    expect(config.mode).toBe("friendship");
    expect(config.p1).toBe(DEFAULT_CONFIG.p1);
    expect(config.finalMessage).toContain("partenaire de jeu");
  });

  it("round-trips a complete creation through an autonomous link", () => {
    const config = applyDuoMode({ ...DEFAULT_CONFIG, p2: "Chloé" }, "family");
    expect(decodeGame(encodeGame(config))).toEqual(normalizeConfig(config));
  });

  it("migrates an old save without losing its quiz or defaulting to an invalid selection", () => {
    const migrated = normalizeConfig({ p1: "Sam", quiz: { question: "Notre question ?", choices: ["A", "B", "C"], correct: 2 } });
    expect(migrated.p1).toBe("Sam");
    expect(migrated.quiz.question).toBe("Notre question ?");
    expect(migrated.selectedGames).toHaveLength(3);
  });
});
