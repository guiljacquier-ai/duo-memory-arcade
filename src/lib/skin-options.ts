import characterManifest from "../assets/characters/manifest.json";

export type SkinManifestEntry = {
  id: string;
  label: string;
  file: string;
  tintable: boolean;
  status: string;
  swatch?: string;
};

const rawEntries = (characterManifest as { skin?: unknown }).skin;
const SKIN_ENTRIES: SkinManifestEntry[] = Array.isArray(rawEntries) ? rawEntries : [];

export function skinManifestEntry(skin: unknown): SkinManifestEntry | undefined {
  if (typeof skin !== "string") return undefined;
  return SKIN_ENTRIES.find((entry) => entry.id === skin);
}

/** Skin previews and exact files are supplied by the manifest, never by a colour palette. */
export function readySkinOptions(): SkinManifestEntry[] {
  return SKIN_ENTRIES.filter((entry) => entry.status === "ready");
}

export function availableSkinOptions(): SkinManifestEntry[] {
  const ready = readySkinOptions();
  return ready.length ? ready : SKIN_ENTRIES;
}

export function defaultSkinId(): string {
  const available = availableSkinOptions();
  return available.find(({ id }) => id === "originale")?.id ?? available[0]?.id ?? "";
}

export function normalizeSkinId(value: unknown): string {
  const entry = availableSkinOptions().find(({ id }) => id === value);
  return entry?.id ?? defaultSkinId();
}