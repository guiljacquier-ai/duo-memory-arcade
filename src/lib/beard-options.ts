import characterManifest from "../assets/characters/manifest.json";
import type { FacialHair } from "./chroniques";

export type BeardManifestEntry = (typeof characterManifest.beard)[number];

export function beardManifestEntry(facial: unknown): BeardManifestEntry | undefined {
  if (typeof facial !== "string") return undefined;
  return characterManifest.beard.find((entry) => entry.id === facial);
}

export function readyBeardOptions(): { id: FacialHair; label: string }[] {
  return characterManifest.beard
    .filter((entry) => entry.status === "ready")
    .map(({ id, label }) => ({ id: id as FacialHair, label }));
}
