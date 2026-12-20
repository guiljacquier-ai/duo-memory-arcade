import characterManifest from "../assets/characters/manifest.json";
import { getHairSwatchById } from "@/config/hairPalette";
import {
  HAIR_STYLES,
  type Brows,
  type EyeShape,
  type FacialHair,
  type HairStyle,
  type Hero,
  type Outfit,
} from "./chroniques";

/** Bottom-to-top stacking order of the character layers. */
export const LAYER_ORDER = [
  "shadow",
  "skin",
  "eyes",
  "eyebrow",
  "clothes",
  "beard",
  "hair",
] as const;
export type LayerPart = (typeof LAYER_ORDER)[number];
export type LayerTint = { color: string; strength: number; brightness: number };
export type HeroLayer = { part: LayerPart; src: string; tint?: LayerTint };
/** folder -> file name without extension -> URL */
export type LayerCatalog = Record<string, Record<string, string>>;

/** Region of the 1024px layer sheets that frames a whole character (3:2 portrait). */
export const HERO_FRAME = { x: 205, y: 24, width: 614, height: 920, sheet: 1024 } as const;
export const HERO_RATIO = HERO_FRAME.height / HERO_FRAME.width;

function buildCatalog(files: Record<string, string>): LayerCatalog {
  const catalog: LayerCatalog = {};
  for (const [path, url] of Object.entries(files)) {
    const match = /\/characters\/([^/]+)\/([^/]+)\.png$/i.exec(path.normalize("NFC"));
    const folder = match?.[1];
    const name = match?.[2];
    if (!folder || !name) continue;
    (catalog[folder] ??= {})[name] = url;
  }
  return catalog;
}

