import characterManifest from "../assets/characters/manifest.json";
import type { HairStyle } from "./chroniques";

// The manifest uses its own ids; saved heroes keep the existing Atelier ids.
const MANIFEST_HAIR_IDS: Record<string, HairStyle> = {
  bun: "chignon",
  fade: "degrade",
};

export function hairManifestEntry(style: HairStyle) {
  return characterManifest.hair.find((entry) => MANIFEST_HAIR_IDS[entry.id] === style);
}

/** Only ready manifest entries are selectable; every other hairstyle stays out of the menu. */
export function readyHairOptions(
  options: { id: HairStyle; label: string }[],
): { id: HairStyle; label: string }[] {
  return options.flatMap((option) => {
    const entry = hairManifestEntry(option.id);
    return entry?.status === "ready" ? [{ ...option, label: entry.label }] : [];
  });
}
