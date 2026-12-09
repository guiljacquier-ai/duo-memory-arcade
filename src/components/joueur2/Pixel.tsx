import type { AvatarLook } from "@/lib/joueur2";

const INK = "#5B3A4F";

export function Avatar({ look, size = 64, className = "" }: { look: AvatarLook; size?: number; className?: string }) {
  const { skin, hair, outfit, hairStyle } = look;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden>
      {hairStyle === "long" && <path d="M14 26 Q12 50 20 52 L44 52 Q52 50 50 26 Z" fill={hair} />}
      {hairStyle === "boucles" && [14, 22, 32, 42, 50].map((x) => <circle key={x} cx={x} cy={22} r={9} fill={hair} />)}
      <rect x={20} y={44} width={24} height={18} rx={10} fill={outfit} />
      <circle cx={32} cy={28} r={16} fill={skin} />
      {hairStyle === "court" && <path d="M16 26 Q18 10 32 11 Q46 10 48 26 Q40 18 32 19 Q22 18 16 26 Z" fill={hair} />}
      {hairStyle === "long" && <path d="M16 28 Q16 11 32 11 Q48 11 48 28 Q42 18 32 18 Q22 18 16 28 Z" fill={hair} />}
      {hairStyle === "boucles" && <path d="M17 24 Q20 12 32 12 Q44 12 47 24 Q40 19 32 19 Q24 19 17 24 Z" fill={hair} />}
      {hairStyle === "chignon" && (<><circle cx={32} cy={9} r={7} fill={hair} /><path d="M16 26 Q17 12 32 12 Q47 12 48 26 Q40 18 32 18 Q24 18 16 26 Z" fill={hair} /></>)}
      <circle cx={26} cy={29} r={2} fill={INK} /><circle cx={38} cy={29} r={2} fill={INK} />
      <circle cx={22} cy={34} r={3} fill="#F4A7B5" opacity={0.7} /><circle cx={42} cy={34} r={3} fill="#F4A7B5" opacity={0.7} />
      <path d="M28 35 Q32 39 36 35" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Heart({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 30" width={size} height={size} className={className} aria-hidden>
      <path d="M16 28 C6 21 1 15 1 9 A7.5 7.5 0 0 1 16 6 A7.5 7.5 0 0 1 31 9 C31 15 26 21 16 28 Z" fill="#F27A93" />
      <ellipse cx={9} cy={9} rx={3} ry={2} fill="#FFD3DC" />
    </svg>
  );
}

export function Chest({ open, size = 120 }: { open: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 64 56" width={size} height={size * 0.875} aria-hidden>
      {open && <circle cx={32} cy={24} r={20} fill="#FFE9A8" opacity={0.7} />}
      <rect x={6} y={26} width={52} height={28} rx={8} fill="#D9A07B" />
      {open
        ? <path d="M8 22 Q32 2 56 22 L56 26 L8 26 Z" fill="#E8B996" transform="translate(0 -6)" />
        : <path d="M6 30 Q6 12 32 12 Q58 12 58 30 Z" fill="#E8B996" />}
      <rect x={6} y={34} width={52} height={4} fill="#F3D27A" />
      <rect x={28} y={30} width={8} height={10} rx={3} fill="#F3D27A" />
    </svg>
  );
}

export function Boss({ size = 120, hurt = false }: { size?: number; hurt?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <path d="M18 14 L22 4 L28 12 L32 2 L36 12 L42 4 L46 14 Z" fill="#F3D27A" />
      <path d="M10 40 Q10 14 32 14 Q54 14 54 40 Q54 60 32 60 Q10 60 10 40 Z" fill={hurt ? "#F7B6C6" : "#C3A6E8"} />
      <circle cx={24} cy={36} r={hurt ? 1 : 4} fill={INK} /><circle cx={40} cy={36} r={hurt ? 1 : 4} fill={INK} />
      {hurt && <><path d="M20 34 l8 4 M28 34 l-8 4 M36 34 l8 4 M44 34 l-8 4" stroke={INK} strokeWidth={2} strokeLinecap="round" /></>}
      <circle cx={19} cy={44} r={3.5} fill="#F4A7B5" opacity={0.7} /><circle cx={45} cy={44} r={3.5} fill="#F4A7B5" opacity={0.7} />
      <path d={hurt ? "M27 49 Q32 45 37 49" : "M27 46 Q32 51 37 46"} stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </svg>
  );
}
