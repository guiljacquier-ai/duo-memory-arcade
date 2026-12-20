import characterManifest from "../assets/characters/manifest.json";
import type { FacialHair } from "./chroniques";

export type BeardManifestEntry = {
  id: string;
  label: string;
  file: string | null;
  status: string;
};

const rawEntries = (characterManifest as { beard?: unknown }).beard;
const BEARD_ENTRIES: BeardManifestEntry[] = Array.isArray(rawEntries) ? rawEntries : [];

export function beardManifestEntry(facial: unknown): BeardManifestEntry | undefined {
  if (typeof facial !== "string") return undefined;
  return BEARD_ENTRIES.find((entry) => entry.id === facial);
}

/** The manifest alone supplies active beard ids, labels and ordering. */
export function readyBeardOptions(): { id: FacialHair; label: string }[] {
  return BEARD_ENTRIES.filter((entry) => entry.status === "ready").map(
    ({ id, label }) => ({ id, label }),
  );
}
