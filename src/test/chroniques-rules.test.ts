import { describe, expect, it } from "vitest";
import {
  DEFAULT_CONFIG,
  SKINS,
  HAIR_STYLES,
  HAIR_COLORS,
  OUTFITS,
  TRIALS,
  applyBond,
  computePower,
  computeRank,
  embellish,
  moveTrial,
  normalizeConfig,
  toggleTrial,
} from "@/lib/chroniques";
import { decodeGame, encodeGame, loadLocalGame } from "@/lib/share";
import {
  generateMaze,
  infiltrationScore,
  inVision,
  mazeScore,
  quizScore,
  rhythmJudgement,
  rhythmScore,
  runeScore,
  VEILLE,
  veilleGuards,
  veilleSeen,
} from "@/lib/trial-rules";
import { bossPhase, defenseOutcome, actionReady } from "@/lib/combat-rules";
describe("Chroniques creation", () => {
  it("offers six trials, eight skins, thirteen cuts, ten colors and eight outfits", () => {
    expect(TRIALS).toHaveLength(6);
    expect(SKINS).toHaveLength(8);
    expect(HAIR_STYLES.length).toBeGreaterThanOrEqual(12);
    expect(HAIR_COLORS).toHaveLength(10);
    expect(OUTFITS).toHaveLength(8);
  });
  it("never selects more than three trials or duplicates", () => {
    expect(toggleTrial(["veille", "runes", "arcanes"], "harmonie")).toEqual([
      "veille",
      "runes",
      "arcanes",
    ]);
    expect(toggleTrial(["veille"], "veille")).toEqual([]);
    expect(toggleTrial(["veille"], "runes")).toEqual(["veille", "runes"]);
  });
  it("orders selected trials", () => {
    expect(moveTrial(["veille", "harmonie", "arcanes"], 0, 1)).toEqual([
      "harmonie",
      "veille",
      "arcanes",
    ]);
  });
  it("keeps local embellished anecdotes at 140 characters", () => {
    for (let i = 0; i < 8; i++)
      expect(embellish("Souvenir merveilleux ".repeat(20), i).length).toBeLessThanOrEqual(140);
    expect(embellish("", 0)).toBe("");
  });
  it("keeps heroes while adapting the family story", () => {
    const c = applyBond(DEFAULT_CONFIG, "family");
    expect(c.h1).toEqual(DEFAULT_CONFIG.h1);
    expect(c.quiz).toHaveLength(4);
    expect(c.victoryMessage).toContain("famille");
  });
  it("roundtrips a creation and removes old avatar photo fields", () => {
    const old = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, photo: "secret" },
    });
    expect(old.h1).not.toHaveProperty("photo");
    expect(decodeGame(encodeGame(old))).toEqual(old);
    expect(decodeGame("not-valid-!")).toBeNull();
  });
  it("fills invalid trial selections and migrates legacy names", () => {
    const c = normalizeConfig({ p1: "Sam", p2: "Jo", trials: ["veille", "veille", "bad"] });
    expect(c.h1.name).toBe("Sam");
    expect(c.trials).toHaveLength(3);
    expect(new Set(c.trials).size).toBe(3);
  });
});
describe("scores and power", () => {
  it("weights later scores more", () => {
    expect(computePower([60, 80, 100])).toMatchObject({
      average: 83,
      index: 847,
      damage: 18,
      startCharge: 50,
    });
  });
  it("unlocks the three duo skills at 40, 60 and 80 percent", () => {
    expect(computePower([39, 39, 39]).skills).toEqual([]);
    expect(computePower([40, 40, 40]).skills).toEqual(["sync"]);
    expect(computePower([60, 60, 60]).skills).toEqual(["sync", "aegis"]);
    expect(computePower([80, 80, 80]).skills).toEqual(["sync", "aegis", "crit"]);
  });
  it("scores stealth penalties and actual progress", () => {
    expect(infiltrationScore(0, 8, true, 1)).toBe(100);
    expect(infiltrationScore(2, 8, true, 1)).toBe(60);
    expect(infiltrationScore(0, 8, false, 0)).toBe(0);
    expect(inVision(2, 0, 0, 0, 0)).toBe(true);
    expect(inVision(-2, 0, 0, 0, 0)).toBe(false);
  });
  it("scores rune precision and time", () => {
    expect(runeScore(6, 9, 10)).toBe(100);
    expect(runeScore(6, 11, 14)).toBe(86);
    expect(runeScore(0, 9, 10)).toBe(0);
  });
  it("judges rhythm timing precisely", () => {
    expect(rhythmJudgement(0.1)).toBe(1);
    expect(rhythmJudgement(-0.23)).toBe(0.6);
    expect(rhythmJudgement(0.4)).toBe(0);
  });
  it("rewards uninterrupted musical combos, with a perfect score capped at 100", () => {
    expect(rhythmScore(Array(10).fill(1), Array(10).fill(1))).toBe(100);
    expect(rhythmScore([1, 1, 1, 1, 1, 0, 0, 0, 0, 0], Array(10).fill(1))).toBeGreaterThan(
      rhythmScore([1, 0, 1, 0, 1, 0, 1, 0, 1, 0], Array(10).fill(1)),
    );
    expect(rhythmScore(Array(10).fill(0), Array(10).fill(1))).toBe(0);
  });
  it("rewards fast correct quiz answers only", () => {
    expect(quizScore(true, 5)).toBe(100);
    expect(quizScore(true, 0)).toBe(65);
    expect(quizScore(false, 5)).toBe(0);
  });
  it("requires fragments and exit for a perfect maze score", () => {
    expect(mazeScore(3, true, 0, 15)).toBe(100);
    expect(mazeScore(2, false, 1, 20)).toBe(35);
  });
  it("assigns the final S A B C rank", () => {
    expect(computeRank(100, 100).rank).toBe("S");
    expect(computeRank(80, 80).rank).toBe("A");
    expect(computeRank(60, 60).rank).toBe("B");
    expect(computeRank(0, 0).rank).toBe("C");
  });
});
describe("maze generation", () => {
  it("generates deterministic reachable fragments and exit", () => {
    const m = generateMaze("ThomasLéa");
    expect(m).toEqual(generateMaze("ThomasLéa"));
    expect(new Set(m.fragments).size).toBe(3);
    const visited = new Set([m.start]),
      queue = [m.start];
    for (let i = 0; i < queue.length; i++) {
      const n = queue[i]!;
      for (const v of [n - 1, n + 1, n - m.size, n + m.size])
        if (m.cells[v] && !visited.has(v)) {
          visited.add(v);
          queue.push(v);
        }
    }
    for (const v of [...m.fragments, m.exit]) expect(visited.has(v)).toBe(true);
  });
});
describe("boss tactics", () => {
  it("enters rage at half HP", () => {
    expect(bossPhase(171, 340)).toBe(1);
    expect(bossPhase(170, 340)).toBe(2);
  });
  it("requires a timely dodge for shockwaves and parry for spectral blades", () => {
    expect(defenseOutcome("architecte", "dodge", 0.3, 1, false)).toMatchObject({
      damage: 0,
      counter: true,
    });
    expect(defenseOutcome("sablier", "parry", 0.3, 2, false)).toMatchObject({
      damage: 0,
      counter: true,
    });
    expect(defenseOutcome("architecte", "parry", 0.3, 2, false).damage).toBe(10);
    expect(defenseOutcome("sablier", "parry", 1, 2, false).damage).toBe(24);
  });
  it("aegis absorbs one attack and attacks have a cooldown", () => {
    expect(defenseOutcome("architecte", "none", 9, 2, true).damage).toBe(0);
    expect(actionReady(0.3, 0)).toBe(false);
    expect(actionReady(0.7, 0)).toBe(true);
  });
});
describe("Souvenir photos", () => {
  const photo = "data:image/jpeg;base64,/9j/4AAQSkZJRg==";
  it("keeps an optional photo per memory and stays valid without any", () => {
    const withPhoto = normalizeConfig({
      ...DEFAULT_CONFIG,
      memories: DEFAULT_CONFIG.memories.map((m, i) => (i === 1 ? { ...m, photo } : m)),
    });
    expect(withPhoto.memories[1]?.photo).toBe(photo);
    expect(withPhoto.memories[0]).not.toHaveProperty("photo");
    expect(DEFAULT_CONFIG.memories.every((m) => m.photo === undefined)).toBe(true);
  });
  it("drops anything that is not a light embedded picture", () => {
    for (const bad of ["https://example.com/a.jpg", "data:text/html;base64,AAAA", 12]) {
      const c = normalizeConfig({
        ...DEFAULT_CONFIG,
        memories: DEFAULT_CONFIG.memories.map((m) => ({ ...m, photo: bad })),
      });
      expect(c.memories.some((m) => "photo" in m)).toBe(false);
    }
    const huge = photo + "A".repeat(300000);
    const c = normalizeConfig({
      ...DEFAULT_CONFIG,
      memories: [{ title: "t", text: "x", photo: huge }],
    });
    expect(c.memories[0]).not.toHaveProperty("photo");
  });
  it("keeps photos when the bond changes its example texts", () => {
    const base = normalizeConfig({
      ...DEFAULT_CONFIG,
      memories: DEFAULT_CONFIG.memories.map((m) => ({ ...m, photo })),
    });
    expect(applyBond(base, "family").memories.every((m) => m.photo === photo)).toBe(true);
  });
  it("opens the demo without any link payload", () => {
    expect(loadLocalGame("demo", "")).toEqual(DEFAULT_CONFIG);
  });
});
describe("Rebalanced trials", () => {
  it("gives the runes ten more seconds than the other 20-second trials", () => {
    expect(TRIALS.find((t) => t.id === "runes")?.seconds).toBe("30");
    expect(TRIALS.find((t) => t.id === "veille")?.seconds).toBe("20");
  });
  it("describes the rhythm trial with short taps only", () => {
    const harmonie = TRIALS.find((t) => t.id === "harmonie")!;
    expect(`${harmonie.objective} ${harmonie.controls}`).not.toMatch(/mainti|longue/i);
  });
  it("guards the forest with four sentinels and only three covers", () => {
    expect(veilleGuards(0)).toHaveLength(4);
    expect(VEILLE.hides).toHaveLength(3);
    for (const [x, y] of VEILLE.hides) expect(veilleSeen(x, y, 3)).toBe(false);
  });
  it("never spots the hero waiting at the start", () => {
    for (let t = 0; t < 20; t += 0.04)
      expect(veilleSeen(VEILLE.start.x, VEILLE.start.y, t)).toBe(false);
  });
  it("catches a hero who rushes straight to the refuge", () => {
    const wall = (x: number, y: number) => VEILLE.walls.some(([a, b]) => a === x && b === y);
    const rush = (first: 0 | 1, t0: number) => {
      let x = VEILLE.start.x,
        y = VEILLE.start.y,
        t = t0,
        last = -2,
        alerts = 0;
      for (let i = 0; i < 18; i++) {
        const horizontal = i % 2 === first;
        const nx = horizontal ? x + 1 : x,
          ny = horizontal ? y : y - 1;
        if (!wall(nx, ny)) [x, y] = [nx, ny];
        for (let k = 0; k < 3; k++) {
          if (t - last > 1.5 && veilleSeen(x, y, t)) {
            last = t;
            alerts++;
          }
          t += 0.04;
        }
      }
      return alerts;
    };
    for (let t0 = 0; t0 < 6; t0 += 0.5) {
      expect(rush(0, t0)).toBeGreaterThan(0);
      expect(rush(1, t0)).toBeGreaterThan(0);
    }
  });
});
