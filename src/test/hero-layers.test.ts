import { describe, expect, it, vi } from "vitest";

vi.mock("../assets/characters/manifest.json", () => ({
  default: {
    skin: [
      { id: "originale", label: "Originale", file: "calque_2_clair_beige.png", tintable: false, status: "ready" },
    ],
    hair: [
      { id: "bun", label: "Chignon", file: "chignon_base.png", status: "ready" },
      { id: "long-wavy", label: "Long ondulé", file: "long_ondule.png", status: "ready" },
      { id: "fade", label: "Croisé", file: "croisé.png", status: "wip" },
    ],
    clothes: [
      { id: "explorateur", label: "Manteau d'explorateur", file: "cuir_base.png", tintable: false, status: "ready" },
    ],
    eyebrow: [
      { id: "epais", label: "Épais", file: "04_fin_droit.png", status: "ready" },
      { id: "fins", label: "Fins", file: "01_fin_naturel.png", status: "ready" },
      { id: "arques", label: "Arqués", file: "02_fin_arque.png", status: "ready" },
      { id: "fronces", label: "Froncés", file: "05_fin_élégant.png", status: "ready" },
    ],
    beard: [
      { id: "none", label: "Aucune", file: null, status: "ready" },
      { id: "courte", label: "Barbe courte", file: "01_barbe_courte.png", status: "ready" },
      { id: "barbe", label: "Barbe", file: "05_barbe_longue.png", status: "ready" },
      { id: "moustache", label: "Moustache", file: "02_moustache.png", status: "ready" },
      { id: "bouc", label: "Bouc", file: "03_bouc.png", status: "ready" },
    ],
    eyes: [
      { id: "02_ronds", label: "Amande sombre", file: "02_ronds.png", tintable: true, status: "ready" },
    ],
  },
}));

import {
  BROWS,
  DEFAULT_CONFIG,
  EYES,
  FACIAL,
  GLASSES,
  HAIR_STYLES,
  OUTFITS,
  normalizeConfig,
  type Hero,
} from "@/lib/chroniques";
import { DEFAULT_HAIR_SWATCH, HAIR_SWATCHES, getHairSwatchById } from "@/config/hairPalette";
import {
  ATELIER_HAIR_OPTIONS,
  ATELIER_OUTFIT_OPTIONS,
  LAYER_CATALOG,
  LAYER_ORDER,
  resolveHeroLayers,
  type LayerCatalog,
} from "@/lib/hero-layers";
import { hairRamp, recolourPixels } from "@/lib/hair-recolor";

const base: Hero = { ...DEFAULT_CONFIG.h1, name: "Bob" };
const parts = (h: Hero, catalog?: LayerCatalog) => resolveHeroLayers(h, catalog).map((l) => l.part);
const layer = (h: Hero, part: string, catalog?: LayerCatalog) =>
  resolveHeroLayers(h, catalog).find((l) => l.part === part);
const FULL_CATALOG: LayerCatalog = {
  skin: { calque_2_clair_beige: "skin.png" },
  eyes: { "02_ronds": "eyes.png" },
  eyebrow: { "04_fin_droit_brun": "eyebrow.png" },
  clothes: { cuir_base: "clothes.png" },
  beard: { "01_barbe_courte_brun": "beard.png" },
  hair: { chignon_base: "hair.png" },
};

