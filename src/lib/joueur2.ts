export type ThemeId = "night" | "sunset" | "forest";
export type DuoMode = "love" | "friendship" | "family";
export type HairStyle = "court" | "long" | "boucles" | "chignon";
export type Accessory = "none" | "flower" | "glasses" | "hat" | "bandana";
export type Expression = "happy" | "joyful" | "tender" | "calm";
export type MiniGameId = "home" | "pairs" | "rhythm" | "animals" | "quiz" | "harvest" | "maze" | "balance" | "stars";
export type BossId = "elephant" | "melancholy";
export type AvatarLook = {
  skin: string;
  hair: string;
  hairStyle: HairStyle;
  outfit: string;
  accessory: Accessory;
  expression: Expression;
  photo: string | null;
  description: string;
};
export type Memory = { title: string; text: string; photo: string | null };
export type Quiz = { question: string; choices: string[]; correct: number; good: string; bad: string };
export type GameConfig = {
  p1: string;
  p2: string;
  mode: DuoMode;
  theme: ThemeId;
  a1: AvatarLook;
  a2: AvatarLook;
  memories: Memory[];
  selectedGames: MiniGameId[];
  boss: BossId;
  quiz: Quiz;
  finalMessage: string;
  reward: string;
};

export const MAX_TEXT = 140;

export const MODES: { id: DuoMode; label: string; emoji: string; description: string }[] = [
  { id: "love", label: "Amour", emoji: "💛", description: "Une aventure tendre pour votre couple" },
  { id: "friendship", label: "Amitié", emoji: "🌻", description: "Une partie complice entre amis" },
  { id: "family", label: "Famille", emoji: "🏡", description: "Des souvenirs à partager en famille" },
];

export const THEMES: { id: ThemeId; label: string; emoji: string }[] = [
  { id: "night", label: "Crépuscule pastel", emoji: "🌙" },
  { id: "sunset", label: "Matin doré", emoji: "🌤️" },
  { id: "forest", label: "Prairie enchantée", emoji: "🌿" },
];

export const MINI_GAMES: { id: MiniGameId; title: string; short: string; icon: string }[] = [
  { id: "home", title: "Cache-cache Maison", short: "Rejoins la bonne cabane", icon: "🏡" },
  { id: "pairs", title: "Paires 4 × 3", short: "Retrouve les 6 paires", icon: "🃏" },
  { id: "rhythm", title: "Rythme du Ruisseau", short: "Tape les notes sur la ligne", icon: "🎵" },
  { id: "animals", title: "Soin des Animaux", short: "Caresse, nourris et brosse", icon: "🐮" },
  { id: "quiz", title: "Quiz du Duo", short: "Trois questions complices", icon: "💬" },
  { id: "harvest", title: "Chasse aux Trésors", short: "Récolte sans toucher les pièges", icon: "🧺" },
  { id: "maze", title: "Labyrinthe des Souvenirs", short: "Ramasse les 3 indices", icon: "🌾" },
  { id: "balance", title: "Bulle d’Adresse", short: "Guide la bulle jusqu’au nichoir", icon: "🫧" },
  { id: "stars", title: "Attrape-Étoiles", short: "Touche les lucioles à temps", icon: "⭐" },
];

export const BOSSES: { id: BossId; title: string; description: string; icon: string }[] = [
  { id: "elephant", title: "Éléphant de la Grange", description: "Esquive ses charges de peluche", icon: "🐘" },
  { id: "melancholy", title: "Boss Mélancolique", description: "Passe entre ses salves de larmes", icon: "💧" },
];

export const SKINS = ["#FFE0C4", "#F1C27D", "#C68642", "#8D5524", "#5C3A21"];
export const HAIRS = ["#2B1B12", "#6B3E26", "#E3B04B", "#C0392B", "#8E44AD", "#F5F5F5"];
export const OUTFITS = ["#7E9D62", "#D98568", "#6E9EBF", "#E7B65A", "#9B7EBD", "#6C5546"];
export const HAIR_STYLES: { id: HairStyle; label: string }[] = [
  { id: "court", label: "Court" },
  { id: "long", label: "Long" },
  { id: "boucles", label: "Boucles" },
  { id: "chignon", label: "Chignon" },
];
export const ACCESSORIES: { id: Accessory; label: string }[] = [
  { id: "none", label: "Aucun" },
  { id: "flower", label: "Fleur" },
  { id: "glasses", label: "Lunettes" },
  { id: "hat", label: "Chapeau" },
  { id: "bandana", label: "Bandana" },
];
export const EXPRESSIONS: { id: Expression; label: string }[] = [
  { id: "happy", label: "Sourire" },
  { id: "joyful", label: "Joie" },
  { id: "tender", label: "Tendre" },
  { id: "calm", label: "Calme" },
];

