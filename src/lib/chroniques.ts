import { HAIR_SWATCHES, getHairSwatchById } from "@/config/hairPalette";
import { beardManifestEntry, readyBeardOptions } from "./beard-options";
import { eyebrowManifestEntry, readyEyebrowOptions } from "./eyebrow-options";
import { availableEyesOptions, eyesManifestEntry, readyEyesOptions } from "./eyes-options";
import { hairManifestEntry, readyHairOptions } from "./hair-options";
import { outfitManifestEntry, readyOutfitOptions } from "./outfit-options";
import { defaultSkinId, normalizeSkinId } from "./skin-options";

export type Bond = "love" | "friendship" | "family";
export type HairStyle = string;
export type EyeShape = string;
export type Brows = string;
export type Glasses = "none" | "rondes" | "carrees" | "fines";
export type FacialHair = string;
export type Outfit = string;
export type Accessory = "none" | "echarpe" | "casque" | "livre" | "lanterne" | "sac" | "appareil";
export type TrialId = "veille" | "runes" | "harmonie" | "sanctuaire" | "arcanes" | "labyrinthe";
export type BossId = "architecte" | "sablier";
export type SkillId = "sync" | "aegis" | "crit";

export type Hero = {
  name: string;
  skin: string;
  eyes: EyeShape;
  eyeColor: string;
  brows: Brows;
  glasses: Glasses;
  facial: FacialHair;
  freckles: boolean;
  hairStyle: HairStyle;
  hairSwatchId?: string;
  hairColor: string;
  outfit: Outfit;
  outfitColor: string;
  accessory: Accessory;
};
export type Memory = { title: string; text: string; photo?: string };
export type QuizQuestion = { question: string; choices: string[]; correct: number; hint: string };
export type Chronicle = {
  bond: Bond;
  h1: Hero;
  h2: Hero;
  trials: TrialId[];
  memories: Memory[];
  quiz: QuizQuestion[];
  boss: BossId;
  victoryMessage: string;
  reward: string;
};

export const MAX_TEXT = 140;
/** Compressed JPEG data URL; larger values are dropped when a chronicle is validated. */
export const MAX_PHOTO_CHARS = 260000;
export function isPhoto(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= MAX_PHOTO_CHARS &&
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value)
  );
}
export const STORAGE_KEY = "chroniques-a-deux-v1";

export const BONDS: { id: Bond; label: string; description: string }[] = [
  { id: "love", label: "Amour", description: "Une chronique pour l'être aimé" },
  { id: "friendship", label: "Amitié", description: "Une quête entre compagnons d'armes" },
  { id: "family", label: "Famille", description: "La saga de votre lignée" },
];

export const SKINS = [
  "#F6D9C2",
  "#EEC4A0",
  "#E0AC84",
  "#C98E62",
  "#A86F47",
  "#8A5635",
  "#6B4027",
  "#4A2C1C",
];
export const EYE_COLORS = ["#4B3222", "#2E5B7A", "#4F6B3A", "#6B7A86", "#7A5A2E"];
export const HAIR_COLORS = HAIR_SWATCHES.map((swatch) => swatch.hex);
export const OUTFIT_COLORS = [
  "#6E3B2A",
  "#3F5A3C",
  "#2E4057",
  "#7A2E36",
  "#5A4A6E",
  "#8A6A3A",
  "#3A3A42",
  "#A0522D",
];

export const HAIR_STYLES: { id: HairStyle; label: string }[] = [
  { id: "court", label: "Court" },
  { id: "degrade", label: "Dégradé" },
  { id: "meche", label: "Mèche" },
  { id: "boucles", label: "Bouclé" },
  { id: "afro", label: "Afro" },
  { id: "frange", label: "Carré frange" },
  { id: "milong", label: "Mi-long" },
  { id: "longs", label: "Longs lisses" },
  { id: "queue", label: "Queue-de-cheval" },
  { id: "chignon", label: "Chignon" },
  { id: "tresses", label: "Tresses" },
  { id: "rase", label: "Rasé" },
  { id: "chauve", label: "Chauve" },
];
export const READY_HAIR_STYLES = readyHairOptions();
const FIRST_READY_HAIR_STYLE: HairStyle = READY_HAIR_STYLES[0]?.id ?? "";

