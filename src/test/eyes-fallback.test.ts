import { describe, expect, it, vi } from "vitest";

const fixture = vi.hoisted(() => ({ eyes: [] as unknown }));
vi.mock("../assets/characters/manifest.json", () => ({
  default: { hair: [], clothes: [], get eyes() { return fixture.eyes; } },
}));

describe("repli des yeux sans entrée ready", () => {
  it("utilise le premier élément disponible sans proposer les autres wip", async () => {
    fixture.eyes = [
      { id: "first", label: "Premier regard", file: "first.png", tintable: false, status: "wip" },
      { id: "second", label: "Second regard", file: "second.png", tintable: true, status: "wip" },
    ];
    vi.resetModules();
    const { ATELIER_EYES_OPTIONS, DEFAULT_CONFIG, READY_EYES, normalizeConfig } = await import("@/lib/chroniques");
    expect(READY_EYES).toEqual([]);
    expect(ATELIER_EYES_OPTIONS).toEqual([{ id: "first", label: "Premier regard" }]);
    expect(DEFAULT_CONFIG.h1.eyes).toBe("first");
    expect(normalizeConfig({ ...DEFAULT_CONFIG, h1: { ...DEFAULT_CONFIG.h1, eyes: "second" } }).h1.eyes).toBe("first");
  });

  it.each([[], undefined, { default: "first", items: [] }])("tolère une section vide ou non tabulaire (%j)", async (eyes) => {
    fixture.eyes = eyes;
    vi.resetModules();
    const { ATELIER_EYES_OPTIONS, DEFAULT_CONFIG, normalizeConfig } = await import("@/lib/chroniques");
    const { resolveHeroLayers } = await import("@/lib/hero-layers");
    expect(ATELIER_EYES_OPTIONS).toEqual([]);
    const hero = normalizeConfig({ ...DEFAULT_CONFIG, h1: { ...DEFAULT_CONFIG.h1, eyes: "unknown" } }).h1;
    expect(hero.eyes).toBe("");
    expect(resolveHeroLayers(hero, { eyes: { unknown: "unused.png" } })).toEqual([]);
  });
});