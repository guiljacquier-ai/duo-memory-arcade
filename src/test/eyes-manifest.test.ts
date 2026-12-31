import { describe, expect, it, vi } from "vitest";

vi.mock("../assets/characters/manifest.json", () => ({
  default: {
    hair: [],
    clothes: [],
    skin: [
      { id: "originale", label: "Originale", file: "calque_2_clair_beige.png", tintable: false, status: "ready" },
    ],
    eyes: [
      { id: "draft", label: "Brouillon", file: "draft.png", tintable: true, status: "wip" },
      { id: "02_ronds", label: "Amande sombre", file: "02_ronds.png", tintable: true, status: "ready" },
      { id: "new-eyes", label: "Nouveau regard", file: "nouveau_regard.png", tintable: false, status: "ready" },
    ],
  },
}));

import { ATELIER_EYES_OPTIONS, DEFAULT_CONFIG, EYES, READY_EYES, normalizeConfig } from "@/lib/chroniques";
import { eyesManifestEntry, readyEyesOptions } from "@/lib/eyes-options";
import { LAYER_ORDER, resolveHeroLayers } from "@/lib/hero-layers";

describe("manifeste autonome des yeux", () => {
  it("propose toutes les entrées ready sans mapping historique", () => {
    expect(EYES).toHaveLength(5);
    expect(readyEyesOptions()).toEqual([
      { id: "02_ronds", label: "Amande sombre" },
      { id: "new-eyes", label: "Nouveau regard" },
    ]);
    expect(READY_EYES).toEqual(readyEyesOptions());
    expect(ATELIER_EYES_OPTIONS).toEqual(READY_EYES);
    expect(DEFAULT_CONFIG.h1.eyes).toBe("02_ronds");
    expect(DEFAULT_CONFIG.h2.eyes).toBe("02_ronds");
  });

  it.each(["amande", "draft", "unknown", undefined])("replie %s sur le premier ready", (eyes) => {
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", eyes },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", eyes: "new-eyes" },
    });
    expect([config.h1.eyes, config.h2.eyes]).toEqual(["02_ronds", "new-eyes"]);
    expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
    expect(normalizeConfig(config).h2.eyes).toBe("new-eyes");
  });

  it("charge le fichier exact et applique uniquement eyeColor si tintable", () => {
    const hero = { ...DEFAULT_CONFIG.h1, eyes: "02_ronds", eyeColor: "#2E5B7A" };
    const catalog = { eyes: { "02_ronds": "exact.png", "02_ronds_bleus": "old.png" } };
    expect(eyesManifestEntry(hero.eyes)?.file).toBe("02_ronds.png");
    const expected = [{ part: "eyes", src: "exact.png", tint: { color: "#2E5B7A", strength: 1, brightness: 1 } }];
    expect(resolveHeroLayers(hero, catalog)).toEqual(expected);
    expect(resolveHeroLayers({ ...hero, hairSwatchId: "plum", hairColor: "#FFFFFF" }, catalog)).toEqual(expected);
    expect(resolveHeroLayers({ ...hero, eyeColor: "#4F6B3A" }, catalog)[0]?.tint?.color).toBe("#4F6B3A");
  });

  it("garde le PNG non teintable intact quelle que soit la couleur des yeux", () => {
    const catalog = { eyes: { nouveau_regard: "original.png" } };
    for (const eyeColor of ["#4F6B3A", "#2E5B7A"])
      expect(resolveHeroLayers({ ...DEFAULT_CONFIG.h1, eyes: "new-eyes", eyeColor }, catalog))
        .toEqual([{ part: "eyes", src: "original.png" }]);
  });

  it("omet proprement les fichiers absents et conserve l’ordre des calques", () => {
    expect(resolveHeroLayers(DEFAULT_CONFIG.h1, { eyes: { "02_ronds_bleus": "old.png" } })).toEqual([]);
    const layers = resolveHeroLayers(DEFAULT_CONFIG.h1, {
      shadow: { shadow: "shadow.png" },
      skin: { calque_2_clair_beige: "skin.png" },
      eyes: { "02_ronds": "eyes.png" },
    });
    expect(layers.map(({ part }) => part)).toEqual(["shadow", "skin", "eyes"]);
    expect(LAYER_ORDER).toEqual(["shadow", "skin", "eyes", "eyebrow", "clothes", "beard", "hair"]);
  });
});