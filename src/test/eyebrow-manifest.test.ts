import { describe, expect, it, vi } from "vitest";

// A future eyebrow entry deliberately absent from the historical BROWS list.
vi.mock("../assets/characters/manifest.json", () => ({
  default: {
    hair: [
      { id: "bun", label: "Chignon", file: "chignon_base.png", status: "ready" },
    ],
    clothes: [
      { id: "explorateur", label: "Manteau d'explorateur", file: "cuir_base.png", tintable: false, status: "ready" },
    ],
    eyebrow: [
      { id: "new-brow", label: "Nouveaux sourcils", file: "nouveau_sourcil.png", status: "ready" },
      { id: "epais", label: "Épais", file: "04_fin_droit.png", status: "ready" },
      { id: "fins", label: "Fins", file: "01_fin_naturel.png", status: "wip" },
    ],
  },
}));

import { BROWS, DEFAULT_CONFIG, READY_BROWS, normalizeConfig } from "@/lib/chroniques";
import { eyebrowManifestEntry, readyEyebrowOptions } from "@/lib/eyebrow-options";
import { resolveHeroLayers } from "@/lib/hero-layers";

describe("manifeste autonome des sourcils", () => {
  it("propose une nouvelle entrée ready sans liste historique ni mapping", () => {
    expect(BROWS).toHaveLength(4);
    expect(BROWS.some(({ id }) => id === "new-brow")).toBe(false);
    expect(readyEyebrowOptions()).toEqual([
      { id: "new-brow", label: "Nouveaux sourcils" },
      { id: "epais", label: "Épais" },
    ]);
    expect(READY_BROWS).toEqual(readyEyebrowOptions());
    expect(DEFAULT_CONFIG.h1.brows).toBe("new-brow");
  });

  it("charge le fichier exact et conserve la couleur de HAIR_SWATCHES", () => {
    const hero = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", brows: "new-brow", hairSwatchId: "auburn" },
    }).h1;
    expect(eyebrowManifestEntry(hero.brows)?.file).toBe("nouveau_sourcil.png");
    expect(resolveHeroLayers(hero, {
      eyebrow: { nouveau_sourcil: "exact.png", "04_fin_droit": "legacy.png" },
    })).toEqual([{ part: "eyebrow", src: "exact.png", recolor: hero.hairColor }]);
    expect(resolveHeroLayers(hero, { eyebrow: { "04_fin_droit": "legacy.png" } })).toEqual([]);
  });

  it("garde la priorité à la variante dédiée à la couleur des cheveux", () => {
    const hero = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, brows: "new-brow", hairSwatchId: "auburn" },
    }).h1;
    expect(resolveHeroLayers(hero, {
      eyebrow: { nouveau_sourcil_roux: "roux.png", nouveau_sourcil: "base.png" },
    })).toEqual([{ part: "eyebrow", src: "roux.png" }]);
  });

  it.each(["fins", "unknown", undefined])(
    "replie %s sur le premier sourcil ready sans changer les prénoms",
    (brows) => {
      const config = normalizeConfig({
        ...DEFAULT_CONFIG,
        h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", brows },
        h2: { ...DEFAULT_CONFIG.h2, name: "Léa" },
      });
      expect(config.h1.brows).toBe("new-brow");
      expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
    },
  );
});
