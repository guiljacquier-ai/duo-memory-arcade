export type ThemeId = "night" | "sunset" | "forest";
export type HairStyle = "court" | "long" | "boucles" | "chignon";
export type AvatarLook = { skin: string; hair: string; hairStyle: HairStyle; outfit: string };
export type Memory = { title: string; text: string; photo: string | null };
export type Quiz = { question: string; choices: string[]; correct: number; good: string; bad: string };
export type GameConfig = {
  p1: string;
  p2: string;
  theme: ThemeId;
  a1: AvatarLook;
  a2: AvatarLook;
  memories: Memory[];
  quiz: Quiz;
  finalMessage: string;
  reward: string;
};

export const MAX_TEXT = 140;

export const THEMES: { id: ThemeId; label: string; emoji: string }[] = [
  { id: "night", label: "Nuit Étoilée", emoji: "🌙" },
  { id: "sunset", label: "Coucher de Soleil Rétro", emoji: "🌅" },
  { id: "forest", label: "Forêt Enchantée", emoji: "🌲" },
];

export const SKINS = ["#FFE0C4", "#F1C27D", "#C68642", "#8D5524", "#5C3A21"];
export const HAIRS = ["#2B1B12", "#6B3E26", "#E3B04B", "#C0392B", "#8E44AD", "#F5F5F5"];
export const OUTFITS = ["#E84A7F", "#3FA7D6", "#59CD90", "#FAC05E", "#7D5BA6", "#222222"];
export const HAIR_STYLES: { id: HairStyle; label: string }[] = [
  { id: "court", label: "Court" },
  { id: "long", label: "Long" },
  { id: "boucles", label: "Boucles" },
  { id: "chignon", label: "Chignon" },
];

export const REWARDS = [
  "🍝 Bon pour un resto",
  "💆 Massage illimité",
  "🧳 Week-end surprise",
  "🎬 Soirée ciné au choix",
  "🥐 Petit-déj au lit",
];

export const DEFAULT_CONFIG: GameConfig = {
  p1: "Thomas",
  p2: "Léa",
  theme: "night",
  a1: { skin: "#F1C27D", hair: "#2B1B12", hairStyle: "court", outfit: "#3FA7D6" },
  a2: { skin: "#FFE0C4", hair: "#C0392B", hairStyle: "long", outfit: "#E84A7F" },
  memories: [
    {
      title: "Là où tout a commencé",
      text: "Une soirée chez des amis, un jeu de société… et tu as triché au Uno. J'ai su tout de suite que t'étais la bonne.",
      photo: null,
    },
    {
      title: "Lisbonne sous la pluie",
      text: "Perdus dans l'Alfama, trempés jusqu'aux os, on a fini dans un bar à fado à danser comme des fous.",
      photo: null,
    },
    {
      title: "Le rituel du dimanche",
      text: "Crêpes, pyjama et notre série nulle préférée. Personne ne doit savoir qu'on chante le générique.",
      photo: null,
    },
  ],
  quiz: {
    question: "Quel est mon plat préféré quand on commande ?",
    choices: ["Pizza 4 fromages", "Sushis saumon", "Burger double cheddar"],
    correct: 1,
    good: "CRITIQUE ! Tu me connais par cœur. Le boss s'effondre de bonheur !",
    bad: "Raté ! Le boss se moque de toi… et commande des sushis sans toi.",
  },
  finalMessage:
    "Léa, chaque niveau de ma vie est plus beau avec toi. Merci d'être mon Joueur 2, aujourd'hui et pour toutes les parties à venir. Je t'aime.",
  reward: "🧳 Week-end surprise",
};

const TEMPLATES = [
  (t: string) => `★ ${t} ★ Une quête légendaire venait de commencer !`,
  (t: string) => `> ${t}… Le destin lança les dés.`,
  (t: string) => `PNJ : « ${t} » — Succès débloqué !`,
  (t: string) => `Il était une fois : ${t} +100 XP !`,
];

/** Rewrites a short text in a retro video-game dialogue style, never exceeding MAX_TEXT. */
export function embellish(text: string, variant: number): string {
  const base = text
    .trim()
    .replace(/^[★>«»\s]+|[★»\s]+$/g, "")
    .replace(/[.!…]+$/, "");
  const tpl = TEMPLATES[Math.abs(variant) % TEMPLATES.length] ?? TEMPLATES[0]!;
  let out = tpl(base);
  if (out.length > MAX_TEXT) {
    const overflow = out.length - MAX_TEXT + 1;
    out = tpl(base.slice(0, Math.max(0, base.length - overflow)).trimEnd() + "…");
  }
  return out.slice(0, MAX_TEXT);
}

export const STORAGE_KEY = "joueur2-config-v1";