/** Only the PNG files really present in src/assets/characters are listed here. */
export const LAYER_CATALOG: LayerCatalog = buildCatalog(
  import.meta.glob<string>("../assets/characters/*/*.png", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

// The manifest uses its own ids; the Atelier keeps its existing option ids and saved values.
const MANIFEST_HAIR_IDS: Record<string, HairStyle> = {
  bun: "chignon",
  fade: "degrade",
};
function hairManifestEntry(style: HairStyle) {
  return characterManifest.hair.find((entry) => MANIFEST_HAIR_IDS[entry.id] === style);
}

/** Manifest statuses drive availability without removing any existing Atelier option. */
export const ATELIER_HAIR_OPTIONS: { id: HairStyle; label: string; disabled?: boolean }[] =
  HAIR_STYLES.map((option) => {
    const entry = hairManifestEntry(option.id);
    if (!entry) return option;
    return {
      ...option,
      label: entry.label,
      ...(entry.status === "wip" ? { disabled: true } : {}),
    };
  });

// Option -> file stem. `null` means no layer exists yet for that option.
const HAIR_FILES: Record<HairStyle, string | null> = {
  court: "01_homme_01_decoiffe",
  degrade: "03_homme_03_quiff",
  meche: "02_homme_02_rideau",
  boucles: "05_homme_05_boucle",
  afro: "cheveux_afro",
  frange: "06_femme_06_carre",
  milong: "cheveux_mi_long",
  longs: "07_femme_07_long_lisse",
  queue: "09_femme_09_queue_cheval",
  chignon: "cheveux_chignon",
  tresses: "10_femme_10_tresse",
  rase: null,
  chauve: null,
};
function hairStem(style: HairStyle) {
  const entry = hairManifestEntry(style);
  if (!entry) return HAIR_FILES[style];
  return entry.file.toLowerCase().endsWith(".png") ? entry.file.slice(0, -4) : null;
}
const BEARD_FILES: Record<FacialHair, string | null> = {
  none: null,
  courte: "01_barbe_courte",
  barbe: "05_barbe_longue",
  moustache: "02_moustache",
  bouc: "03_bouc",
};
const BROW_FILES: Record<Brows, string> = {
  fins: "01_fin_naturel",
  arques: "02_fin_arque",
  epais: "04_fin_droit",
  fronces: "05_fin_élégant",
};
const EYE_FILES: Record<EyeShape, string> = {
  amande: "01_forme1",
  ronds: "02_forme2",
  percants: "03_forme3",
  doux: "04_forme4",
  rieurs: "05_forme5",
};
const OUTFIT_FILES: Record<Outfit, string | null> = {
  cuir: "05_manteau_hiver",
  explorateur: "05_manteau_hiver",
  pull: "01_tenue_cosy",
  cape: "03_aventurier",
  urbain: "02_chemise_pantalon",
  armure: "04_chevalier",
  mage: null,
  voyageur: "03_aventurier",
};

type Variant = { key: string; anchors: string[]; base: string };
/** `anchors` are the picker colours a dedicated PNG stands for; `base` is its measured mid-tone. */
const HAIR_VARIANTS: Variant[] = [
  { key: "brun", anchors: ["#3B2618"], base: "#422417" },
  { key: "chatain", anchors: ["#6A4128"], base: "#663C23" },
  { key: "blond", anchors: ["#D6B26A"], base: "#9F7937" },
  { key: "roux", anchors: ["#B5522E"], base: "#813219" },
];
/** Hair sheets that exist in a single colour are tinted from this measured tone. */
const SINGLE_HAIR: Variant = { key: "", anchors: ["#3B2618"], base: "#422E24" };
const SKIN_VARIANTS: Variant[] = [
  { key: "calque_1_tres_clair", anchors: ["#F6D9C2"], base: "#F5D2BB" },
  { key: "calque_2_clair_beige", anchors: ["#E0AC84"], base: "#E2AF88" },
  { key: "calque_0_teinte_originale", anchors: ["#C98E62"], base: "#D99364" },
  { key: "calque_3_hale", anchors: [], base: "#C58541" },
  { key: "calque_4_brun", anchors: ["#8A5635"], base: "#8C5423" },
  { key: "calque_5_fonce", anchors: ["#6B4027", "#4A2C1C"], base: "#59361F" },
];
const EYE_VARIANTS: Variant[] = [
  { key: "marron", anchors: ["#4B3222", "#7A5A2E"], base: "#7A5230" },
  { key: "bleus", anchors: ["#2E5B7A", "#6B7A86"], base: "#3F78B0" },
  { key: "verts", anchors: ["#4F6B3A"], base: "#5E8A3A" },
];
const MATCH_DISTANCE = 26;
const OUTFIT_TINT = 0.35;

function rgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function distance(a: string, b: string) {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
}
function luminance(hex: string) {
  const [r, g, b] = rgb(hex);
  return 0.3 * r + 0.59 * g + 0.11 * b;
}
function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}
function tintFrom(base: string, color: string, strength: number): LayerTint {
  return {
    color,
    strength,
    brightness: Number(
      clamp(luminance(color) / Math.max(1, luminance(base)), 0.55, 1.5).toFixed(2),
    ),
  };
}

/**
 * Picks the dedicated colour variant when the requested colour is one it stands for;
 * otherwise the variant closest in lightness, with a tint towards the requested colour.
 */
function pickVariant(color: string, variants: Variant[], strength = 1) {
  let exact: Variant | undefined;
  let best = Infinity;
  for (const v of variants)
    for (const anchor of v.anchors) {
      const d = distance(color, anchor);
      if (d <= MATCH_DISTANCE && d < best) {
        best = d;
        exact = v;
      }
    }
  if (exact) return { variant: exact, tint: undefined };
  let closest = variants[0];
  if (!closest) return undefined;
  for (const v of variants)
    if (
      Math.abs(luminance(v.base) - luminance(color)) <
      Math.abs(luminance(closest.base) - luminance(color))
    )
      closest = v;
  return { variant: closest, tint: tintFrom(closest.base, color, strength) };
}

/** A hair-coloured part (hair, beard, eyebrows): dedicated colour PNG first, tint otherwise. */
function hairColoured(
  part: LayerPart,
  folder: Record<string, string> | undefined,
  stem: string | null,
  color: string,
): HeroLayer | undefined {
  if (!folder || !stem) return undefined;
  const available = HAIR_VARIANTS.filter((v) => folder[`${stem}_${v.key}`]);
  if (available.length) {
    const picked = pickVariant(color, available);
    const src = picked && folder[`${stem}_${picked.variant.key}`];
    if (!picked || !src) return undefined;
    return picked.tint ? { part, src, tint: picked.tint } : { part, src };
  }
  const src = folder[stem];
  if (!src) return undefined;
  return { part, src, tint: tintFrom(SINGLE_HAIR.base, color, 1) };
}

/**
 * Resolves the stack of PNG layers for a hero, bottom to top. An option whose PNG is not
 * imported yet is simply left out (clothes fall back to the first outfit, so nobody is bare).
 * Accessories and glasses are intentionally not composed for now.
 */
export function resolveHeroLayers(hero: Hero, catalog: LayerCatalog = LAYER_CATALOG): HeroLayer[] {
  const layers: HeroLayer[] = [];
  const hairColor = getHairSwatchById(hero.hairSwatchId).hex;
  const shadow = Object.values(catalog["shadow"] ?? {})[0];
  if (shadow) layers.push({ part: "shadow", src: shadow });

  const skins = catalog["skin"] ?? {};
  const skin = pickVariant(
    hero.skin,
    SKIN_VARIANTS.filter((v) => skins[v.key]),
  );
  const skinSrc = skin && skins[skin.variant.key];
  if (skin && skinSrc)
    layers.push(
      skin.tint ? { part: "skin", src: skinSrc, tint: skin.tint } : { part: "skin", src: skinSrc },
    );

  const eyes = catalog["eyes"] ?? {};
  const eyeStem = EYE_FILES[hero.eyes];
  let eyeSrc: string | undefined;
  let eyeBest = Infinity;
  for (const v of EYE_VARIANTS) {
    const src = eyes[`${eyeStem}_${v.key}`];
    if (!src) continue;
    const d = Math.min(...v.anchors.map((a) => distance(hero.eyeColor, a)));
    if (d < eyeBest) {
      eyeBest = d;
      eyeSrc = src;
    }
  }
  if (eyeSrc) layers.push({ part: "eyes", src: eyeSrc });

  const brows = hairColoured("eyebrow", catalog["eyebrow"], BROW_FILES[hero.brows], hairColor);
  if (brows) layers.push(brows);

  const clothes = catalog["clothes"] ?? {};
  const outfit = OUTFIT_FILES[hero.outfit];
  const clothesSrc = (outfit ? clothes[outfit] : undefined) ?? Object.values(clothes)[0];
  if (clothesSrc)
    layers.push({
      part: "clothes",
      src: clothesSrc,
      // The outfits are painted once: the chosen colour only washes over them.
      tint: { color: hero.outfitColor, strength: OUTFIT_TINT, brightness: 1 },
    });

  const beard = hairColoured("beard", catalog["beard"], BEARD_FILES[hero.facial], hairColor);
  if (beard) layers.push(beard);

  const hair = hairColoured("hair", catalog["hair"], hairStem(hero.hairStyle), hairColor);
  if (hair) layers.push(hair);
  return layers;
}