export const REWARDS = [
  "🍝 Bon pour un resto",
  "🌿 Balade surprise à deux",
  "🧳 Week-end surprise",
  "🎬 Soirée ciné au choix",
  "🥐 Petit-déj au lit",
];

const LOVE_MEMORIES: Memory[] = [
  { title: "Là où tout a commencé", text: "Une soirée chez des amis, un jeu de société… et tu as triché au Uno. J’ai su tout de suite que t’étais la bonne.", photo: null },
  { title: "Lisbonne sous la pluie", text: "Perdus dans l’Alfama, trempés jusqu’aux os, on a fini dans un bar à fado à danser comme des fous.", photo: null },
  { title: "Le rituel du dimanche", text: "Crêpes, pyjama et notre série nulle préférée. Personne ne doit savoir qu’on chante le générique.", photo: null },
];
const FRIENDSHIP_MEMORIES: Memory[] = [
  { title: "Le début de nos bêtises", text: "Un fou rire au mauvais moment, un regard complice… et des années d’amitié qui ont commencé sans prévenir.", photo: null },
  { title: "Notre expédition improvisée", text: "Un sac bouclé en cinq minutes, aucune carte et surtout beaucoup trop de biscuits. On s’en souvient encore.", photo: null },
  { title: "Le conseil des sages", text: "Deux chaises, un goûter et nos grandes discussions. Avec toi, même les petits jours deviennent mémorables.", photo: null },
];
const FAMILY_MEMORIES: Memory[] = [
  { title: "Les dimanches chez nous", text: "La table un peu trop petite, tout le monde parle en même temps, et c’est exactement ça qu’on aime.", photo: null },
  { title: "Les vacances en tribu", text: "Une voiture pleine à craquer, des chansons approximatives et ce fou rire qui nous suit encore.", photo: null },
  { title: "La recette secrète", text: "Farine partout, chefs autoproclamés et un dessert raté. Le souvenir, lui, était parfaitement réussi.", photo: null },
];

const PRESETS: Record<DuoMode, { memories: Memory[]; quiz: Quiz; finalMessage: string; reward: string }> = {
  love: {
    memories: LOVE_MEMORIES,
    quiz: { question: "Quel est mon plat préféré quand on commande ?", choices: ["Pizza 4 fromages", "Sushis saumon", "Burger double cheddar"], correct: 1, good: "Tu me connais par cœur. Le boss fond de bonheur !", bad: "Raté ! Le boss se moque… et commande des sushis sans toi." },
    finalMessage: "Léa, chaque niveau de ma vie est plus beau avec toi. Merci d’être mon Joueur 2, aujourd’hui et pour toutes les parties à venir. Je t’aime.",
    reward: "🧳 Week-end surprise",
  },
  friendship: {
    memories: FRIENDSHIP_MEMORIES,
    quiz: { question: "Quelle est notre activité préférée quand on se retrouve ?", choices: ["Refaire le monde", "Partir à l’aventure", "Manger des gâteaux"], correct: 0, good: "Évidemment ! Cette amitié est un trésor bien gardé.", bad: "Le boss rit doucement… mais ton amitié reste légendaire." },
    finalMessage: "Merci d’être ce partenaire de jeu sur qui je peux toujours compter. Nos fous rires et nos aventures sont mes plus beaux trophées.",
    reward: "🌿 Balade surprise à deux",
  },
  family: {
    memories: FAMILY_MEMORIES,
    quiz: { question: "Quel est le meilleur ingrédient de nos réunions de famille ?", choices: ["Les fou rires", "Les câlins", "Le dessert"], correct: 0, good: "Oui ! La famille repart avec un cœur tout rempli.", bad: "Presque ! Mais avec notre famille, toutes les réponses sont bonnes." },
    finalMessage: "Notre plus belle aventure, c’est la famille que nous formons. Merci pour tous ces petits moments qui deviennent de grands souvenirs.",
    reward: "🥐 Petit-déj au lit",
  },
};

