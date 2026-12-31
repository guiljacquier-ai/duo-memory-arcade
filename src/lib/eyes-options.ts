import characterManifest from "../assets/characters/manifest.json";
import type { EyeShape } from "./chroniques";

export type EyesManifestEntry = {
  id: string;
  label: string;
  file: string;
  tintable: boolean;
  status: string;
};

const rawEntries = (characterManifest as { eyes?: unknown }).eyes;
const EYES_ENTRIES: EyesManifestEntry[] = Array.isArray(rawEntries) ? rawEntries : [];

export function eyesManifestEntry(eyes: unknown): EyesManifestEntry | undefined {
  if (typeof eyes !== "string") return undefined;
  return EYES_ENTRIES.find((entry) => entry.id === eyes);
}

/** Active ids, labels and order come only from the flat manifest array. */
export function readyEyesOptions(): { id: EyeShape; label: string }[] {
  return EYES_ENTRIES.filter((entry) => entry.status === "ready").map(
    ({ id, label }) => ({ id, label }),
  );
}

/** Without a ready entry, offer only the first available entry as a safe fallback. */
export function availableEyesOptions(): { id: EyeShape; label: string }[] {
  const ready = readyEyesOptions();
  if (ready.length) return ready;
  const first = EYES_ENTRIES[0];
  return first ? [{ id: first.id, label: first.label }] : [];
}