export const EYES: { id: EyeShape; label: string }[] = [
  { id: "amande", label: "Amande" },
  { id: "ronds", label: "Ronds" },
  { id: "percants", label: "Perçants" },
  { id: "doux", label: "Doux" },
  { id: "rieurs", label: "Rieurs" },
];
export const READY_EYES = readyEyesOptions();
export const ATELIER_EYES_OPTIONS = availableEyesOptions();
const FIRST_AVAILABLE_EYES: EyeShape = ATELIER_EYES_OPTIONS[0]?.id ?? "";
export const BROWS: { id: Brows; label: string }[] = [
  { id: "fins", label: "Fins" },
  { id: "epais", label: "Épais" },
  { id: "arques", label: "Arqués" },
  { id: "fronces", label: "Froncés" },
];
export const READY_BROWS = readyEyebrowOptions();
const FIRST_READY_BROW: Brows = READY_BROWS[0]?.id ?? "";
export const GLASSES: { id: Glasses; label: string }[] = [
  { id: "none", label: "Aucune" },
  { id: "rondes", label: "Rondes" },
  { id: "carrees", label: "Carrées" },
  { id: "fines", label: "Fines" },
];
export const FACIAL: { id: FacialHair; label: string }[] = [
  { id: "none", label: "Aucune" },
  { id: "courte", label: "Barbe courte" },
  { id: "barbe", label: "Barbe" },
  { id: "moustache", label: "Moustache" },
  { id: "bouc", label: "Bouc" },
];
export const READY_FACIAL = readyBeardOptions();

export const OUTFITS: { id: Outfit; label: string }[] = [
  { id: "cuir", label: "Veste en cuir" },
  { id: "explorateur", label: "Manteau d'explorateur" },
  { id: "pull", label: "Pull cosy" },
  { id: "cape", label: "Cape légère" },
  { id: "urbain", label: "Tenue urbaine" },
  { id: "armure", label: "Armure légère" },
  { id: "mage", label: "Tunique runique" },
  { id: "voyageur", label: "Gilet de voyageur" },
];
export const READY_OUTFITS = readyOutfitOptions();
const FIRST_READY_OUTFIT: Outfit = READY_OUTFITS[0]?.id ?? "";

export const ACCESSORIES: { id: Accessory; label: string }[] = [
  { id: "none", label: "Aucun" },
  { id: "echarpe", label: "Écharpe" },
  { id: "casque", label: "Casque audio" },
  { id: "livre", label: "Livre" },
  { id: "lanterne", label: "Lanterne" },
  { id: "sac", label: "Sac à dos" },
  { id: "appareil", label: "Appareil photo" },
];

