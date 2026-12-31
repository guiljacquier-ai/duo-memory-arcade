import { describe, expect, it, vi } from "vitest";

const fixture = vi.hoisted(() => ({ skin: [] as unknown }));
vi.mock("../assets/characters/manifest.json", () => ({
  default: { get skin() { return fixture.skin; } },
}));

describe("repli de la peau", () => {
  it("replie sur la première entrée disponible si originale est absente", async () => {
    fixture.skin = [
      { id: "first", label: "Première", file: "first.png", tintable: false, status: "ready" },
      { id: "wip", label: "En cours", file: "wip.png", tintable: false, status: "wip" },
    ];
    vi.resetModules();
    const { availableSkinOptions, normalizeSkinId } = await import("@/lib/skin-options");
    expect(availableSkinOptions().map(({ id }) => id)).toEqual(["first"]);
    expect(normalizeSkinId("unknown")).toBe("first");
    expect(normalizeSkinId("wip")).toBe("first");
  });

  it("utilise la première entrée disponible même sans entrée prête", async () => {
    fixture.skin = [{ id: "first", label: "Première", file: "first.png", tintable: false, status: "wip" }];
    vi.resetModules();
    const { normalizeSkinId } = await import("@/lib/skin-options");
    expect(normalizeSkinId(undefined)).toBe("first");
  });

  it("tolère un manifeste vide", async () => {
    fixture.skin = [];
    vi.resetModules();
    const { availableSkinOptions, normalizeSkinId } = await import("@/lib/skin-options");
    expect(availableSkinOptions()).toEqual([]);
    expect(normalizeSkinId("unknown")).toBe("");
  });
});