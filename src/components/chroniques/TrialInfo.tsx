import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { TRIAL_MEANINGS, type Bond, type TrialId, type TrialMeta } from "@/lib/chroniques";

const TRIAL_HELP: Record<TrialId, string> = {
  veille:
    "Déplace-toi d’abri en abri, hors des faisceaux des sentinelles, jusqu’au refuge. Chaque alerte coûte 20 % et la lenteur réduit aussi le score : observe, puis avance au bon moment.",
  runes:
    "Retourne deux cartes à la fois pour réunir les six paires en 30 secondes. Mémorise leur place et vise neuf coups ou moins, rapidement, pour maximiser ton score.",
  harmonie:
    "Tape chaque note d’un appui bref quand elle atteint la ligne dorée, sans rien maintenir. Vise « Parfait » et enchaîne les notes pour gonfler ton combo et ton score.",
  sanctuaire:
    "Choisis un gardien puis l’action correspondant à son besoin avant que sa patience ne s’épuise. Commence par la jauge la plus basse : le score mesure l’harmonie moyenne maintenue.",
  arcanes:
    "Réponds juste et rapidement aux quatre questions sur votre duo. Garde les jokers 50/50 et Intuition pour les questions difficiles afin de préserver ton score.",
  labyrinthe:
    "Ramasse les trois fragments puis rejoins la sortie avant que la torche ne s’éteigne. Évite les ombres et avance sans détour : chaque collision coûte 10 % et du temps.",
};

export function TrialInfo({ trial, bond }: { trial: TrialMeta; bond: Bond }) {
  const meaning = TRIAL_MEANINGS[trial.id];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="trial-info-trigger"
          aria-label={`Comment jouer : ${trial.title}`}
          onClick={(event) => event.stopPropagation()}
        >
          <Info size={16} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        collisionPadding={12}
        className="trial-help-popover"
        aria-label={`Comment jouer à ${trial.title}`}
      >
        <span className="overline">Comment jouer · Bien scorer</span>
        <h3>{trial.title}</h3>
        <p>{TRIAL_HELP[trial.id]}</p>
        <div className="trial-meaning">
          <span className="overline">Sens & symbolique</span>
          <strong>{meaning.theme}</strong>
          <p>{meaning.byBond[bond]}</p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