export type TrialMeta = {
  id: TrialId;
  title: string;
  tagline: string;
  glyph: string;
  /** Displayed duration in seconds. */
  seconds: string;
  objective: string;
  controls: string;
  tip: string;
};
export const TRIALS: TrialMeta[] = [
  {
    id: "veille",
    seconds: "20",
    title: "La Veille de la Forêt",
    tagline: "Infiltration tactique",
    glyph: "◐",
    objective:
      "Traverse la clairière jusqu'au refuge sans entrer dans le cône de lumière des quatre sentinelles.",
    controls: "Flèches à l'écran ou du clavier. Seules trois touffes de hautes herbes te cachent.",
    tip: "Les rondes sont vives : avance d'abri en abri quand les regards se détournent. Chaque alerte coûte 20 %.",
  },
  {
    id: "runes",
    seconds: "30",
    title: "Les Runes Jumelles",
    tagline: "Mémoire à contraintes",
    glyph: "◆",
    objective: "Retrouve les 6 paires de runes de la grille 4 × 3.",
    controls:
      "Touche une rune pour la retourner. La rune Œil révèle une paire, la rune Scellée s'ouvre après 2 paires.",
    tip: "Vise 9 coups ou moins : chaque coup en trop et chaque seconde perdue réduisent le score.",
  },
  {
    id: "harmonie",
    seconds: "20",
    title: "L'Harmonie des Astres",
    tagline: "Rythme à 3 voies",
    glyph: "♪",
    objective: "Frappe chaque note d'un appui bref quand elle touche la ligne dorée.",
    controls: "Touche les 3 pads (ou D, F, J) : un appui court par note, sans rien maintenir.",
    tip: "Parfait = 100 %, Bien = 60 %. Le combo multiplie ton éclat.",
  },
  {
    id: "sanctuaire",
    seconds: "20",
    title: "Le Sanctuaire Sylvestre",
    tagline: "Gestion multi-besoins",
    glyph: "✦",
    objective: "Réponds aux besoins des 3 gardiens avant que leur patience ne s'épuise.",
    controls: "Choisis un gardien, puis l'action : Nourrir, Soigner, Apaiser ou Abriter.",
    tip: "Commence par la jauge la plus basse. Une mauvaise action fait perdre patience.",
  },
  {
    id: "arcanes",
    seconds: "20",
    title: "L'Épreuve des Arcanes",
    tagline: "Quiz stratégique",
    glyph: "✶",
    objective: "Réponds aux 4 questions sur votre duo. Plus tu es rapide, plus tu gagnes.",
    controls:
      "Touche une réponse. Jokers uniques : 50/50 retire une mauvaise réponse, Intuition donne un indice.",
    tip: "Garde tes jokers pour les questions difficiles.",
  },
  {
    id: "labyrinthe",
    seconds: "20–25",
    title: "Le Labyrinthe des Échos",
    tagline: "Exploration dans le brouillard",
    glyph: "▦",
    objective:
      "Récupère les 3 fragments de souvenir puis atteins la sortie avant que la torche ne s'éteigne.",
    controls: "Flèches à l'écran, du clavier ou glisse sur le labyrinthe.",
    tip: "Évite les ombres errantes : elles dévorent ta torche. Chaque fragment la ravive.",
  },
];