describe("calques des héros", () => {
  it("empile peau, yeux, sourcils, tenue, barbe puis cheveux", () => {
    const order = parts({ ...base, facial: "courte", hairStyle: "bun" }, FULL_CATALOG);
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
        }
  });

  it("n'affiche que la tenue ready du manifeste et replie les anciennes tenues wip", () => {
    expect(ATELIER_OUTFIT_OPTIONS).toEqual([
      { id: "explorateur", label: "Manteau d'explorateur" },
    ]);
    expect(OUTFITS).toHaveLength(8);
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", outfit: "cuir" },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", outfit: "cape" },
    });
    expect([config.h1.outfit, config.h2.outfit]).toEqual(["explorateur", "explorateur"]);
    expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
  });

  it("accorde les cheveux du manifeste aux variantes dédiées de barbe et sourcils", () => {
    const hero: Hero = { ...base, hairSwatchId: "auburn", facial: "barbe", hairStyle: "bun" };
    const catalog: LayerCatalog = {
      hair: { chignon_base: "hair-roux.png" },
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
    const hero: Hero = { ...base, hairSwatchId: "plum", facial: "bouc", hairStyle: "bun" };
    const catalog: LayerCatalog = {
      hair: { chignon_base: "hair.png" },
      beard: { "03_bouc": "beard.png" },
      eyebrow: { "04_fin_droit": "eyebrow.png" },
    };
    for (const part of ["hair", "beard", "eyebrow"])
      expect(layer(hero, part, catalog)).toMatchObject({ recolor: "#3D2B56" });
  });

  it("synchronise les dix pastilles fixes sur les trois calques", () => {
    expect(HAIR_SWATCHES).toHaveLength(10);
    const catalog: LayerCatalog = {
      hair: { chignon_base: "hair.png" },
      beard: { "03_bouc": "beard.png" },
      eyebrow: { "04_fin_droit": "eyebrow.png" },
    };
    for (const swatch of HAIR_SWATCHES) {
      const hero = { ...base, hairStyle: "bun" as const, facial: "bouc" as const,
        hairSwatchId: swatch.id, hairColor: "#FFFFFF" };
      const normalized = normalizeConfig({ ...DEFAULT_CONFIG, h1: hero }).h1;
      expect(normalized.hairSwatchId).toBe(swatch.id);
      expect(normalized.hairColor).toBe(swatch.hex);
      for (const part of ["hair", "eyebrow", "beard"])
        expect(layer(hero, part, catalog)?.recolor).toBe(swatch.hex);
    }
  });

  it("recolore hair, eyebrow et beard sans voile de teinte par-dessus", () => {
    const hero: Hero = { ...base, hairSwatchId: "obsidian", hairStyle: "bun", facial: "bouc" };
    const catalog: LayerCatalog = {
      hair: { chignon_base: "hair.png" },
      beard: { "03_bouc": "beard.png" },
      eyebrow: { "04_fin_droit": "eyebrow.png" },
    };
    for (const part of ["hair", "eyebrow", "beard"]) {
      const l = layer(hero, part, catalog);
      expect(l?.recolor).toBe(getHairSwatchById("obsidian").hex);
      expect(l?.tint).toBeUndefined();
    }
  });

  it("conserve strictement l'alpha du PNG lors de la recoloration", () => {
    const alphas = [0, 40, 128, 200, 255, 255, 255, 255];
    const data = new Uint8ClampedArray(alphas.flatMap((a, i) => [i * 30, i * 30, i * 30, a]));
    recolourPixels(data, "#D6B26E");
    expect(alphas.map((_, i) => data[i * 4 + 3])).toEqual(alphas);
    // Un pixel totalement transparent n'est pas repeint.
    expect([data[0], data[1], data[2]]).toEqual([0, 0, 0]);
  });

  it("empêche un bord semi-transparent de devenir plus clair que la pastille", () => {
    const hex = "#1B130E";
    const data = new Uint8ClampedArray([0, 0, 0, 255, 120, 120, 120, 255, 250, 250, 250, 255, 250, 250, 250, 90]);
    recolourPixels(data, hex);
    const l = (i: number) => 0.3 * (data[i] ?? 0) + 0.59 * (data[i + 1] ?? 0) + 0.11 * (data[i + 2] ?? 0);
    expect(l(12)).toBeLessThan(l(8));
    expect([data[12], data[13], data[14]]).toEqual([0x1b, 0x13, 0x0e]);
  });

  it.each(HAIR_SWATCHES)("garde du relief entre ombre, teinte et reflet pour $label", ({ hex }) => {
    const { shadow, base: mid, light } = hairRamp(hex);
    const l = (c: number[]) => 0.3 * (c[0] ?? 0) + 0.59 * (c[1] ?? 0) + 0.11 * (c[2] ?? 0);
    expect(l(mid) - l(shadow)).toBeGreaterThan(8);
    expect(l(light) - l(mid)).toBeGreaterThan(2);
  });

  it("garde un blond doré, sans dérive kaki dans les ombres", () => {
    const { shadow, base: mid, light } = hairRamp("#D6B26E");
    for (const [r, g, b] of [shadow, mid, light]) {
      expect(r).toBeGreaterThan(g);
      expect(g).toBeGreaterThan(b);
    }
    // Les ombres tirent vers le rouge-brun : moins de vert, relativement, que la pastille.
    expect(shadow[1] / shadow[0]).toBeLessThan(mid[1] / mid[0]);
  });

  it.each([undefined, "", "unknown", "#B55632"])(
    "utilise la pastille par défaut pour un identifiant absent ou inconnu (%s)", (id) => {
      const { hairSwatchId: _, ...legacy } = base;
      const hero: Hero = { ...legacy, ...(id === undefined ? {} : { hairSwatchId: id }),
        hairColor: "#123456", hairStyle: "bun", facial: "courte" };
      expect(getHairSwatchById(id)).toEqual(DEFAULT_HAIR_SWATCH);
      const normalized = normalizeConfig({ ...DEFAULT_CONFIG, h1: hero }).h1;
      expect(normalized.hairSwatchId).toBe(DEFAULT_HAIR_SWATCH.id);
      expect(normalized.hairColor).toBe(DEFAULT_HAIR_SWATCH.hex);
      expect(resolveHeroLayers(hero, FULL_CATALOG)).toEqual(resolveHeroLayers({
        ...hero, hairSwatchId: DEFAULT_HAIR_SWATCH.id,
      }, FULL_CATALOG));
    },
  );

  it("n'affiche que les coiffures ready du manifeste", () => {
    expect(ATELIER_HAIR_OPTIONS).toEqual([
      { id: "bun", label: "Chignon" },
      { id: "long-wavy", label: "Long ondulé" },
    ]);
    expect(ATELIER_HAIR_OPTIONS.some((option) => option.id === "degrade")).toBe(false);
    // Les 13 coupes historiques restent dans le modèle, mais ne sont plus toutes proposées.
    expect(HAIR_STYLES).toHaveLength(13);
    expect(
      HAIR_STYLES.length +
        EYES.length +
        BROWS.length +
        GLASSES.length +
        FACIAL.length +
        OUTFITS.length,
    ).toBe(39);
  });

  it.each(["degrade", "longs", "court", "ancienne-coupe"])(
    "replie automatiquement la coiffure inactive « %s » sur la première entrée ready",
    (hairStyle) => {
      const normalized = normalizeConfig({
        ...DEFAULT_CONFIG,
        h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", hairStyle },
        h2: { ...DEFAULT_CONFIG.h2, name: "Léa", hairStyle: "longs" },
      });
      expect(normalized.h1.hairStyle).toBe("bun");
      expect(normalized.h2.hairStyle).toBe("bun");
      expect([normalized.h1.name, normalized.h2.name]).toEqual(["Thomas", "Léa"]);
    },
  );

  it("charge le fichier du manifeste et ignore proprement son absence", () => {
    const hero: Hero = { ...base, hairStyle: "chignon" };
    expect(layer(hero, "hair", { hair: { chignon_base: "chignon.png" } })?.src).toBe(
      "chignon.png",
    );
    expect(parts(hero, { hair: {} })).not.toContain("hair");
  });

  it("conserve Long ondulé, sans correspondance historique, après chargement", () => {
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...base, name: "Thomas", hairStyle: "long-wavy" },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", hairStyle: "chignon" },
    });
    expect(config.h1.hairStyle).toBe("long-wavy");
    expect(config.h2.hairStyle).toBe("bun");
    expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
    expect(layer(config.h1, "hair", { hair: { long_ondule: "ondulé.png" } })?.src).toBe("ondulé.png");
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
