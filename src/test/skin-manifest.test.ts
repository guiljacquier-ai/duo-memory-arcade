import { describe, expect, it } from "vitest";
import manifest from "../assets/characters/manifest.json";
import { DEFAULT_CONFIG, normalizeConfig } from "@/lib/chroniques";
import { LAYER_CATALOG, LAYER_ORDER, resolveHeroLayers } from "@/lib/hero-layers";
import { availableSkinOptions, defaultSkinId, normalizeSkinId, readySkinOptions, skinManifestEntry } from "@/lib/skin-options";

describe("manifeste autonome de la peau", () => {
  it("déclare exactement les six fichiers fournis, prêts et non teintables", () => {
    expect(manifest.skin.map(({ file }) => file)).toEqual([
      "calque_0_teinte_originale.png", "calque_1_tres_clair.png", "calque_2_clair_beige.png",
      "calque_3_hale.png", "calque_4_brun.png", "calque_5_fonce.png",
    ]);
    expect(readySkinOptions()).toEqual(manifest.skin);
    expect(availableSkinOptions()).toEqual(manifest.skin);
    for (const entry of manifest.skin) {
      expect(entry.status).toBe("ready");
      expect(entry.tintable).toBe(false);
      expect(LAYER_CATALOG["skin"]?.[entry.file.slice(0, -4)]).toBeTruthy();
    }
    expect(defaultSkinId()).toBe("originale");
    expect(DEFAULT_CONFIG.h1.skin).toBe("originale");
  });

  it.each(manifest.skin)("conserve $id et charge son PNG intact", (entry) => {
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", skin: entry.id, hairSwatchId: "plum" },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", skin: entry.id },
    });
    expect([config.h1.skin, config.h2.skin]).toEqual([entry.id, entry.id]);
    expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
    expect(normalizeConfig(config).h1.skin).toBe(entry.id);
    expect(skinManifestEntry(entry.id)?.file).toBe(entry.file);
    const catalog = { skin: { [entry.file.slice(0, -4)]: "exact.png" } };
    expect(resolveHeroLayers(config.h1, catalog)).toEqual([{ part: "skin", src: "exact.png" }]);
    expect(resolveHeroLayers({ ...config.h1, hairSwatchId: "blonde", eyeColor: "#FFFFFF" }, catalog))
      .toEqual([{ part: "skin", src: "exact.png" }]);
  });

  it.each([undefined, "", "unknown", "#E0AC84", "#F6D9C2"])("replie %s sur originale", (skin) => {
    expect(normalizeSkinId(skin)).toBe("originale");
    expect(normalizeConfig({ ...DEFAULT_CONFIG, h1: { ...DEFAULT_CONFIG.h1, skin } }).h1.skin).toBe("originale");
  });

  it("omet le PNG manquant sans substituer une autre teinte et garde l’ordre", () => {
    expect(resolveHeroLayers({ ...DEFAULT_CONFIG.h1, skin: "brun" }, { skin: { calque_0_teinte_originale: "other.png" } }))
      .toEqual([]);
    const layers = resolveHeroLayers(DEFAULT_CONFIG.h1);
    const parts = layers.map(({ part }) => part);
    expect(parts).toEqual(LAYER_ORDER.filter((part) => parts.includes(part)));
    expect(layers.find(({ part }) => part === "skin")).not.toHaveProperty("tint");
    expect(layers.find(({ part }) => part === "skin")).not.toHaveProperty("recolor");
  });
});