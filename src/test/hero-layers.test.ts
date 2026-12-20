import { describe, expect, it } from "vitest";
import { DEFAULT_CONFIG, FACIAL, HAIR_STYLES, OUTFITS, type Hero } from "@/lib/chroniques";
import {
  LAYER_CATALOG,
  LAYER_ORDER,
  resolveHeroLayers,
  type LayerCatalog,
} from "@/lib/hero-layers";

const base: Hero = { ...DEFAULT_CONFIG.h1, name: "Bob" };
const parts = (h: Hero, catalog?: LayerCatalog) => resolveHeroLayers(h, catalog).map((l) => l.part);
const layer = (h: Hero, part: string) => resolveHeroLayers(h).find((l) => l.part === part);

describe("calques des héros", () => {
  it("empile peau, yeux, sourcils, tenue, barbe puis cheveux", () => {
    const order = parts({ ...base, facial: "courte", hairStyle: "court" });
    expect(order).toEqual(["skin", "eyes", "eyebrow", "clothes", "beard", "hair"]);
    expect(order).toEqual(LAYER_ORDER.filter((p) => order.includes(p)));
  });

  it("n'affiche pas de barbe quand l'option est « aucune »", () => {
    expect(parts({ ...base, facial: "none" })).not.toContain("beard");
  });

  it("n'utilise que des fichiers réellement présents, sans accessoire ni lunettes", () => {
    const urls = new Set(Object.values(LAYER_CATALOG).flatMap((f) => Object.values(f)));
    for (const hairStyle of HAIR_STYLES)
      for (const facial of FACIAL)
        for (const outfit of OUTFITS) {
          const layers = resolveHeroLayers({
            ...base,
            hairStyle: hairStyle.id,
            facial: facial.id,
            outfit: outfit.id,
            glasses: "rondes",
            accessory: "lanterne",
          });
          for (const l of layers) expect(urls.has(l.src)).toBe(true);
          expect(layers.some((l) => l.part === "clothes")).toBe(true);
        }
  });

  it("accorde cheveux, barbe et sourcils à la même couleur dédiée", () => {
    const hero: Hero = { ...base, hairColor: "#B5522E", facial: "barbe", hairStyle: "longs" };
    for (const part of ["hair", "beard", "eyebrow"]) {
      const l = layer(hero, part);
      expect(l?.src).toBe(
        Object.entries(LAYER_CATALOG[part] ?? {}).find(
          ([name, url]) => name.endsWith("_roux") && url === l?.src,
        )?.[1],
      );
      expect(l?.tint).toBeUndefined();
    }
  });

  it("teinte les trois calques avec la même couleur quand aucune variante n'existe", () => {
    const hero: Hero = { ...base, hairColor: "#3E2A52", facial: "bouc", hairStyle: "afro" };
    for (const part of ["hair", "beard", "eyebrow"])
      expect(layer(hero, part)?.tint?.color).toBe("#3E2A52");
  });

  it("ignore proprement une option dont le PNG manque", () => {
    const catalog: LayerCatalog = { skin: { calque_2_clair_beige: "skin.png" } };
    expect(parts({ ...base, facial: "barbe" }, catalog)).toEqual(["skin"]);
    expect(resolveHeroLayers(base, {})).toEqual([]);
  });

  it("place l'ombre sous la peau lorsqu'elle existe", () => {
    const catalog: LayerCatalog = { ...LAYER_CATALOG, shadow: { ombre: "ombre.png" } };
    expect(parts(base, catalog).slice(0, 2)).toEqual(["shadow", "skin"]);
  });
});
