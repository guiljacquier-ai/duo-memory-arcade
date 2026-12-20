import characterManifest from "../assets/characters/manifest.json";
import type { Brows } from "./chroniques";

export type EyebrowManifestEntry = (typeof characterManifest.eyebrow)[number];

export function eyebrowManifestEntry(brows: unknown): EyebrowManifestEntry | undefined {
  if (typeof brows !== "string") return undefined;
  return characterManifest.eyebrow.find((entry) => entry.id === brows);
}

export function readyEyebrowOptions(): { id: Brows; label: string }[] {
  return characterManifest.eyebrow
    .filter((entry) => entry.status === "ready")
    .map(({ id, label }) => ({ id: id as Brows, label }));
}