/** What each trial says about the duo: a short theme, then a reading adapted to the bond. */
export const TRIAL_MEANINGS: Record<TrialId, { theme: string; byBond: Record<Bond, string> }> = {
  veille: {
    theme: "Le bon rythme · Les signaux · L’espace de chacun",
    byBond: {
      love: "Aimer, c’est avancer au bon rythme : observer les signaux de l’autre et respecter son espace, sans jamais se précipiter.",
      friendship:
        "Une amitié durable avance au bon rythme : on observe les signaux de l’autre et on respecte son espace, sans rien précipiter.",
      family:
        "En famille, chacun avance à son rythme : observer les signaux discrets et respecter l’espace de chacun, sans précipitation, garde tout le monde proche.",
    },
  },
  runes: {
    theme: "Mémoire partagée · Attention aux détails · Patience",
    byBond: {
      love: "Chaque paire retrouvée est un souvenir gardé à deux : l’attention aux détails et la patience révèlent ce qui demande du temps.",
      friendship:
        "Chaque paire retrouvée est une histoire que vous seuls connaissez : l’attention aux détails et la patience révèlent ce qui demande du temps.",
      family:
        "Chaque paire retrouvée est un souvenir de famille transmis : l’attention aux détails et la patience révèlent ce qui demande du temps.",
    },
  },
  harmonie: {
    theme: "Écoute mutuelle · Justesse de l’instant · Temps accordés",
    byBond: {
      love: "Un couple trouve sa musique en s’écoutant : saisir l’instant juste et savourer le plaisir d’accorder vos temps, plutôt que d’aller trop vite.",
      friendship:
        "Entre amis, on ne vit pas toujours au même tempo : s’écouter, saisir l’instant juste et prendre plaisir à accorder ses temps vaut mieux qu’aller trop vite.",
      family:
        "Dans une famille, chacun a son tempo : s’écouter, être là à l’instant juste et prendre plaisir à accorder ses temps, plutôt que d’aller trop vite.",
    },
  },
  sanctuaire: {
    theme: "Besoins de chacun · Soutien · Priorités",
    byBond: {
      love: "Prendre soin de l’autre, c’est voir que ses besoins diffèrent des vôtres et trouver l’équilibre entre le soutenir et choisir ce qui compte d’abord.",
      friendship:
        "Être un ami, c’est remarquer que chacun a des besoins différents et trouver l’équilibre entre soutenir et donner la priorité à ce qui presse.",
      family:
        "Dans une famille, chacun a des besoins différents : y prêter attention et équilibrer soutien et priorités permet de n’oublier personne.",
    },
  },
  arcanes: {
    theme: "Souvenirs communs · Intuition · Le sel de votre histoire",
    byBond: {
      love: "Bien répondre, c’est retrouver la complicité de vos souvenirs communs : l’intuition et les petits détails font tout le sel de votre histoire.",
      friendship:
        "Bien répondre, c’est retrouver la complicité de vos souvenirs communs : l’intuition et les anecdotes partagées font tout le sel de votre amitié.",
      family:
        "Bien répondre, c’est retrouver la complicité des souvenirs de famille : l’intuition et les petites histoires transmises font tout le sel de votre histoire.",
    },
  },
  labyrinthe: {
    theme: "Pas à pas · Se repérer ensemble · Confiance",
    byBond: {
      love: "Toute histoire d’amour traverse l’inconnu : avancer pas à pas, se repérer ensemble et garder confiance quand la visibilité est réduite.",
      friendship:
        "Même les amis traversent l’inconnu : avancer pas à pas, se repérer ensemble et garder confiance quand la visibilité est réduite.",
      family:
        "Une famille traverse aussi l’inconnu : avancer pas à pas, se repérer ensemble et garder confiance quand la visibilité est réduite.",
    },
  },
};

export const BOSSES: { id: BossId; title: string; subtitle: string; description: string }[] = [
  {
    id: "architecte",
    title: "L'Architecte d'Obsidienne",
    subtitle: "Colosse runique",
    description:
      "Gardien de pierre et de braises. Brise ses piliers pour exposer son cœur, esquive ses ondes de choc.",
  },
  {
    id: "sablier",
    title: "L'Ombre du Sablier",
    subtitle: "Spectre temporel",
    description:
      "Duelliste éthéré qui joue avec le tempo. Pare ses lames, ignore ses feintes, dissipe ses illusions.",
  },
];

export const SKILLS: {
  id: SkillId;
  title: string;
  threshold: number;
  cost: number;
  description: string;
}[] = [
  {
    id: "sync",
    title: "Frappe Synchronisée",
    threshold: 40,
    cost: 50,
    description: "Vos deux lames frappent ensemble : dégâts × 2,5",
  },
  {
    id: "aegis",
    title: "Bouclier d'Égide",
    threshold: 60,
    cost: 40,
    description: "Absorbe entièrement la prochaine attaque",
  },
  {
    id: "crit",
    title: "Coup Critique",
    threshold: 80,
    cost: 60,
    description: "Frappe critique garantie : dégâts × 3",
  },
];

export const REWARDS = [
  "Week-end surprise à deux",
  "Dîner aux chandelles",
  "Journée d'aventure au choix",
  "Soirée jeux & raclette",
  "Petit-déjeuner au lit",
];

/** Later trials weigh more: the duo grows stronger as the chronicle advances. */
export const TRIAL_WEIGHTS = [1, 1.2, 1.5];

export function computePower(scores: number[]) {
  let total = 0,
    weights = 0;
  scores.forEach((score, index) => {
    const w = TRIAL_WEIGHTS[index] ?? 1;
    total += score * w;
    weights += w;
  });
  const average = weights ? Math.round(total / weights) : 0;
  return {
    average,
    index: 100 + average * 9,
    damage: 8 + Math.round(average * 0.12),
    startCharge: Math.round(average * 0.6),
    critChance: 5 + Math.round(average * 0.25),
    skills: SKILLS.filter((skill) => average >= skill.threshold).map((skill) => skill.id),
  };
}

