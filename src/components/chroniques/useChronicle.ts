import { useEffect, useState } from "react";
import { DEFAULT_CONFIG, normalizeConfig, STORAGE_KEY, type Chronicle } from "@/lib/chroniques";
export function useChronicle() {
  const [config, setConfig] = useState<Chronicle>(DEFAULT_CONFIG);
  const [ready, setReady] = useState(false);
  const [saveError, setSaveError] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem("joueur2-config-v1");
      if (raw) setConfig(normalizeConfig(JSON.parse(raw)));
    } catch {
      /* broken save uses the playable example */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [config, ready]);
  return { config, setConfig, ready, saveError };
}
