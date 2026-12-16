import { Info } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { Bond, BossId } from "@/lib/chroniques";

const BOSS_MEANINGS: Record<BossId, Record<Bond, string>> = {
  architecte: {
    love: "Ses murailles évoquent les routines et les épreuves qui rigidifient parfois une histoire d’amour. Les franchir à deux, c’est se rappeler que ce que vous avez construit ensemble est plus fort que les blocages.",
    friendship:
      "Ses murailles évoquent les habitudes et les obstacles du quotidien qui éloignent parfois les amis. Les franchir à deux, c’est célébrer tout ce que votre complicité a déjà bâti.",
    family:
      "Ses murailles évoquent les routines, les non-dits et les épreuves qui dressent parfois des murs dans une famille. Les franchir à deux, c’est révéler la force des liens et des souvenirs que vous avez construits ensemble.",
  },
  sablier: {
    love: "Son sablier rappelle le temps qui passe, les changements de rythme et les chemins qui évoluent. L’affronter à deux, c’est choisir de préserver votre lien et de continuer à vous retrouver, au fil des saisons de la vie.",
    friendship:
      "Son sablier rappelle que chacun évolue, que les rythmes se décalent et que les vies s’éloignent parfois. L’affronter à deux, c’est garder une place pour votre amitié, malgré le temps qui passe.",
    family:
      "Son sablier rappelle que chacun grandit, que les rythmes changent et que les repères se déplacent. L’affronter à deux, c’est garder le fil de votre histoire familiale à travers les années.",
  },
};

export function BossInfo({ boss, bond }: { boss: { id: BossId; title: string }; bond: Bond }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="trial-info-trigger boss-info-trigger"
          aria-label={`Sens et réalité : ${boss.title}`}
          onClick={(event) => event.stopPropagation()}
        >
          <Info size={16} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        collisionPadding={12}
        className="trial-help-popover boss-help-popover"
        aria-label={`Sens et réalité de ${boss.title}`}
      >
        <span className="overline">Sens & réalité</span>
        <h3>{boss.title}</h3>
        <p>{BOSS_MEANINGS[boss.id][bond]}</p>
      </PopoverContent>
    </Popover>
  );
}
