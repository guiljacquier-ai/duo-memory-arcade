import { normalizeConfig, type Chronicle } from "./chroniques";

const SAVE_PREFIX = "chroniques-creation-";

export function createCreationId(): string {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 12);
}

/** UTF-8 safe, URL-safe encoding. The payload stays in the hash, not on a server. */
export function encodeGame(config: Chronicle): string {
  const bytes = new TextEncoder().encode(JSON.stringify(config));
  let binary = "";
  for (let index = 0; index < bytes.length; index += 4096) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 4096));
  }
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

export function decodeGame(payload: string): Chronicle | null {
  try {
    const base64 = payload.replaceAll("-", "+").replaceAll("_", "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return normalizeConfig(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }
}

export function createShareUrl(config: Chronicle, id = createCreationId()): string {
  const normalized = normalizeConfig(config);
  try {
    localStorage.setItem(`${SAVE_PREFIX}${id}`, JSON.stringify(normalized));
  } catch {
    /* The autonomous hash remains available. */
  }
  return `${window.location.origin}/play/${id}#${encodeGame(normalized)}`;
}

export function loadSharedGame(id: string, payload: string): Chronicle | null {
  if (payload) return decodeGame(payload);
  try {
    const saved =
      localStorage.getItem(`${SAVE_PREFIX}${id}`) ?? localStorage.getItem(`joueur2-creation-${id}`);
    return saved ? normalizeConfig(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = value;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    return copied;
  }
}
