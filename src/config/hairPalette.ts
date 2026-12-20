// src/config/hairPalette.ts
export interface HairSwatch {
  id: string;
  label: string;
  hex: string;
  status: "ready" | "wip";
}

export const HAIR_SWATCHES: HairSwatch[] = [
  { id: "obsidian", label: "Noir profond", hex: "#1B130E", status: "ready" },
  { id: "espresso", label: "Brun foncé", hex: "#3A2416", status: "ready" },
  { id: "chestnut", label: "Châtain", hex: "#6B3F24", status: "ready" },
  { id: "caramel", label: "Noisette", hex: "#9E6B3B", status: "ready" },
  { id: "blonde", label: "Blond doré", hex: "#C89246", status: "ready" },
  { id: "auburn", label: "Roux", hex: "#B55632", status: "ready" },
  { id: "slate-gray", label: "Gris", hex: "#7E8085", status: "ready" },
  { id: "ivory", label: "Blanc cassé", hex: "#E6E2D8", status: "ready" },
  { id: "plum", label: "Violet", hex: "#3D2B56", status: "ready" },
  { id: "steel-blue", label: "Bleu ardoise", hex: "#43586E", status: "ready" },
];

export const DEFAULT_HAIR_SWATCH = HAIR_SWATCHES[1]!; // Brun foncé (2e pastille)

export function getHairSwatchById(id?: string): HairSwatch {
  const found = HAIR_SWATCHES.find((s) => s.id === id && s.status === "ready");
  return found ?? DEFAULT_HAIR_SWATCH;
}