export function computeRank(average: number, hpLeftPercent: number) {
  const final = Math.round(average * 0.7 + hpLeftPercent * 0.3);
  return { final, rank: final >= 90 ? "S" : final >= 75 ? "A" : final >= 55 ? "B" : "C" };
}

/** One summary for the power screen, epilogue and downloadable card. */
export function computeSummary(scores: number[], life = 100) {
  const power = computePower(scores);
  return { power, ...computeRank(power.average, life) };
}

export function defaultVictoryMessage(bond: Bond, name: string) {
  return PRESETS[bond].victoryMessage.replace("{hero2}", name);
}

/** Only the untouched example is migrated; personal messages remain verbatim. */
export function victoryMessageFor(config: Chronicle) {
  const template = PRESETS[config.bond].victoryMessage;
  const legacy = template.replace("{hero2}", "Léa");
  return config.victoryMessage === template || config.victoryMessage === legacy
    ? defaultVictoryMessage(config.bond, config.h2.name)
    : config.victoryMessage;
}

const hero = (name: string, look: Omit<Hero, "name">): Hero => ({ name, ...look });

const PRESETS: Record<
  Bond,
  { memories: Memory[]; quiz: QuizQuestion[]; victoryMessage: string; reward: string }
> = {
  love: {
    memories: [
      {
        title: "Là où tout a commencé",
        text: "Une soirée jeux chez des amis, une partie de Uno, et tu as triché. J'ai su tout de suite que c'était toi.",
      },
      {
        title: "Lisbonne sous l'orage",
        text: "Perdus dans l'Alfama, trempés jusqu'aux os, on a fini dans un bar à fado à danser comme si de rien n'était.",
      },
      {
        title: "Le rituel du dimanche",
        text: "Crêpes, pyjama et notre série préférée. Personne ne doit savoir qu'on chante le générique à tue-tête.",
      },
    ],
    quiz: [
      {
        question: "Où nos routes se sont-elles croisées ?",
        choices: ["Une soirée jeux chez des amis", "Un café en terrasse", "Un festival d'été"],
        correct: 0,
        hint: "Il y avait des cartes… et de la triche.",
      },
      {
        question: "Quel festin commande-t-on le plus ?",
        choices: ["Pizza quatre fromages", "Sushis saumon", "Burger double cheddar"],
        correct: 1,
        hint: "Ça vient du pays du soleil levant.",
      },
      {
        question: "Quelle cité nous a trempés jusqu'aux os ?",
        choices: ["Rome", "Lisbonne", "Bruxelles"],
        correct: 1,
        hint: "On y a dansé sur du fado.",
      },
      {
        question: "Quel est notre rituel sacré du dimanche ?",
        choices: ["Randonnée à l'aube", "Brunch au restaurant", "Crêpes et série en pyjama"],
        correct: 2,
        hint: "Ça se savoure en pyjama.",
      },
    ],
    victoryMessage:
      "{hero2}, chaque chapitre de ma vie est plus beau depuis que tu l'écris avec moi. Merci d'être ma partenaire de quête, aujourd'hui et pour toutes les aventures à venir. Je t'aime.",
    reward: "Week-end surprise à deux",
  },
  friendship: {
    memories: [
      {
        title: "Le serment du fou rire",
        text: "Un fou rire au pire moment, un regard complice… et des années d'amitié ont commencé sans prévenir.",
      },
      {
        title: "L'expédition improvisée",
        text: "Un sac bouclé en cinq minutes, aucune carte et beaucoup trop de biscuits. On en parle encore.",
      },
      {
        title: "Le conseil des sages",
        text: "Deux chaises, un thé froid et nos grandes théories sur la vie. Avec toi, même les jours gris brillent.",
      },
    ],
    quiz: [
      {
        question: "Quelle est notre activité légendaire ?",
        choices: ["Refaire le monde", "Courir un marathon", "Cuisiner gastronomique"],
        correct: 0,
        hint: "Ça se fait assis, souvent tard.",
      },
      {
        question: "Qu'emporte-t-on toujours en trop ?",
        choices: ["Des cartes routières", "Des biscuits", "Des parapluies"],
        correct: 1,
        hint: "Ça croque.",
      },
      {
        question: "Notre boisson du conseil des sages ?",
        choices: ["Thé froid", "Café serré", "Chocolat chaud"],
        correct: 0,
        hint: "C'est servi avec des glaçons.",
      },
      {
        question: "Comment notre amitié a-t-elle commencé ?",
        choices: ["Un projet d'école", "Un fou rire", "Un voyage"],
        correct: 1,
        hint: "Au pire moment possible.",
      },
    ],
    victoryMessage:
      "Merci d'être ce compagnon de route sur qui je peux toujours compter. Nos fous rires et nos expéditions sont mes plus beaux trophées.",
    reward: "Journée d'aventure au choix",
  },
  family: {
    memories: [
      {
        title: "La grande tablée",
        text: "La table un peu trop petite, tout le monde parle en même temps, et c'est exactement ce qu'on aime.",
      },
      {
        title: "Le voyage de la tribu",
        text: "Une voiture pleine à craquer, des chansons approximatives et ce fou rire qui nous suit encore.",
      },
      {
        title: "La recette secrète",
        text: "Farine partout, chefs autoproclamés et un dessert raté. Le souvenir, lui, est parfaitement réussi.",
      },
    ],
    quiz: [
      {
        question: "Le meilleur ingrédient de nos réunions ?",
        choices: ["Les fous rires", "Le silence", "La télé"],
        correct: 0,
        hint: "Ça s'entend de loin.",
      },
      {
        question: "Qu'est-ce qui déborde toujours en voyage ?",
        choices: ["Le coffre", "Le réservoir", "L'agenda"],
        correct: 0,
        hint: "On ne peut jamais le fermer.",
      },
      {
        question: "Comment a fini la recette secrète ?",
        choices: ["Primée", "Ratée mais mémorable", "Jamais commencée"],
        correct: 1,
        hint: "Le souvenir, lui, est réussi.",
      },
      {
        question: "Où se retrouve toute la tribu ?",
        choices: ["Autour de la table", "Au cinéma", "À la plage"],
        correct: 0,
        hint: "Elle est toujours un peu trop petite.",
      },
    ],
    victoryMessage:
      "Notre plus belle saga, c'est la famille que nous formons. Merci pour tous ces petits instants qui deviennent de grandes légendes.",
    reward: "Soirée jeux & raclette",
  },
};