export const DEFAULT_CONFIG: GameConfig = {
  p1: "Thomas",
  p2: "Léa",
  mode: "love",
  theme: "forest",
  a1: { skin: "#F1C27D", hair: "#2B1B12", hairStyle: "court", outfit: "#7E9D62", accessory: "hat", expression: "happy", photo: null, description: "" },
  a2: { skin: "#FFE0C4", hair: "#C0392B", hairStyle: "long", outfit: "#D98568", accessory: "flower", expression: "joyful", photo: null, description: "" },
  memories: LOVE_MEMORIES,
  selectedGames: ["home", "rhythm", "pairs"],
  boss: "elephant",
  quiz: PRESETS.love.quiz,
  finalMessage: PRESETS.love.finalMessage,
  reward: PRESETS.love.reward,
};

/** Applies the examples and tone for a recipient type while keeping names and customization. */
export function applyDuoMode(config: GameConfig, mode: DuoMode): GameConfig {
  const preset = PRESETS[mode];
  return {
    ...config,
    mode,
    memories: preset.memories.map((memory) => ({ ...memory })),
    quiz: { ...preset.quiz, choices: [...preset.quiz.choices] },
    finalMessage: preset.finalMessage,
    reward: preset.reward,
  };
}

/** Keeps exactly three unique games and swaps duplicates instead of leaving an invalid selection. */
export function selectGameForSlot(selected: MiniGameId[], slot: number, game: MiniGameId): MiniGameId[] {
  const next = [...selected];
  const previous = next[slot];
  const other = next.indexOf(game);
  if (other >= 0 && other !== slot && previous) next[other] = previous;
  next[slot] = game;
  return next.slice(0, 3);
}

export function calculateAttack(scores: number[]) {
  const average = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0;
  return {
    average,
    atk: 10 + Math.round(average * 0.3),
    criticalChance: 5 + Math.round(average * 0.25),
    bonus: average >= 90 ? "Cœur de champion" : average >= 70 ? "Beau duo" : average >= 50 ? "Ensemble, c’est mieux" : "Coup de pouce du destin",
  };
}

const WARM_TEMPLATES = [
  (text: string) => `« ${text} » — un petit moment devenu précieux parce que je l’ai partagé avec toi. 💛`,
  (text: string) => `${text}… Avec toi, même les jours ordinaires deviennent de beaux souvenirs.`,
  (text: string) => `Notre plus belle aventure tient dans ce souvenir : ${text}. Heureux d’être à tes côtés. 💛`,
  (text: string) => `${text}… Un fragment de nous, à garder précieusement et à raconter encore longtemps.`,
];

/** Rewrites a short text warmly without an API and never exceeds MAX_TEXT. */
export function embellish(text: string, variant: number): string {
  const base = text.trim().replace(/^[★>«»\s]+|[★»\s]+$/g, "").replace(/[.!…]+$/, "");
  if (!base) return "";
  const template = WARM_TEMPLATES[Math.abs(variant) % WARM_TEMPLATES.length] ?? WARM_TEMPLATES[0]!;
  let output = template(base);
  if (output.length > MAX_TEXT) {
    const overflow = output.length - MAX_TEXT + 1;
    output = template(base.slice(0, Math.max(0, base.length - overflow)).trimEnd() + "…");
  }
  return output.slice(0, MAX_TEXT);
}

