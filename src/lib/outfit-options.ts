import characterManifest from "../assets/characters/manifest.json";
import type { Outfit } from "./chroniques";

const LEGACY_OUTFIT_ALIASES: Record<string, string> = {
  cuir: "explorateur",
};

export type OutfitManifestEntry = (typeof characterManifest.clothes)[number];

/** Resolves a manifest entry for `clothes`, including legacy outfit ids. */
export function outfitManifestEntry(outfit: unknown): OutfitManifestEntry | undefined {
  if (typeof outfit !== "string") return undefined;
  const resolvedId = LEGACY_OUTFIT_ALIASES[outfit] ?? outfit;
  return characterManifest.clothes.find((entry) => entry.id === resolvedId);
}

/** Returns only ready manifest entries for the Atelier selector. */
export function readyOutfitOptions(): { id: Outfit; label: string }[] {
  return characterManifest.clothes
    .filter((entry) => entry.status === "ready")
    .map(({ id, label }) => ({ id, label }));
}

/** Returns whether a given outfit should receive `outfitColor` tinting. */
export function isOutfitTintable(outfit: unknown): boolean {
  const entry = outfitManifestEntry(outfit);
  return Boolean(entry && "tintable" in entry && entry.tintable === true);
}