export const DEFAULT_CONFIG: Chronicle = {
  bond: "love",
  h1: hero("Thomas", {
    skin: defaultSkinId(),
    eyes: FIRST_AVAILABLE_EYES,
    eyeColor: "#4B3222",
    brows: FIRST_READY_BROW || "epais",
    glasses: "none",
    facial: READY_FACIAL.some(({ id }) => id === "courte") ? "courte" : "none",
    freckles: false,
    hairStyle: FIRST_READY_HAIR_STYLE,
    hairSwatchId: "espresso",
    hairColor: getHairSwatchById("espresso").hex,
    outfit: FIRST_READY_OUTFIT,
    outfitColor: "#6E3B2A",
    accessory: "lanterne",
  }),
  h2: hero("Léa", {
    skin: defaultSkinId(),
    eyes: FIRST_AVAILABLE_EYES,
    eyeColor: "#4F6B3A",
    brows: FIRST_READY_BROW || "arques",
    glasses: "rondes",
    facial: "none",
    freckles: true,
    hairStyle: FIRST_READY_HAIR_STYLE,
    hairSwatchId: "auburn",
    hairColor: getHairSwatchById("auburn").hex,
    outfit: FIRST_READY_OUTFIT,
    outfitColor: "#3F5A3C",
    accessory: "echarpe",
  }),
  trials: ["veille", "harmonie", "arcanes"],
  memories: PRESETS.love.memories,
  quiz: PRESETS.love.quiz,
  boss: "architecte",
  victoryMessage: defaultVictoryMessage("love", "Léa"),
  reward: PRESETS.love.reward,
};

