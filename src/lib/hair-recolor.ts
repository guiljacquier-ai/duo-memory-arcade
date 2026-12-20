/**
 * Recolours hair-coloured layers (hair, eyebrows, beard) pixel by pixel: each pixel's own
 * lightness picks a shade on a ramp built from the chosen swatch, and its alpha is never
 * touched, so the outline of the PNG stays exactly as drawn.
 */
export type Rgb = [number, number, number];
export type HairRamp = { shadow: Rgb; base: Rgb; light: Rgb; pivot: number };

const WARM_LIGHT: Rgb = [255, 244, 224];

function rgb(hex: string): Rgb {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lum(r: number, g: number, b: number) {
  return 0.3 * r + 0.59 * g + 0.11 * b;
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function mix(a: Rgb, b: Rgb, t: number): Rgb {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

/**
 * Shadow, swatch and highlight shades for a swatch. Dark swatches keep a wider span above
 * them so their shadows are not crushed; warm swatches get redder shadows, never khaki ones.
 */
export function hairRamp(hex: string): HairRamp {
  const base = rgb(hex);
  const [r, g, b] = base;
  const l = lum(r, g, b) / 255;
  const depth = lerp(0.5, 0.26, l);
  // The warm shift follows saturation, so greys and whites keep neutral shadows.
  const warmth = r >= b ? Math.min(1, ((Math.max(r, g, b) - Math.min(r, g, b)) / Math.max(1, r)) * 2) : 0;
  const shadow: Rgb = [
    r * depth * lerp(1, 1.1, warmth),
    g * depth * lerp(1, 0.84, warmth),
    b * depth * lerp(1, 0.74, warmth),
  ];
  return {
    shadow,
    base,
    light: mix(base, WARM_LIGHT, lerp(0.26, 0.14, l)),
    pivot: lerp(0.5, 0.86, l),
  };
}

function rampLut(ramp: HairRamp) {
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    const c =
      t <= ramp.pivot
        ? mix(ramp.shadow, ramp.base, t / ramp.pivot)
        : mix(ramp.base, ramp.light, (t - ramp.pivot) / (1 - ramp.pivot));
    lut[i * 3] = c[0];
    lut[i * 3 + 1] = c[1];
    lut[i * 3 + 2] = c[2];
  }
  return lut;
}

/** Rewrites the RGB of every visible pixel from its lightness; alpha is left as it is. */
export function recolourPixels(data: Uint8ClampedArray, hex: string) {
  const hist = new Uint32Array(256);
  let count = 0;
  for (let i = 0; i < data.length; i += 4) {
    if ((data[i + 3] ?? 0) < 128) continue;
    const l = Math.round(lum(data[i] ?? 0, data[i + 1] ?? 0, data[i + 2] ?? 0));
    hist[l] = (hist[l] ?? 0) + 1;
    count++;
  }
  if (!count) return;
  // The layer's own darkest and lightest tones (2nd and 98th percentile) span the ramp.
  let lo = 0;
  let hi = 255;
  let seen = 0;
  let foundLo = false;
  for (let l = 0; l < 256; l++) {
    seen += hist[l] ?? 0;
    if (!foundLo && seen >= count * 0.02) {
      lo = l;
      foundLo = true;
    }
    if (seen >= count * 0.98) {
      hi = l;
      break;
    }
  }
  const span = Math.max(1, hi - lo);
  const ramp = hairRamp(hex);
  const lut = rampLut(ramp);
  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3] ?? 0;
    if (!alpha) continue;
    let t = (lum(data[i] ?? 0, data[i + 1] ?? 0, data[i + 2] ?? 0) - lo) / span;
    t = Math.min(1, Math.max(0, t));
    // Soft edge pixels never take a highlight, so no light fringe appears around the hair.
    if (alpha < 255) t = Math.min(t, ramp.pivot);
    const k = Math.round(t * 255) * 3;
    data[i] = lut[k] ?? 0;
    data[i + 1] = lut[k + 1] ?? 0;
    data[i + 2] = lut[k + 2] ?? 0;
  }
}

export type RecolouredLayer = { url: string; canvas: HTMLCanvasElement };
const done = new Map<string, RecolouredLayer>();
const pending = new Map<string, Promise<RecolouredLayer | null>>();

/** A layer already recoloured in this session, if any. */
export function peekRecoloured(src: string, hex: string) {
  return done.get(`${hex}|${src}`);
}

/** Browser only: loads the PNG, recolours it and keeps the result; null when it cannot load. */
export function recolouredLayer(src: string, hex: string): Promise<RecolouredLayer | null> {
  const key = `${hex}|${src}`;
  const ready = done.get(key);
  if (ready) return Promise.resolve(ready);
  const running = pending.get(key);
  if (running) return running;
  const job = new Promise<RecolouredLayer | null>((resolve) => {
    const img = new Image();
    img.onerror = () => resolve(null);
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const c = canvas.getContext("2d", { willReadFrequently: true });
        if (!c || !canvas.width || !canvas.height) return resolve(null);
        c.drawImage(img, 0, 0);
        const pixels = c.getImageData(0, 0, canvas.width, canvas.height);
        recolourPixels(pixels.data, hex);
        c.putImageData(pixels, 0, 0);
        canvas.toBlob((blob) => {
          const layer = { url: blob ? URL.createObjectURL(blob) : canvas.toDataURL(), canvas };
          done.set(key, layer);
          resolve(layer);
        });
      } catch {
        resolve(null);
      }
    };
    img.src = src;
  }).finally(() => pending.delete(key));
  pending.set(key, job);
  return job;
}
