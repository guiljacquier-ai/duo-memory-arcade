import characterManifest from "../assets/characters/manifest.json";
import type { HairStyle } from "./chroniques";

// Compatibility only: new hairstyles always use the manifest id directly.
const LEGACY_HAIR_ALIASES: Record<string, string> = {
  chignon: "bun",
  degrade: "fade",
};

export function hairManifestEntry(style: unknown) {
  if (typeof style !== "string") return undefined;
  return (
    characterManifest.hair.find((entry) => entry.id === style) ??
    characterManifest.hair.find((entry) => entry.id === LEGACY_HAIR_ALIASES[style])
  );
}

/** The manifest alone supplies selectable ids, labels and ordering. */
export function readyHairOptions(): { id: HairStyle; label: string }[] {
  return characterManifest.hair
    .filter((entry) => entry.status === "ready")
    .map(({ id, label }) => ({ id, label }));
}
