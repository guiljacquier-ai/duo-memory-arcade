import { useEffect, useRef, useState } from "react";
import type { Hero } from "@/lib/chroniques";
import { CozyHeroArt } from "./CozyHeroArt";

const MAX_GRID = 58;

// Turns the drawn hero into a fine-grain sprite: crisp silhouette, banded shading, soft dark outline.
function pixelate(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const image = ctx.getImageData(0, 0, w, h);
  const px = image.data;
  const get = (i: number) => px[i] ?? 0;
  const solid = new Uint8Array(w * h);
  const isSolid = (i: number) => solid[i] === 1;
  // Sharpen first so eyes, glasses and seams survive the small grid.
  const soft = px.slice();
  const was = (i: number) => soft[i] ?? 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const o = (y * w + x) * 4;
      const around = [o - 4, o + 4, o - w * 4, o + w * 4];
      if (was(o + 3) < 250 || around.some((n) => was(n + 3) < 250)) continue;
      for (let c = 0; c < 3; c++) {
        const blur = around.reduce((sum, n) => sum + was(n + c), 0) / 4;
        px[o + c] = Math.max(0, Math.min(255, was(o + c) + (was(o + c) - blur) * 0.45));
      }
    }
  }
  for (let i = 0; i < w * h; i++) {
    const o = i * 4;
    if (get(o + 3) < 112) {
      px[o + 3] = 0;
      continue;
    }
    solid[i] = 1;
    const grey = get(o) * 0.3 + get(o + 1) * 0.59 + get(o + 2) * 0.11;
    for (let c = 0; c < 3; c++) {
      const vivid = (grey + (get(o + c) - grey) * 1.22 - 128) * 1.1 + 128;
      px[o + c] = Math.max(0, Math.min(255, Math.round(vivid / 18) * 18));
    }
    px[o + 3] = 255;
  }
  // Pixel lighting: warm rim towards the sun (top right), cooler shade on the opposite edge.
  const open = (x: number, y: number) => x < 0 || y < 0 || x >= w || y >= h || !isSolid(y * w + x);
  const warm = [255, 226, 150];
  const cool = [0.8, 0.76, 0.84];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!isSolid(y * w + x)) continue;
      const o = (y * w + x) * 4;
      const lit = open(x + 1, y) || open(x, y - 1);
      if (!lit && !open(x - 1, y) && !open(x, y + 1)) continue;
      for (let c = 0; c < 3; c++) {
        px[o + c] = lit
          ? get(o + c) + ((warm[c] ?? 255) - get(o + c)) * 0.3
          : get(o + c) * (cool[c] ?? 0.8);
      }
    }
  }
  const cx = (40 / 88) * w;
  const cy = (100.5 / 106) * h;
  const rx = (27 / 88) * w;
  const ry = Math.max(1.6, (4.2 / 106) * h);
  const ink = [0.27, 0.17, 0.22];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (isSolid(i)) continue;
      const o = i * 4;
      const near = [
        x > 0 ? i - 1 : -1,
        y + 1 < h ? i + w : -1,
        x + 1 < w ? i + 1 : -1,
        y > 0 ? i - w : -1,
      ].find((n) => n >= 0 && isSolid(n));
      if (near !== undefined) {
        for (let c = 0; c < 3; c++) px[o + c] = get(near * 4 + c) * (ink[c] ?? 0.2);
        px[o + 3] = 245;
      } else if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) {
        px[o] = 24;
        px[o + 1] = 14;
        px[o + 2] = 20;
        px[o + 3] = 105;
      }
    }
  }
  ctx.putImageData(image, 0, 0);
}

// The hand-drawn SVG stays the single source for every Hero option; the canvas only re-renders it as pixels.
export function PixelHeroArt({
  hero,
  size,
  className,
}: {
  hero: Hero;
  size: number;
  className: string;
}) {
  const wrap = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawn = useRef("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const svg = wrap.current?.querySelector("svg");
    const target = canvas.current;
    if (!svg || !target) return;
    const styles = getComputedStyle(svg);
    const copy = svg.cloneNode(true) as SVGSVGElement;
    copy.querySelectorAll("[data-soft]").forEach((node) => node.remove());
    copy.removeAttribute("class");
    copy.querySelectorAll("[filter]").forEach((node) => node.removeAttribute("filter"));
    // Hard-edged shapes: no anti-aliasing to smear eyes, glasses or seams.
    copy.setAttribute("shape-rendering", "crispEdges");
    copy.setAttribute("width", "88");
    copy.setAttribute("height", "106");
    const markup = new XMLSerializer()
      .serializeToString(copy)
      .replace(/var\((--[\w-]+)\)/g, (_, name: string) => styles.getPropertyValue(name).trim());
    const w = Math.min(MAX_GRID, Math.round(size));
    const h = Math.round((w * 106) / 88);
    const key = `${w}:${markup}`;
    if (key === drawn.current) return;
    let live = true;
    const img = new Image();
    img.onload = () => {
      if (!live) return;
      const ctx = target.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      target.width = w;
      target.height = h;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      try {
        pixelate(ctx, w, h);
      } catch {
        // A browser that refuses pixel access still shows the low-resolution sprite.
      }
      drawn.current = key;
      setReady(true);
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
    return () => {
      live = false;
    };
  });

  return (
    <span
      ref={wrap}
      className={`pixel-hero ${className}`}
      role="img"
      aria-label={`Personnage de ${hero.name}`}
      data-pixel-hero={ready ? "ready" : "loading"}
    >
      <CozyHeroArt hero={hero} size={size} className="" />
      <canvas ref={canvas} aria-hidden="true" />
    </span>
  );
}
