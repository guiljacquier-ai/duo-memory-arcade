import { useState, type CSSProperties } from "react";
import type { Hero } from "@/lib/chroniques";
import { HERO_FRAME, HERO_RATIO, resolveHeroLayers } from "@/lib/hero-layers";

const scale = HERO_FRAME.sheet / HERO_FRAME.width;
const sheetStyle: CSSProperties = {
  left: `${(-HERO_FRAME.x / HERO_FRAME.width) * 100}%`,
  top: `${(-HERO_FRAME.y / HERO_FRAME.height) * 100}%`,
  width: `${scale * 100}%`,
  height: `${(HERO_FRAME.sheet / HERO_FRAME.height) * 100}%`,
};

/** The one hero renderer: stacked transparent PNG layers, shown as crisp pixel-art. */
export function LayeredHero({
  hero,
  size = 140,
  className = "",
}: {
  hero: Hero;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState<string[]>([]);
  const layers = resolveHeroLayers(hero).filter((l) => !failed.includes(l.src));
  return (
    <span
      className={`hero-art layered-hero ${className}`}
      style={{ width: size, height: Math.round(size * HERO_RATIO) }}
      role="img"
      aria-label={`Personnage de ${hero.name}`}
    >
      {layers.map((layer) => (
        <span key={layer.part} className="hero-layer" data-layer={layer.part} style={sheetStyle}>
          <img
            src={layer.src}
            alt=""
            draggable={false}
            style={
              layer.tint && layer.tint.brightness !== 1
                ? { filter: `brightness(${layer.tint.brightness})` }
                : undefined
            }
            onError={() => setFailed((list) => [...list, layer.src])}
          />
          {layer.tint && (
            <span
              className="hero-layer-tint"
              data-tint={layer.tint.color}
              style={{
                backgroundColor: layer.tint.color,
                opacity: layer.tint.strength,
                maskImage: `url("${layer.src}")`,
              }}
            />
          )}
        </span>
      ))}
    </span>
  );
}
