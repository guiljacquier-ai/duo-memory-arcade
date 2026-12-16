import { DEFAULT_CONFIG, normalizeConfig, type Chronicle } from "./chroniques";

const SAVE_PREFIX = "chroniques-creation-";

/** UTF-8 safe, URL-safe encoding, kept so older self-contained links still open. */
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

/** Saves the chronicle online and returns its short gift link. */
export async function sealChronicle(config: Chronicle): Promise<string> {
  const normalized = normalizeConfig(config);
  const { supabase } = await import("@/integrations/supabase/client");
  const { data, error } = await supabase.rpc("save_chronicle", {
    p_data: JSON.parse(JSON.stringify(normalized)),
  });
  if (error || typeof data !== "string" || !data) throw new Error("seal-failed");
  return `${window.location.origin}/play/${data}`;
}

/** The demo, older self-contained links and this device's old saves need no network. */
export function loadLocalGame(id: string, payload: string): Chronicle | null {
  if (id === "demo") return DEFAULT_CONFIG;
  if (payload) return decodeGame(payload);
  try {
    const saved =
      localStorage.getItem(`${SAVE_PREFIX}${id}`) ?? localStorage.getItem(`joueur2-creation-${id}`);
    return saved ? normalizeConfig(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

export async function loadSharedGame(id: string, payload: string): Promise<Chronicle | null> {
  const local = loadLocalGame(id, payload);
  if (local || payload) return local;
  const { supabase } = await import("@/integrations/supabase/client");
  const { data, error } = await supabase.rpc("get_chronicle", { p_id: id });
  if (error) throw new Error("load-failed");
  return data ? normalizeConfig(data) : null;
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
