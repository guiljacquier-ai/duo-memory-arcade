import type { AvatarLook } from "@/lib/joueur2";

type R = [number, number, number, number, string];

export function Avatar({ look, size = 64, className = "" }: { look: AvatarLook; size?: number; className?: string }) {
  const { skin, hair, outfit, hairStyle } = look;
  const ink = "#1A1026";
  const rects: R[] = [];
  // hair back
  if (hairStyle === "long") rects.push([3, 3, 10, 9, hair]);
  if (hairStyle === "boucles") rects.push([2, 2, 12, 7, hair]);
  // face
  rects.push([4, 3, 8, 7, skin]);
  // hair top
  if (hairStyle === "court") rects.push([4, 2, 8, 2, hair], [4, 4, 1, 2, hair], [11, 4, 1, 2, hair]);
  if (hairStyle === "long") rects.push([4, 2, 8, 2, hair]);
  if (hairStyle === "boucles") rects.push([3, 1, 10, 2, hair], [3, 3, 1, 3, hair], [12, 3, 1, 3, hair]);
  if (hairStyle === "chignon") rects.push([6, 0, 4, 2, hair], [4, 2, 8, 2, hair], [4, 4, 1, 1, hair], [11, 4, 1, 1, hair]);
  // eyes, blush, mouth
  rects.push([6, 6, 1, 1, ink], [9, 6, 1, 1, ink], [5, 7, 1, 1, "#F28B9B"], [10, 7, 1, 1, "#F28B9B"], [7, 8, 2, 1, ink]);
  // body
  rects.push([4, 10, 8, 4, outfit], [3, 11, 1, 2, skin], [12, 11, 1, 2, skin], [7, 10, 2, 1, skin]);
  // legs
  rects.push([5, 14, 2, 2, ink], [9, 14, 2, 2, ink]);
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} shapeRendering="crispEdges" className={className} aria-hidden>
      {rects.map(([x, y, w, h, c], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={c} />
      ))}
    </svg>
  );
}

export function Heart({ size = 24, className = "" }: { size?: number; className?: string }) {
  const p = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
  return (
    <svg viewBox="0 0 7 6" width={size} height={size} shapeRendering="crispEdges" className={className} aria-hidden>
      {p.flatMap((row, y) =>
        row.split("").map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#FF3D7F" /> : null)),
      )}
      <rect x={1} y={1} width={1} height={1} fill="#FFC2D6" />
    </svg>
  );
}

export function Chest({ open, size = 120 }: { open: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 16 14" width={size} height={size} shapeRendering="crispEdges" aria-hidden>
      {open ? (
        <>
          <rect x={1} y={0} width={14} height={4} fill="#8B4A1E" />
          <rect x={1} y={3} width={14} height={1} fill="#1A1026" />
          <rect x={3} y={4} width={10} height={3} fill="#FFE066" />
          <rect x={5} y={3} width={2} height={2} fill="#FFF6B0" />
        </>
      ) : (
        <>
          <rect x={1} y={4} width={14} height={4} fill="#A0592A" />
          <rect x={1} y={7} width={14} height={1} fill="#1A1026" />
        </>
      )}
      <rect x={1} y={7} width={14} height={7} fill="#8B4A1E" />
      <rect x={1} y={9} width={14} height={1} fill="#E3B04B" />
      <rect x={7} y={open ? 8 : 6} width={2} height={3} fill="#E3B04B" />
      <rect x={0} y={13} width={16} height={1} fill="#1A1026" />
    </svg>
  );
}

export function Boss({ size = 120, hurt = false }: { size?: number; hurt?: boolean }) {
  const body = hurt ? "#FF8FAB" : "#9B5DE5";
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} shapeRendering="crispEdges" aria-hidden>
      <rect x={3} y={1} width={10} height={1} fill="#FFE066" />
      <rect x={3} y={0} width={1} height={1} fill="#FFE066" />
      <rect x={7} y={0} width={2} height={1} fill="#FFE066" />
      <rect x={12} y={0} width={1} height={1} fill="#FFE066" />
      <rect x={2} y={2} width={12} height={11} fill={body} />
      <rect x={1} y={5} width={1} height={6} fill={body} />
      <rect x={14} y={5} width={1} height={6} fill={body} />
      <rect x={2} y={13} width={3} height={2} fill={body} />
      <rect x={7} y={13} width={2} height={2} fill={body} />
      <rect x={11} y={13} width={3} height={2} fill={body} />
      <rect x={4} y={5} width={3} height={3} fill="#FFFFFF" />
      <rect x={9} y={5} width={3} height={3} fill="#FFFFFF" />
      <rect x={5} y={6} width={2} height={2} fill="#1A1026" />
      <rect x={10} y={6} width={2} height={2} fill="#1A1026" />
      <rect x={5} y={10} width={6} height={1} fill="#1A1026" />
      <rect x={6} y={11} width={1} height={1} fill="#FFFFFF" />
      <rect x={9} y={11} width={1} height={1} fill="#FFFFFF" />
    </svg>
  );
}