/** Loads the examples and tone of a bond while keeping the heroes and trials. */
export function applyBond(config: Chronicle, bond: Bond): Chronicle {
  const preset = PRESETS[bond];
  return {
    ...config,
    bond,
    memories: preset.memories.map((m, i) => {
      const photo = config.memories[i]?.photo;
      return photo ? { ...m, photo } : { ...m };
    }),
    quiz: preset.quiz.map((q) => ({ ...q, choices: [...q.choices] })),
    victoryMessage: defaultVictoryMessage(bond, config.h2.name),
    reward: preset.reward,
  };
}

/** Toggles a trial in the ordered selection; never holds more than 3 or duplicates. */
export function toggleTrial(selected: TrialId[], id: TrialId): TrialId[] {
  if (selected.includes(id)) return selected.filter((t) => t !== id);
  return selected.length >= 3 ? selected : [...selected, id];
}

export function moveTrial(selected: TrialId[], index: number, delta: number): TrialId[] {
  const target = index + delta;
  if (target < 0 || target >= selected.length) return selected;
  const next = [...selected];
  const a = next[index],
    b = next[target];
  if (!a || !b) return selected;
  next[index] = b;
  next[target] = a;
  return next;
}

const WARM = [
  (t: string) => `${t}. Un fragment de notre légende, gravé pour toujours.`,
  (t: string) => `« ${t} » — un instant devenu précieux parce que je l'ai vécu avec toi.`,
  (t: string) => `${t}… À tes côtés, même les jours ordinaires deviennent des chapitres épiques.`,
  (t: string) => `Les chroniques s'en souviendront : ${t}.`,
];

/** Local rewrite, warm and gift-like, never longer than MAX_TEXT. */
export function embellish(text: string, variant: number): string {
  const base = text
    .trim()
    .replace(/^[«»"\s]+|[«»"\s]+$/g, "")
    .replace(/[.!…]+$/, "");
  if (!base) return "";
  const template = WARM[Math.abs(variant) % WARM.length] ?? WARM[0]!;
  let out = template(base);
  if (out.length > MAX_TEXT) {
    const overflow = out.length - MAX_TEXT + 1;
    out = template(base.slice(0, Math.max(0, base.length - overflow)).trimEnd() + "…");
  }
  return out.slice(0, MAX_TEXT).replace(/[.…]{2,}/g, "…");
}

/** Small seeded generator so a chronicle always produces the same maze. */
export function seeded(seedText: string) {
  let h = 2166136261;
  for (const c of seedText) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}
function str(v: unknown, fallback: string, max: number) {
  return typeof v === "string" ? v.slice(0, max) : fallback;
}
function pick<T extends string>(v: unknown, list: { id: T }[], fallback: T): T {
  return list.some((i) => i.id === v) ? (v as T) : fallback;
}
function color(v: unknown, fallback: string) {
  return typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v) ? v : fallback;
}

