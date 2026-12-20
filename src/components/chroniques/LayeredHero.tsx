import { useState } from "react";
import type { Hero } from "@/lib/chroniques";
import { resolveHeroLayers } from "@/lib/hero-layers";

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
      className={`hero-art layered-hero relative aspect-square ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Personnage de ${hero.name}`}
    >
      {layers.map((layer) => (
        <span key={layer.part} className="hero-layer absolute inset-0 w-full h-full" data-layer={layer.part}>
          <img
            className="absolute inset-0 w-full h-full object-contain object-bottom"
            src={layer.src}
            alt=""
            draggable={false}
            style={
              layer.tint && layer.tint.brightness !== 1
                ? {
                    filter: `brightness(${layer.part === "hair" ? Math.min(1, layer.tint.brightness + 0.05) : layer.tint.brightness})`,
                  }
                : undefined
            }
            onError={() => setFailed((list) => [...list, layer.src])}
          />
          {layer.tint && (
            <span
              className={`hero-layer-tint${["hair", "eyebrow", "beard"].includes(layer.part) ? " hero-layer-tint-multiply" : ""}`}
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
