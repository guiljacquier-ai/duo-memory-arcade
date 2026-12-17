import type { TrialId } from "@/lib/chroniques";
import veille from "@/assets/trial-veille-pixel.png.asset.json";
import runes from "@/assets/trial-runes-pixel.png.asset.json";
import harmonie from "@/assets/trial-harmonie-pixel.png.asset.json";
import sanctuaire from "@/assets/trial-sanctuaire-pixel.png.asset.json";
import arcanes from "@/assets/trial-arcanes-pixel.png.asset.json";
import labyrinthe from "@/assets/trial-labyrinthe-pixel.png.asset.json";

/** Low-resolution pixel-art scene of each trial, displayed with pixelated scaling. */
export const TRIAL_SCENES: Record<TrialId, string> = {
  veille: veille.url,
  runes: runes.url,
  harmonie: harmonie.url,
  sanctuaire: sanctuaire.url,
  arcanes: arcanes.url,
  labyrinthe: labyrinthe.url,
};
