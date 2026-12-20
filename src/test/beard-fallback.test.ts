import { describe, expect, it, vi } from "vitest";

vi.mock("../assets/characters/manifest.json", () => ({
  default: {
    hair: [
      { id: "bun", label: "Chignon", file: "chignon_base.png", status: "ready" },
    ],
    clothes: [
      { id: "explorateur", label: "Manteau d'explorateur", file: "cuir_base.png", tintable: false, status: "ready" },
    ],
    eyebrow: [
      { id: "fins", label: "Fins", file: "eyebrow_doux.png", status: "ready" },
    ],
  },
}));

import { DEFAULT_CONFIG, FACIAL, READY_FACIAL, normalizeConfig } from "@/lib/chroniques";
import { resolveHeroLayers } from "@/lib/hero-layers";

describe("repli de la barbe sans section dans le manifeste", () => {
  it("conserve les cinq options historiques dans le modèle et replie sur aucune", () => {
    expect(FACIAL).toHaveLength(5);
    expect(READY_FACIAL).toEqual([]);
    expect(DEFAULT_CONFIG.h1.facial).toBe("none");
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", facial: "courte" },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", facial: "unknown" },
    });
    expect([config.h1.facial, config.h2.facial]).toEqual(["none", "none"]);
    expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
    expect(resolveHeroLayers(config.h1, { beard: { "01_barbe_courte": "legacy.png" } })).toEqual([]);
  });
});
