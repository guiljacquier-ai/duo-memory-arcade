import { describe, expect, it, vi } from "vitest";

// A future outfit deliberately absent from the historical OUTFITS list.
vi.mock("../assets/characters/manifest.json", () => ({
  default: {
    hair: [
      { id: "bun", label: "Chignon", file: "chignon_base.png", status: "ready" },
    ],
    clothes: [
      { id: "new-outfit", label: "Nouvelle tenue", file: "nouvelle_tenue.png", tintable: true, status: "ready" },
      { id: "explorateur", label: "Manteau d'explorateur", file: "explorateur_base.png", tintable: false, status: "ready" },
      { id: "cuir", label: "Veste en cuir", file: "cuir_base.png", tintable: true, status: "wip" },
    ],
  },
}));

import { DEFAULT_CONFIG, OUTFITS, normalizeConfig } from "@/lib/chroniques";
import { outfitManifestEntry, readyOutfitOptions } from "@/lib/outfit-options";
import { resolveHeroLayers } from "@/lib/hero-layers";

describe("manifeste autonome des tenues", () => {
  it("propose une nouvelle entrée ready sans mapping ni liste historique", () => {
    expect(OUTFITS).toHaveLength(8);
    expect(OUTFITS.some(({ id }) => id === "new-outfit")).toBe(false);
    expect(readyOutfitOptions()).toEqual([
      { id: "new-outfit", label: "Nouvelle tenue" },
      { id: "explorateur", label: "Manteau d'explorateur" },
    ]);
    expect(DEFAULT_CONFIG.h1.outfit).toBe("new-outfit");
  });

  it("charge le fichier exact et teinte uniquement une tenue tintable", () => {
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", outfit: "new-outfit", outfitColor: "#123456" },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", outfit: "explorateur" },
    });
    expect(resolveHeroLayers(config.h1, {
      clothes: { nouvelle_tenue: "exact.png", autre_fichier: "other.png" },
    })).toEqual([{
      part: "clothes",
      src: "exact.png",
      tint: { color: "#123456", strength: 0.35, brightness: 1 },
    }]);
    expect(resolveHeroLayers(config.h2, {
      clothes: { explorateur_base: "plain.png" },
    })).toEqual([{ part: "clothes", src: "plain.png" }]);
    expect(resolveHeroLayers(config.h1, { clothes: {} })).toEqual([]);
    expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
  });

  it("conserve un ancien identifiant encore ready", () => {
    expect(outfitManifestEntry("explorateur")?.file).toBe("explorateur_base.png");
    expect(outfitManifestEntry("cuir")?.id).toBe("explorateur");
    expect(normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, outfit: "explorateur" },
    }).h1.outfit).toBe("explorateur");
    expect(normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, outfit: "cuir" },
    }).h1.outfit).toBe("explorateur");
  });

  it.each(["unknown", undefined])(
    "replie %s sur la première tenue ready du manifeste",
    (outfit) => {
      expect(normalizeConfig({
        ...DEFAULT_CONFIG,
        h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", outfit },
      }).h1.outfit).toBe("new-outfit");
    },
  );
});
