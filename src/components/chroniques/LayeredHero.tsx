import { useCallback, useLayoutEffect, useState } from "react";
import type { Hero } from "@/lib/chroniques";
import { peekRecoloured, recolouredLayer } from "@/lib/hair-recolor";
import { resolveHeroLayers } from "@/lib/hero-layers";

const LAYER_IMG = "absolute inset-0 w-full h-full object-contain object-bottom";

/** A hair-coloured layer: the PNG recoloured pixel by pixel, with its own alpha untouched. */
function RecolouredImg({
  src,
  color,
  onFail,
}: {
  src: string;
  color: string;
  onFail: (src: string) => void;
}) {
  const [url, setUrl] = useState<string | null>(null);
  useLayoutEffect(() => {
    const ready = peekRecoloured(src, color);
    if (ready) {
      setUrl(ready.url);
      return;
    }
    let live = true;
    void recolouredLayer(src, color).then((layer) => {
      if (!live) return;
      if (layer) setUrl(layer.url);
      else onFail(src);
    });
    return () => {
      live = false;
    };
  }, [src, color, onFail]);
  if (!url) return null;
  return <img className={LAYER_IMG} src={url} alt="" draggable={false} data-recolor={color} />;
}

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
  const fail = useCallback((src: string) => setFailed((list) => [...list, src]), []);
  const layers = resolveHeroLayers(hero).filter((l) => !failed.includes(l.src));
  return (
    <span
      className={`hero-art layered-hero relative aspect-square ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Personnage de ${hero.name}`}
    >
      {layers.map((layer) => (
        <span
          key={layer.part}
          className="hero-layer absolute inset-0 w-full h-full"
          data-layer={layer.part}
        >
          {layer.recolor ? (
            <RecolouredImg src={layer.src} color={layer.recolor} onFail={fail} />
          ) : (
            <img
              className={LAYER_IMG}
              src={layer.src}
              alt=""
              draggable={false}
              style={
                layer.tint && layer.tint.brightness !== 1
                  ? { filter: `brightness(${layer.tint.brightness})` }
                  : undefined
              }
              onError={() => fail(layer.src)}
            />
          )}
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
