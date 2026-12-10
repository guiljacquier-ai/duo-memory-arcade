import { useId } from "react";
import type { AvatarLook, BossId } from "@/lib/joueur2";

const INK = "#5B4638";

export function Avatar({ look, size = 64, className = "" }: { look: AvatarLook; size?: number; className?: string }) {
  const { skin, hair, outfit, hairStyle, accessory, expression, photo } = look;
  const clipId = `face-${useId().replaceAll(":", "")}`;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden>
      <defs><clipPath id={clipId}><circle cx="32" cy="28" r="15" /></clipPath></defs>
      {hairStyle === "long" && <path d="M14 26 Q12 50 20 53 L44 53 Q52 50 50 26 Z" fill={hair} />}
      {hairStyle === "boucles" && [14, 22, 32, 42, 50].map((x) => <circle key={x} cx={x} cy={22} r={9} fill={hair} />)}
      <path d="M19 63 V53 Q19 43 32 43 Q45 43 45 53 V63 Z" fill={outfit} />
      <path d="M26 44 Q32 50 38 44" fill="none" stroke="#F4E6C8" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="28" r="16" fill={skin} />
      {photo && <image href={photo} x="15" y="11" width="34" height="36" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clipId})`} style={{ filter: "sepia(0.12) saturate(0.85)" }} />}
      {hairStyle === "court" && <path d="M16 26 Q18 10 32 11 Q46 10 48 26 Q40 18 32 19 Q22 18 16 26 Z" fill={hair} />}
      {hairStyle === "long" && <path d="M16 28 Q16 11 32 11 Q48 11 48 28 Q42 18 32 18 Q22 18 16 28 Z" fill={hair} />}
      {hairStyle === "boucles" && <path d="M17 24 Q20 12 32 12 Q44 12 47 24 Q40 19 32 19 Q24 19 17 24 Z" fill={hair} />}
      {hairStyle === "chignon" && <><circle cx="32" cy="9" r="7" fill={hair} /><path d="M16 26 Q17 12 32 12 Q47 12 48 26 Q40 18 32 18 Q24 18 16 26 Z" fill={hair} /></>}
      {expression === "calm" ? <><path d="M23 29 Q26 27 29 29 M35 29 Q38 27 41 29" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" /></> : expression === "joyful" ? <><path d="M23 29 Q26 25 29 29 M35 29 Q38 25 41 29" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" /></> : <><circle cx="26" cy="29" r="2" fill={INK} /><circle cx="38" cy="29" r="2" fill={INK} /></>}
      <circle cx="22" cy="34" r="3" fill="#EAA095" opacity={0.55} /><circle cx="42" cy="34" r="3" fill="#EAA095" opacity={0.55} />
      {expression === "tender" ? <path d="M29 36 Q32 38 35 36" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" /> : expression === "calm" ? <path d="M29 36 H35" stroke={INK} strokeWidth="1.8" strokeLinecap="round" /> : expression === "joyful" ? <path d="M27 34 Q32 42 37 34 Q32 37 27 34" fill={INK} /> : <path d="M28 35 Q32 39 36 35" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />}
      {accessory === "flower" && <g transform="translate(47 17)"><circle r="3" fill="#E8B84E" />{[0, 72, 144, 216, 288].map((angle) => <ellipse key={angle} rx="2.5" ry="5" fill="#F3B5B0" transform={`rotate(${angle}) translate(0 -5)`} />)}</g>}
      {accessory === "glasses" && <g fill="none" stroke={INK} strokeWidth="1.7"><circle cx="25" cy="29" r="6" /><circle cx="39" cy="29" r="6" /><path d="M31 28 H33 M19 27 L15 25 M45 27 L49 25" /></g>}
      {accessory === "hat" && <g><path d="M13 17 Q18 3 32 5 Q46 3 51 17 Z" fill="#C99B59" /><path d="M9 18 Q32 13 55 18 Q32 24 9 18" fill="#E2BB72" /><path d="M18 12 H46" stroke="#8B6844" strokeWidth="3" /></g>}
      {accessory === "bandana" && <path d="M17 19 Q32 10 47 19 L45 14 Q32 5 19 14 Z M46 16 L54 11 L50 22 Z" fill="#C96B5D" />}
    </svg>
  );
}

export function Heart({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 30" width={size} height={size} className={className} aria-hidden>
      <path d="M16 28 C6 21 1 15 1 9 A7.5 7.5 0 0 1 16 6 A7.5 7.5 0 0 1 31 9 C31 15 26 21 16 28 Z" fill="#D98478" />
      <ellipse cx="9" cy="9" rx="3" ry="2" fill="#F8D7C8" />
    </svg>
  );
}

export function Chest({ open, size = 120 }: { open: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 64 56" width={size} height={size * 0.875} aria-hidden>
      {open && <circle cx="32" cy="24" r="20" fill="#F7DEA0" opacity={0.75} />}
      <rect x="6" y="26" width="52" height="28" rx="8" fill="#A87951" />
      <path d="M12 28 V52 M24 28 V54 M40 28 V54 M52 28 V52" stroke="#7E583D" strokeWidth="1.5" opacity="0.5" />
      {open ? <path d="M8 22 Q32 2 56 22 L56 26 L8 26 Z" fill="#C39364" transform="translate(0 -6)" /> : <path d="M6 30 Q6 12 32 12 Q58 12 58 30 Z" fill="#C39364" />}
      <rect x="6" y="34" width="52" height="4" rx="2" fill="#E8C374" />
      <rect x="28" y="30" width="8" height="10" rx="3" fill="#E8C374" />
    </svg>
  );
}

export function Boss({ size = 120, hurt = false, kind = "melancholy" }: { size?: number; hurt?: boolean; kind?: BossId }) {
  if (kind === "elephant") {
    return (
      <svg viewBox="0 0 80 72" width={size} height={size * 0.9} aria-hidden>
        <ellipse cx="40" cy="60" rx="29" ry="9" fill="#796B60" opacity="0.16" />
        <circle cx="17" cy="28" r="15" fill="#A9B6C2" /><circle cx="63" cy="28" r="15" fill="#A9B6C2" />
        <circle cx="17" cy="28" r="9" fill="#D5B6B2" /><circle cx="63" cy="28" r="9" fill="#D5B6B2" />
        <ellipse cx="40" cy="34" rx="27" ry="26" fill={hurt ? "#C4CDD2" : "#B8C5CE"} />
        <path d="M36 37 Q31 55 40 61 Q50 65 49 55 Q43 59 43 49 L45 36" fill="#B8C5CE" stroke="#8397A5" strokeWidth="2" strokeLinecap="round" />
        <path d="M25 51 L22 62 M55 51 L58 62" stroke="#8397A5" strokeWidth="7" strokeLinecap="round" />
        {hurt ? <><path d="M25 29 l7 4 M32 29 l-7 4 M48 29 l7 4 M55 29 l-7 4" stroke={INK} strokeWidth="2" /></> : <><circle cx="29" cy="30" r="2.5" fill={INK} /><circle cx="51" cy="30" r="2.5" fill={INK} /></>}
        <path d="M23 11 Q40 1 57 11" stroke="#E8C374" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="40" cy="6" r="4" fill="#D98478" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <ellipse cx="32" cy="57" rx="23" ry="5" fill="#796B60" opacity="0.15" />
      <path d="M15 17 Q13 5 22 12 L27 17 M49 17 Q51 5 42 12 L37 17" fill="#9A8EA8" />
      <path d="M10 40 Q10 14 32 14 Q54 14 54 40 Q54 58 32 58 Q10 58 10 40 Z" fill={hurt ? "#C8B6C9" : "#A99BB7"} />
      <path d="M15 20 Q32 8 49 20" stroke="#E8C374" strokeWidth="4" fill="none" strokeLinecap="round" />
      {hurt ? <><path d="M20 34 l8 4 M28 34 l-8 4 M36 34 l8 4 M44 34 l-8 4" stroke={INK} strokeWidth="2" strokeLinecap="round" /></> : <><ellipse cx="24" cy="34" rx="4" ry="5" fill={INK} /><ellipse cx="40" cy="34" rx="4" ry="5" fill={INK} /><circle cx="25" cy="32" r="1" fill="#F4E6C8" /><circle cx="41" cy="32" r="1" fill="#F4E6C8" /></>}
      <path d="M18 42 Q14 51 18 55 Q22 51 18 42 M46 42 Q42 51 46 55 Q50 51 46 42" fill="#8BB7C9" />
      <path d={hurt ? "M27 49 Q32 45 37 49" : "M27 49 Q32 43 37 49"} stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