function normalizeHero(v: unknown, fb: Hero, legacyName: unknown): Hero {
  const r = isRecord(v) ? v : {};
  const swatch = getHairSwatchById(
    typeof r["hairSwatchId"] === "string" ? r["hairSwatchId"] : undefined,
  );
  const rawBrows = typeof r["brows"] === "string" ? r["brows"] : undefined;
  const rawHair = typeof r["hairStyle"] === "string" ? r["hairStyle"] : undefined;
  const rawOutfit = typeof r["outfit"] === "string" ? r["outfit"] : undefined;
  const rawFacial = typeof r["facial"] === "string" ? r["facial"] : undefined;
  const browEntry = rawBrows ? eyebrowManifestEntry(rawBrows) : undefined;
  const hairEntry = rawHair ? hairManifestEntry(rawHair) : undefined;
  const outfitEntry = rawOutfit ? outfitManifestEntry(rawOutfit) : undefined;
  const facialEntry = rawFacial ? beardManifestEntry(rawFacial) : undefined;
  const eyesEntry = eyesManifestEntry(r["eyes"]);

  return {
    name: str(r["name"] ?? legacyName, fb.name, 16),
    skin: normalizeSkinId(r["skin"]),
    eyes: pick(eyesEntry?.id, ATELIER_EYES_OPTIONS, FIRST_AVAILABLE_EYES),
    eyeColor: color(r["eyeColor"], fb.eyeColor),
    brows: READY_BROWS.length
      ? pick(browEntry?.id, READY_BROWS, FIRST_READY_BROW)
      : pick(r["brows"], BROWS, fb.brows),
    glasses: pick(r["glasses"], GLASSES, fb.glasses),
    facial: pick(facialEntry?.id, READY_FACIAL, "none"),
    freckles: typeof r["freckles"] === "boolean" ? r["freckles"] : fb.freckles,
    hairStyle: pick(hairEntry?.id, READY_HAIR_STYLES, FIRST_READY_HAIR_STYLE),
    hairSwatchId: swatch.id,
    hairColor: swatch.hex,
    outfit: pick(outfitEntry?.id, READY_OUTFITS, FIRST_READY_OUTFIT),
    outfitColor: color(r["outfitColor"], fb.outfitColor),
    accessory: pick(r["accessory"], ACCESSORIES, fb.accessory),
  };
}

/** Validates saves and shared links, and migrates older JOUEUR 2 saves. */
export function normalizeConfig(value: unknown): Chronicle {
  const r = isRecord(value) ? value : {};
  const bond = pick(r["bond"] ?? r["mode"], BONDS, DEFAULT_CONFIG.bond);
  const preset = PRESETS[bond];
  const rawTrials = Array.isArray(r["trials"]) ? r["trials"] : [];
  const trials = rawTrials
    .filter((t): t is TrialId => TRIALS.some((m) => m.id === t))
    .filter((t, i, all) => all.indexOf(t) === i)
    .slice(0, 3);
  for (const t of DEFAULT_CONFIG.trials)
    if (trials.length < 3 && !trials.includes(t)) trials.push(t);
  const mems = Array.isArray(r["memories"]) ? r["memories"] : [];
  let rawQuiz: unknown[] = Array.isArray(r["quiz"]) ? r["quiz"] : [];
  if (isRecord(r["quiz"])) rawQuiz = [r["quiz"]];
  return {
    bond,
    h1: normalizeHero(r["h1"], DEFAULT_CONFIG.h1, r["p1"]),
    h2: normalizeHero(r["h2"], DEFAULT_CONFIG.h2, r["p2"]),
    trials,
    memories: preset.memories.map((fb, i) => {
      const m = isRecord(mems[i]) ? mems[i] : {};
      const memory: Memory = {
        title: str(m["title"], fb.title, 40),
        text: str(m["text"], fb.text, MAX_TEXT),
      };
      if (isPhoto(m["photo"])) memory.photo = m["photo"];
      return memory;
    }),
    quiz: preset.quiz.map((fb, i) => {
      const q = isRecord(rawQuiz[i]) ? rawQuiz[i] : {};
      const choices = Array.isArray(q["choices"]) ? q["choices"] : [];
      const correct = q["correct"];
      return {
        question: str(q["question"], fb.question, 90),
        choices: fb.choices.map((c, ci) => str(choices[ci], c, 40)),
        correct:
          typeof correct === "number" && correct >= 0 && correct < 3
            ? Math.floor(correct)
            : fb.correct,
        hint: str(q["hint"], fb.hint, 80),
      };
    }),
    boss: pick(r["boss"], BOSSES, DEFAULT_CONFIG.boss),
    victoryMessage: str(
      r["victoryMessage"] ?? r["finalMessage"],
      defaultVictoryMessage(bond, normalizeHero(r["h2"], DEFAULT_CONFIG.h2, r["p2"]).name),
      400,
    ),
    reward: str(r["reward"], preset.reward, 50),
  };
}