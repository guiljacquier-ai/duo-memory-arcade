import characterManifest from "../assets/characters/manifest.json";
import type { Brows } from "./chroniques";

export type EyebrowManifestEntry = {
  id: string;
  label: string;
  file: string;
  status: string;
};

const rawEntries = (characterManifest as { eyebrow?: unknown }).eyebrow;
const EYEBROW_ENTRIES: EyebrowManifestEntry[] = Array.isArray(rawEntries) ? rawEntries : [];

export function eyebrowManifestEntry(brows: unknown): EyebrowManifestEntry | undefined {
  if (typeof brows !== "string") return undefined;
  return EYEBROW_ENTRIES.find((entry) => entry.id === brows);
}

/** The manifest alone supplies active eyebrow ids, labels and ordering. */
export function readyEyebrowOptions(): { id: Brows; label: string }[] {
  return EYEBROW_ENTRIES.filter((entry) => entry.status === "ready").map(
    ({ id, label }) => ({ id, label }),
  );
}
