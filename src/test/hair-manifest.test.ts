import { describe, expect, it, vi } from "vitest";

// A future manifest entry deliberately absent from the historical HAIR_STYLES list.
vi.mock("../assets/characters/manifest.json", () => ({
  default: {
    hair: [
      { id: "new-cut", label: "Nouvelle coupe", file: "nouvelle_coupe.png", status: "ready" },
      { id: "bun", label: "Chignon", file: "chignon_base.png", status: "ready" },
      { id: "fade", label: "Croisé", file: "croisé.png", status: "ready" },
      { id: "draft-cut", label: "En préparation", file: "draft.png", status: "wip" },
    ],
    clothes: [
      { id: "explorateur", label: "Manteau d'explorateur", file: "explorateur_base.png", tintable: false, status: "ready" },
      { id: "cuir", label: "Veste en cuir", file: "cuir_base.png", tintable: true, status: "wip" },
    ],
  },
}));

import { DEFAULT_CONFIG, HAIR_STYLES, normalizeConfig } from "@/lib/chroniques";
import { hairManifestEntry, readyHairOptions } from "@/lib/hair-options";
import { resolveHeroLayers } from "@/lib/hero-layers";

describe("manifeste autonome des coiffures", () => {
  it("propose une nouvelle entrée ready sans mapping ni liste historique", () => {
    expect(HAIR_STYLES.some(({ id }) => id === "new-cut")).toBe(false);
    expect(readyHairOptions()).toEqual([
      { id: "new-cut", label: "Nouvelle coupe" },
      { id: "bun", label: "Chignon" },
      { id: "fade", label: "Croisé" },
    ]);
    expect(DEFAULT_CONFIG.h1.hairStyle).toBe("new-cut");
  });

  it("conserve et rend une nouvelle coiffure avec le fichier exact du manifeste", () => {
    const hero = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", hairStyle: "new-cut" },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", hairStyle: "bun" },
    }).h1;
    expect(hero.hairStyle).toBe("new-cut");
    expect(hero.name).toBe("Thomas");
    expect(resolveHeroLayers(hero, {
      hair: { nouvelle_coupe: "exact.png", nouvelle_coupe_blond: "not-the-file.png" },
    })).toEqual([{ part: "hair", src: "exact.png", recolor: hero.hairColor }]);
    expect(resolveHeroLayers(hero, { hair: {} })).toEqual([]);
  });

  it.each([["chignon", "bun"], ["degrade", "fade"]])(
    "reconnaît l’ancien identifiant %s sans perdre sa coiffure active",
    (legacy, canonical) => {
      expect(hairManifestEntry(legacy)?.id).toBe(canonical);
      const config = normalizeConfig({
        ...DEFAULT_CONFIG,
        h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", hairStyle: legacy },
        h2: { ...DEFAULT_CONFIG.h2, name: "Léa" },
      });
      expect(config.h1.hairStyle).toBe(canonical);
      expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
    },
  );

  it.each(["draft-cut", "unknown", undefined])(
    "replie %s sur la première entrée ready du manifeste",
    (hairStyle) => {
      expect(normalizeConfig({
        ...DEFAULT_CONFIG,
        h1: { ...DEFAULT_CONFIG.h1, hairStyle },
      }).h1.hairStyle).toBe("new-cut");
    },
  );
});