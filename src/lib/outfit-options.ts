import characterManifest from "../assets/characters/manifest.json";
import type { Outfit } from "./chroniques";

/** Legacy outfit ids already match the manifest ids, so no alias table is needed. */
export function outfitManifestEntry(outfit: unknown) {
  if (typeof outfit !== "string") return undefined;
  return characterManifest.clothes.find((entry) => entry.id === outfit);
}

/** The manifest alone supplies selectable outfit ids, labels and ordering. */
export function readyOutfitOptions(): { id: Outfit; label: string }[] {
  return characterManifest.clothes
    .filter((entry) => entry.status === "ready")
    .map(({ id, label }) => ({ id, label }));
}