/** A gentle local fallback that turns appearance keywords into avatar choices. */
export function describeAvatar(look: AvatarLook): AvatarLook {
  const text = look.description.toLocaleLowerCase("fr");
  const next = { ...look };
  if (/blond|doré/.test(text)) next.hair = "#E3B04B";
  else if (/roux|rousse|rouge/.test(text)) next.hair = "#C0392B";
  else if (/châtain|marron|brun/.test(text)) next.hair = "#6B3E26";
  else if (/noir|brune/.test(text)) next.hair = "#2B1B12";
  if (/long/.test(text)) next.hairStyle = "long";
  else if (/boucl|frisé/.test(text)) next.hairStyle = "boucles";
  else if (/chignon/.test(text)) next.hairStyle = "chignon";
  else if (/court/.test(text)) next.hairStyle = "court";
  if (/lunette/.test(text)) next.accessory = "glasses";
  else if (/chapeau|casquette/.test(text)) next.accessory = "hat";
  else if (/fleur/.test(text)) next.accessory = "flower";
  if (/joyeux|joyeuse|souriant/.test(text)) next.expression = "joyful";
  else if (/calme|doux|douce/.test(text)) next.expression = "calm";
  return next;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
function text(value: unknown, fallback: string, max: number): string {
  return typeof value === "string" ? value.slice(0, max) : fallback;
}
function photo(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}
function normalizeAvatar(value: unknown, fallback: AvatarLook): AvatarLook {
  const raw = isRecord(value) ? value : {};
  const hairStyles = HAIR_STYLES.map((item) => item.id);
  const accessories = ACCESSORIES.map((item) => item.id);
  const expressions = EXPRESSIONS.map((item) => item.id);
  return {
    skin: text(raw["skin"], fallback.skin, 30),
    hair: text(raw["hair"], fallback.hair, 30),
    hairStyle: hairStyles.includes(raw["hairStyle"] as HairStyle) ? raw["hairStyle"] as HairStyle : fallback.hairStyle,
    outfit: text(raw["outfit"], fallback.outfit, 30),
    accessory: accessories.includes(raw["accessory"] as Accessory) ? raw["accessory"] as Accessory : fallback.accessory,
    expression: expressions.includes(raw["expression"] as Expression) ? raw["expression"] as Expression : fallback.expression,
    photo: photo(raw["photo"]),
    description: text(raw["description"], "", 180),
  };
}

/** Migrates older saves and validates data arriving from a shared URL. */
export function normalizeConfig(value: unknown): GameConfig {
  const raw = isRecord(value) ? value : {};
  const modes = MODES.map((item) => item.id);
  const themes = THEMES.map((item) => item.id);
  const bosses = BOSSES.map((item) => item.id);
  const gameIds = MINI_GAMES.map((item) => item.id);
  const memories = Array.isArray(raw["memories"]) ? raw["memories"] : [];
  const quiz = isRecord(raw["quiz"]) ? raw["quiz"] : {};
  const choices = Array.isArray(quiz["choices"]) ? quiz["choices"] : [];
  const requested = Array.isArray(raw["selectedGames"]) ? raw["selectedGames"] : [];
  const selectedGames = requested.filter((id): id is MiniGameId => gameIds.includes(id as MiniGameId))
    .filter((id, index, all) => all.indexOf(id) === index);
  for (const id of DEFAULT_CONFIG.selectedGames) if (selectedGames.length < 3 && !selectedGames.includes(id)) selectedGames.push(id);
  const correct = quiz["correct"];
  return {
    p1: text(raw["p1"], DEFAULT_CONFIG.p1, 14),
    p2: text(raw["p2"], DEFAULT_CONFIG.p2, 14),
    mode: modes.includes(raw["mode"] as DuoMode) ? raw["mode"] as DuoMode : DEFAULT_CONFIG.mode,
    theme: themes.includes(raw["theme"] as ThemeId) ? raw["theme"] as ThemeId : DEFAULT_CONFIG.theme,
    a1: normalizeAvatar(raw["a1"], DEFAULT_CONFIG.a1),
    a2: normalizeAvatar(raw["a2"], DEFAULT_CONFIG.a2),
    memories: DEFAULT_CONFIG.memories.map((fallback, index) => {
      const memory = isRecord(memories[index]) ? memories[index] : {};
      return { title: text(memory["title"], fallback.title, 40), text: text(memory["text"], fallback.text, MAX_TEXT), photo: photo(memory["photo"]) };
    }),
    selectedGames: selectedGames.slice(0, 3),
    boss: bosses.includes(raw["boss"] as BossId) ? raw["boss"] as BossId : DEFAULT_CONFIG.boss,
    quiz: {
      question: text(quiz["question"], DEFAULT_CONFIG.quiz.question, 90),
      choices: DEFAULT_CONFIG.quiz.choices.map((fallback, index) => text(choices[index], fallback, 40)),
      correct: typeof correct === "number" && correct >= 0 && correct < 3 ? Math.floor(correct) : DEFAULT_CONFIG.quiz.correct,
      good: text(quiz["good"], DEFAULT_CONFIG.quiz.good, MAX_TEXT),
      bad: text(quiz["bad"], DEFAULT_CONFIG.quiz.bad, MAX_TEXT),
    },
    finalMessage: text(raw["finalMessage"], DEFAULT_CONFIG.finalMessage, 400),
    reward: text(raw["reward"], DEFAULT_CONFIG.reward, 40),
  };
}

export const STORAGE_KEY = "joueur2-config-v1";
