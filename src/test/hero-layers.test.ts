import { describe, expect, it } from "vitest";
import { DEFAULT_CONFIG, FACIAL, HAIR_STYLES, OUTFITS, type Hero } from "@/lib/chroniques";
import {
  ATELIER_HAIR_OPTIONS,
  LAYER_CATALOG,
  LAYER_ORDER,
  resolveHeroLayers,
  type LayerCatalog,
} from "@/lib/hero-layers";

const base: Hero = { ...DEFAULT_CONFIG.h1, name: "Bob" };
const parts = (h: Hero, catalog?: LayerCatalog) => resolveHeroLayers(h, catalog).map((l) => l.part);
const layer = (h: Hero, part: string, catalog?: LayerCatalog) =>
  resolveHeroLayers(h, catalog).find((l) => l.part === part);
const FULL_CATALOG: LayerCatalog = {
  skin: { calque_2_clair_beige: "skin.png" },
  eyes: { "01_forme1_marron": "eyes.png" },
  eyebrow: { "04_fin_droit_brun": "eyebrow.png" },
  clothes: { "05_manteau_hiver": "clothes.png" },
  beard: { "01_barbe_courte_brun": "beard.png" },
  hair: { "01_homme_01_decoiffe_blond": "hair.png" },
};

describe("calques des héros", () => {
  it("empile peau, yeux, sourcils, tenue, barbe puis cheveux", () => {
    const order = parts({ ...base, facial: "courte", hairStyle: "court" }, FULL_CATALOG);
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
    const catalog: LayerCatalog = {
      hair: { "07_femme_07_long_lisse_roux": "hair-roux.png" },
      beard: { "05_barbe_longue_roux": "beard-roux.png" },
      eyebrow: { "04_fin_droit_roux": "eyebrow-roux.png" },
    };
    for (const part of ["hair", "beard", "eyebrow"]) {
      const l = layer(hero, part, catalog);
      expect(l?.src).toBe(`${part}-roux.png`);
      expect(l?.tint).toBeUndefined();
    }
  });

  it("teinte les trois calques avec la même couleur quand aucune variante n'existe", () => {
    const hero: Hero = { ...base, hairColor: "#3E2A52", facial: "bouc", hairStyle: "afro" };
    const catalog: LayerCatalog = {
      hair: { cheveux_afro: "hair.png" },
      beard: { "03_bouc": "beard.png" },
      eyebrow: { "04_fin_droit": "eyebrow.png" },
    };
    for (const part of ["hair", "beard", "eyebrow"])
      expect(layer(hero, part, catalog)?.tint?.color).toBe("#3E2A52");
  });

  it("relie le sélecteur au manifeste sans retirer les coupes existantes", () => {
    expect(ATELIER_HAIR_OPTIONS.map((option) => option.id)).toEqual(
      HAIR_STYLES.map((option) => option.id),
    );
    expect(ATELIER_HAIR_OPTIONS.find((option) => option.id === "chignon")).toMatchObject({
      label: "Chignon",
    });
    expect(ATELIER_HAIR_OPTIONS.find((option) => option.id === "chignon")?.disabled).not.toBe(true);
    expect(ATELIER_HAIR_OPTIONS.find((option) => option.id === "degrade")?.disabled).toBe(true);
  });

  it("charge le fichier du manifeste et ignore proprement son absence", () => {
    const hero: Hero = { ...base, hairStyle: "chignon" };
    expect(layer(hero, "hair", { hair: { chignon_base: "chignon.png" } })?.src).toBe(
      "chignon.png",
    );
    expect(parts(hero, { hair: {} })).not.toContain("hair");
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
