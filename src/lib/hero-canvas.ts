import type { Hero } from "./chroniques";
import { recolouredLayer } from "./hair-recolor";
import { HERO_FRAME, HERO_RATIO, resolveHeroLayers } from "./hero-layers";

function load(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Draws the same layer stack as the on-screen hero onto a canvas; a missing layer is skipped. */
export async function drawHero(
  c: CanvasRenderingContext2D,
  hero: Hero,
  x: number,
  y: number,
  width: number,
) {
  const height = Math.round(width * HERO_RATIO);
  const layers = resolveHeroLayers(hero);
  // Hair-coloured layers use the very same recoloured pixels as the on-screen hero.
  const images = await Promise.all(
    layers.map(async (l) =>
      l.recolor ? ((await recolouredLayer(l.src, l.recolor))?.canvas ?? null) : load(l.src),
    ),
  );
  const { x: fx, y: fy, width: fw, height: fh } = HERO_FRAME;
  const sheet = document.createElement("canvas");
  sheet.width = fw;
  sheet.height = fh;
  const s = sheet.getContext("2d");
  if (!s) return;
  c.save();
  c.imageSmoothingEnabled = false;
  layers.forEach((layer, i) => {
    const img = images[i];
    if (!img) return;
    s.globalCompositeOperation = "source-over";
    s.globalAlpha = 1;
    s.clearRect(0, 0, fw, fh);
    s.drawImage(img, fx, fy, fw, fh, 0, 0, fw, fh);
    if (layer.tint) {
      const b = layer.tint.brightness;
      s.globalCompositeOperation = "source-atop";
      s.globalAlpha = b < 1 ? 1 - b : Math.min(1, (b - 1) * 0.6);
      s.fillStyle = b < 1 ? "#000" : "#fff";
      s.fillRect(0, 0, fw, fh);
      s.globalCompositeOperation = "color";
      s.globalAlpha = layer.tint.strength;
      s.fillStyle = layer.tint.color;
      s.fillRect(0, 0, fw, fh);
      s.globalCompositeOperation = "destination-in";
      s.globalAlpha = 1;
      s.drawImage(img, fx, fy, fw, fh, 0, 0, fw, fh);
    }
    c.drawImage(sheet, x, y, width, height);
  });
  c.restore();
}
