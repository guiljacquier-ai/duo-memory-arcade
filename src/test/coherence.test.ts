import { describe, expect, it } from "vitest";
import {
  DEFAULT_CONFIG,
  applyBond,
  computeSummary,
  defaultVictoryMessage,
  victoryMessageFor,
  normalizeConfig,
  embellish,
  MAX_TEXT,
} from "@/lib/chroniques";
import { combatTiming, strikeTarget, VICTORY_HOLD_SECONDS } from "@/lib/combat-rules";
import { parseCheckpoint, chronicleSignature } from "@/lib/game-progress";

describe("coherent names and final summary", () => {
  const config = {
    ...DEFAULT_CONFIG,
    h1: { ...DEFAULT_CONFIG.h1, name: "aLiCe" },
    h2: { ...DEFAULT_CONFIG.h2, name: "ÉLoÏse" },
  };
  it("migrates only the untouched legacy greeting with exact user case", () => {
    expect(victoryMessageFor(config)).toContain("ÉLoÏse,");
    expect(victoryMessageFor(config)).not.toContain("Léa");
  });
  it("keeps a personal message mentioning Léa verbatim", () => {
    expect(
      victoryMessageFor({ ...config, victoryMessage: "Léa nous a présentés. Merci, ÉLoÏse !" }),
    ).toBe("Léa nous a présentés. Merci, ÉLoÏse !");
  });
  it("keeps hero case and adapts the default when changing bonds or filling absent text", () => {
    expect(applyBond(config, "love").victoryMessage).toBe(defaultVictoryMessage("love", "ÉLoÏse"));
    expect(normalizeConfig({ ...config, victoryMessage: undefined }).victoryMessage).toContain(
      "ÉLoÏse,",
    );
    expect(normalizeConfig(config).h1.name).toBe("aLiCe");
  });
  it("uses the same weighted success and life-based final rank for every output", () => {
    const summary = computeSummary([60, 80, 100], 20);
    expect(summary).toMatchObject({ power: { average: 83, index: 847 }, final: 64, rank: "B" });
    expect(computeSummary([100, 100, 100], 100)).toMatchObject({ final: 100, rank: "S" });
  });
  it("does not double punctuation when a rewritten memory is truncated", () => {
    const result = embellish("Une partie de Uno".repeat(50), 2);
    expect(result.length).toBeLessThanOrEqual(MAX_TEXT);
    expect(result).not.toMatch(/…[.…]|\.{2}/);
  });
});

describe("synchronized combat", () => {
  it("breaks the pillar before damage reaches the guardian", () => {
    expect(strikeTarget("architecte", 340, 20, 0, 50)).toEqual({
      hp: 340,
      pillars: 0,
      blocked: "pillar",
    });
    expect(strikeTarget("architecte", 340, 0, 0, 50)).toEqual({
      hp: 290,
      pillars: 0,
      blocked: null,
    });
  });
  it("anchors the faster phase instead of replaying an old impact", () => {
    expect(combatTiming(15, 15, 2)).toEqual({ cycle: 0, step: 0, impact: 1.85 });
    expect(combatTiming(16, 15, 2).step).toBe(1);
  });
  it("clamps KO to zero and preserves a visible victory beat", () => {
    expect(strikeTarget("architecte", 10, 0, 0, 50).hp).toBe(0);
    expect(VICTORY_HOLD_SECONDS).toBe(1.6);
  });
  it("keeps the other boss illusion protection", () => {
    expect(strikeTarget("sablier", 340, 0, 1, 50)).toEqual({
      hp: 340,
      pillars: 0,
      blocked: "illusion",
    });
  });
});

describe("real local checkpoints only", () => {
  const saved = {
    phase: "brief",
    chapter: 0,
    scores: [],
    life: 100,
    path: "/aventure",
    signature: chronicleSignature(DEFAULT_CONFIG),
  };
  it("does not count a draft, corrupt save or prologue as an adventure in progress", () => {
    for (const raw of [
      null,
      "broken",
      JSON.stringify(DEFAULT_CONFIG),
      JSON.stringify({ ...saved, phase: "prologue" }),
    ])
      expect(parseCheckpoint(raw)).toBeNull();
  });
  it("resumes a valid chapter and rejects incoherent scores or external destinations", () => {
    expect(parseCheckpoint(JSON.stringify(saved))).toEqual(saved);
    expect(parseCheckpoint(JSON.stringify({ ...saved, phase: "power" }))).toBeNull();
    expect(parseCheckpoint(JSON.stringify({ ...saved, path: "https://example.org" }))).toBeNull();
  });
});
