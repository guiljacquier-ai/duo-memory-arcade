import type { TrialId } from "@/lib/chroniques";
import veille from "@/assets/trial-veille-pixel.png.asset.json";
import runes from "@/assets/trial-runes-pixel.png.asset.json";
import harmonie from "@/assets/trial-harmonie-pixel.png.asset.json";
import sanctuaire from "@/assets/trial-sanctuaire-pixel.png.asset.json";
import arcanes from "@/assets/trial-arcanes-pixel.png.asset.json";
import labyrinthe from "@/assets/trial-labyrinthe-pixel.png.asset.json";
import veilleGround from "@/assets/trial-veille-ground.png.asset.json";
import runesBackdrop from "@/assets/trial-runes-backdrop.png.asset.json";
import runesSlab from "@/assets/trial-runes-slab.png.asset.json";
import harmonieBackdrop from "@/assets/trial-harmonie-backdrop.png.asset.json";
import sanctuaireBackdrop from "@/assets/trial-sanctuaire-backdrop.png.asset.json";
import arcanesBackdrop from "@/assets/trial-arcanes-backdrop.png.asset.json";
import labyrintheFloor from "@/assets/trial-labyrinthe-floor.png.asset.json";
import labyrintheWall from "@/assets/trial-labyrinthe-wall.png.asset.json";

/** Low-resolution pixel-art scene of each trial, displayed with pixelated scaling. */
export const TRIAL_SCENES: Record<TrialId, string> = {
  veille: veille.url,
  runes: runes.url,
  harmonie: harmonie.url,
  sanctuaire: sanctuaire.url,
  arcanes: arcanes.url,
  labyrinthe: labyrinthe.url,
};

/** Decor shown behind each trial's play area; map trials reuse their vignette around the map. */
export const TRIAL_BACKDROPS: Record<TrialId, string> = {
  veille: veille.url,
  runes: runesBackdrop.url,
  harmonie: harmonieBackdrop.url,
  sanctuaire: sanctuaireBackdrop.url,
  arcanes: arcanesBackdrop.url,
  labyrinthe: labyrinthe.url,
};

/** Pixel textures painted inside the play areas (map grounds, walls, rune slabs). */
export const TRIAL_TEXTURES = {
  veilleGround: veilleGround.url,
  runesSlab: runesSlab.url,
  labyrintheFloor: labyrintheFloor.url,
  labyrintheWall: labyrintheWall.url,
};
