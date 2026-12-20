import { describe, expect, it, vi } from "vitest";

// A future beard entry deliberately absent from the historical FACIAL list.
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
    beard: [
      { id: "none", label: "Aucune", file: null, status: "ready" },
      { id: "new-beard", label: "Nouvelle barbe", file: "nouvelle_barbe.png", status: "ready" },
      { id: "courte", label: "Barbe courte", file: "01_barbe_courte.png", status: "wip" },
    ],
  },
}));

import { DEFAULT_CONFIG, FACIAL, READY_FACIAL, normalizeConfig } from "@/lib/chroniques";
import { beardManifestEntry, readyBeardOptions } from "@/lib/beard-options";
import { resolveHeroLayers } from "@/lib/hero-layers";

describe("manifeste autonome de la barbe", () => {
  it("propose une nouvelle entrée ready sans liste historique ni mapping", () => {
    expect(FACIAL).toHaveLength(5);
    expect(FACIAL.some(({ id }) => id === "new-beard")).toBe(false);
    expect(readyBeardOptions()).toEqual([
      { id: "none", label: "Aucune" },
      { id: "new-beard", label: "Nouvelle barbe" },
    ]);
    expect(READY_FACIAL).toEqual(readyBeardOptions());
    expect(DEFAULT_CONFIG.h1.facial).toBe("none");
  });

  it("charge le fichier exact et conserve la couleur de HAIR_SWATCHES", () => {
    const hero = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", facial: "new-beard", hairSwatchId: "auburn" },
    }).h1;
    expect(beardManifestEntry(hero.facial)?.file).toBe("nouvelle_barbe.png");
    expect(resolveHeroLayers(hero, {
      beard: { nouvelle_barbe: "exact.png", "01_barbe_courte": "legacy.png" },
    })).toEqual([{ part: "beard", src: "exact.png", recolor: hero.hairColor }]);
    expect(resolveHeroLayers(hero, { beard: { "01_barbe_courte": "legacy.png" } })).toEqual([]);
  });

  it("garde la priorité à la variante dédiée à la couleur des cheveux", () => {
    const hero = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, facial: "new-beard", hairSwatchId: "auburn" },
    }).h1;
    expect(resolveHeroLayers(hero, {
      beard: { nouvelle_barbe_roux: "roux.png", nouvelle_barbe: "base.png" },
    })).toEqual([{ part: "beard", src: "roux.png" }]);
  });

  it("n'ajoute aucun calque pour une entrée sans fichier", () => {
    const hero = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, facial: "none" },
    }).h1;
    expect(beardManifestEntry(hero.facial)?.file).toBeNull();
    expect(resolveHeroLayers(hero, { beard: { nouvelle_barbe: "base.png" } })).toEqual([]);
  });

  it.each(["courte", "unknown", undefined])(
    "replie %s sur aucune barbe sans changer les prénoms",
    (facial) => {
      const config = normalizeConfig({
        ...DEFAULT_CONFIG,
        h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", facial },
        h2: { ...DEFAULT_CONFIG.h2, name: "Léa", facial: "new-beard" },
      });
      expect(config.h1.facial).toBe("none");
      expect(config.h2.facial).toBe("new-beard");
      expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
    },
  );
});
