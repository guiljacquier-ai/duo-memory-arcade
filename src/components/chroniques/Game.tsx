import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Download, RotateCcw } from "lucide-react";
import {
  BOSSES,
  SKILLS,
  TRIALS,
  TRIAL_MEANINGS,
  computeSummary,
  TRIAL_WEIGHTS,
  victoryMessageFor,
  type Chronicle,
  type TrialId,
} from "@/lib/chroniques";
import { PROGRESS_KEY, parseCheckpoint, chronicleSignature } from "@/lib/game-progress";
import { sfx } from "@/lib/sfx";
import { downloadSouvenirCard } from "@/lib/souvenir-card";
import { HeroArt, TrialArt } from "./Art";
import { SoundToggle } from "./Shell";
import { BossBattle } from "./BossBattle";
import { Veille } from "./trials/Veille";
import { Runes } from "./trials/Runes";
import { Harmonie } from "./trials/Harmonie";
import { Sanctuaire } from "./trials/Sanctuaire";
import { Arcanes } from "./trials/Arcanes";
import { Labyrinthe } from "./trials/Labyrinthe";
import type { TrialProps } from "./trials/Common";
const GAMES: Record<TrialId, (props: TrialProps) => React.ReactNode> = {
  veille: Veille,
  runes: Runes,
  harmonie: Harmonie,
  sanctuaire: Sanctuaire,
  arcanes: Arcanes,
  labyrinthe: Labyrinthe,
};
type Phase = "prologue" | "brief" | "trial" | "memory" | "power" | "boss" | "epilogue";
export function Game({ config }: { config: Chronicle }) {
  const [phase, setPhase] = useState<Phase>("prologue"),
    [chapter, setChapter] = useState(0),
    [scores, setScores] = useState<number[]>([]),
    [life, setLife] = useState(100),
    [download, setDownload] = useState(""),
    [busy, setBusy] = useState(false),
    [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = parseCheckpoint(localStorage.getItem(PROGRESS_KEY));
      if (
        saved &&
        saved.signature === chronicleSignature(config) &&
        saved.path === location.pathname + location.hash
      ) {
        setPhase(saved.phase);
        setChapter(saved.chapter);
        setScores(saved.scores);
        setLife(saved.life);
      }
    } catch {
      /* Storage unavailable: still playable. */
    }
    setLoaded(true);
  }, [config]);
  useEffect(() => {
    if (!loaded || phase === "prologue") return;
    try {
      if (phase === "epilogue") {
        localStorage.removeItem(PROGRESS_KEY);
        return;
      }
      localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify({
          phase: phase === "trial" ? "brief" : phase === "boss" ? "power" : phase,
          chapter,
          scores,
          life,
          path: location.pathname + location.hash,
          signature: chronicleSignature(config),
        }),
      );
    } catch {
      /* A full storage must not interrupt the game. */
    }
  }, [loaded, phase, chapter, scores, life, config]);
  const id = config.trials[chapter] ?? "veille",
    meta = TRIALS.find((t) => t.id === id)!,
    Active = GAMES[id],
    rank = computeSummary(scores, life),
    power = rank.power,
    memory = config.memories[chapter],
    boss = BOSSES.find((b) => b.id === config.boss)!;
  const begin = () => {
    setPhase("brief");
    sfx.click();
  };
  if (!loaded) return <div className="game-screen">Le récit s’ouvre…</div>;
  return (
    <div className="game-screen">
      <main className="game-shell">
        <header className="game-topbar">
          <Link to="/">← Quitter l'aventure</Link>
          <span className="overline">CHRONIQUES À DEUX</span>
          <SoundToggle />
        </header>
        {phase === "prologue" && (
          <div className="game-prologue reveal">
            <div className="game-heading">
              <span className="overline">Prologue · Le portail des échos</span>
              <h1>
                {config.h1.name} & {config.h2.name}
              </h1>
              <p>Une légende dont vous êtes les héros.</p>
            </div>
            <div className="prologue-coffret">
              <div className="game-stage coffret-frame" data-testid="prologue-scene">
                <img
                  className="prologue-forest"
                  src="/prologue-forest.png"
                  alt=""
                  width={1376}
                  height={768}
                  fetchPriority="high"
                />
                <div className="preview-heroes">
                  <HeroArt hero={config.h1} size={100} />
                  <HeroArt hero={config.h2} size={100} />
                </div>
              </div>
              <div className="dialogue rpg-panel coffret-frame">
                <div className="overline">Le chroniqueur</div>
                <p>
                  « Certaines histoires ne sont écrites dans aucun livre. Elles vivent dans un
                  regard, un fou rire, un souvenir partagé.
                </p>
                <p className="mt-3">
                  Ce soir, la forêt a ouvert un passage. Trois épreuves vous attendent. Au-delà,{" "}
                  {boss.title.toLowerCase()} garde le dernier chapitre. Votre lien sera votre force.
                  »
                </p>
                <button className="rpg-button" onClick={begin}>
                  Commencer notre quête <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}
        {phase === "brief" && (
          <section className="briefing rpg-panel reveal">
            <span className="overline">Briefing · Épreuve 0{chapter + 1} / 03</span>
            <h2>{meta.title}</h2>
            <TrialArt id={id} eager />
            <div className="briefing-meaning">
              <span className="overline">Sens & symbolique</span>
              <strong>{TRIAL_MEANINGS[id].theme}</strong>
              <p>{TRIAL_MEANINGS[id].byBond[config.bond]}</p>
            </div>
            <div className="briefing-block">
              <strong>Votre objectif</strong>
              <p>{meta.objective}</p>
            </div>
            <div className="briefing-block">
              <strong>Vos commandes</strong>
              <p>{meta.controls}</p>
            </div>
            <div className="briefing-block">
              <strong>Pour maximiser votre score</strong>
              <p>{meta.tip}</p>
            </div>
            <p className="text-xs text-muted-foreground my-5">
              Durée : {meta.seconds} secondes · Score de 0 à 100 % · Pause disponible
            </p>
            <button
              className="rpg-button w-full"
              onClick={() => {
                sfx.click();
                setPhase("trial");
              }}
            >
              Commencer l'épreuve <ArrowRight size={14} />
            </button>
          </section>
        )}
        {phase === "trial" && (
          <div className="reveal">
            <div className="hud">
              <div className="hud-stat">
                <span>
                  Épreuve {chapter + 1}/3 <b>{config.h2.name}</b>
                </span>
                <div className="meter">
                  <div className="meter-fill" style={{ width: `${(chapter / 3) * 100}%` }} />
                </div>
              </div>
              <div className="hud-stat">
                <span>
                  Puissance accumulée <b>{power.index}</b>
                </span>
                <div className="meter">
                  <div className="meter-fill" style={{ width: `${power.average}%` }} />
                </div>
              </div>
            </div>
            <Active
              key={chapter}
              config={config}
              onDone={(score) => {
                setScores((s) => [...s, Math.max(0, Math.min(100, score))]);
                setPhase("memory");
                sfx.chest();
              }}
            />
          </div>
        )}
        {phase === "memory" && (
          <section className="memory-reveal rpg-panel reveal">
            <div className="score-seal">{scores[chapter]} %</div>
            <span className="overline">Souvenir débloqué · Chapitre 0{chapter + 1}</span>
            <h2>{memory?.title}</h2>
            <div className="text-primary text-xl">─ ◇ ─</div>
            {memory?.photo && (
              <figure className="memory-photo">
                <img src={memory.photo} alt={`Photo du souvenir : ${memory.title}`} />
              </figure>
            )}
            <blockquote>« {memory?.text} »</blockquote>
            <p className="text-xs text-muted-foreground mb-6">
              Votre lien s'affirme. Ce souvenir renforce votre puissance.
            </p>
            <button
              className="rpg-button w-full"
              onClick={() => {
                if (chapter < 2) {
                  setChapter((c) => c + 1);
                  setPhase("brief");
                } else setPhase("power");
              }}
            >
              {chapter < 2 ? "Poursuivre la quête" : "Se préparer au gardien"}
              <ArrowRight size={14} />
            </button>
          </section>
        )}
        {phase === "power" && (
          <section className="briefing rpg-panel reveal">
            <span className="overline">Le lien est votre plus grande arme</span>
            <h2>La puissance du duo.</h2>
            <p className="text-xs leading-7 text-muted-foreground">
              Vos trois scores ont forgé votre force. La dernière épreuve pèse davantage : vous
              grandissez tout au long de la quête.
            </p>
            <div className="power-grid">
              {scores.map((s, i) => (
                <div key={i}>
                  <strong>{s} %</strong>
                  <small>
                    ÉPREUVE {i + 1} · ×{TRIAL_WEIGHTS[i]}
                  </small>
                </div>
              ))}
            </div>
            <div className="text-center border-y border-border py-5">
              <span className="overline">Indice de Puissance du Duo</span>
              <h3 className="text-5xl text-primary my-2">{power.index}</h3>
              <p className="text-xs text-muted-foreground">
                Moyenne pondérée {power.average} % · Dégâts {power.damage} · Charge initiale{" "}
                {power.startCharge} %
              </p>
            </div>
            <div className="skill-list mt-5">
              {SKILLS.map((s) => (
                <div
                  key={s.id}
                  className={power.skills.includes(s.id) ? "text-primary" : "text-muted-foreground"}
                >
                  {power.skills.includes(s.id) ? "✦" : "◇"} {s.title}
                  <small>
                    {power.skills.includes(s.id)
                      ? s.description
                      : `Débloquée à ${s.threshold} % de moyenne pondérée`}
                  </small>
                </div>
              ))}
            </div>
            <div className="briefing-block mt-6">
              <strong>{boss.title}</strong>
              <p>
                {boss.description} En dessous de 50 % de vie, ses assauts s'accélèrent. Parer et
                esquiver se font juste avant l'impact, quand la lueur s'allume.
              </p>
            </div>
            <button className="rpg-button w-full mt-5" onClick={() => setPhase("boss")}>
              Affronter le gardien <ArrowRight size={14} />
            </button>
          </section>
        )}
        {phase === "boss" && (
          <BossBattle
            config={config}
            scores={scores}
            onWin={(hp) => {
              setLife(hp);
              setPhase("epilogue");
            }}
          />
        )}
        {phase === "epilogue" && (
          <section className="epilogue rpg-panel reveal">
            <span className="overline">Épilogue · Le dernier chapitre</span>
            <h1>Votre légende est écrite.</h1>
            <div className="rank">{rank.rank}</div>
            <span className="overline">Rang du duo · Bilan final {rank.final} / 100</span>
            <p className="text-xs text-primary mt-3">
              Puissance {power.index} · Réussite pondérée {power.average} %
            </p>
            <h2 className="text-xl mt-4">
              {config.h1.name} & {config.h2.name}
            </h2>
            <div className="flex justify-center mt-5 mb-6">
              <HeroArt hero={config.h1} size={85} />
              <HeroArt hero={config.h2} size={85} />
            </div>
            <p className="text-xs leading-7 text-muted-foreground mb-6">
              Le gardien s'incline. Les ombres se retirent. Ce n'était pas votre force seule qui a
              ouvert le passage, mais ce lien que rien ne peut effacer.
            </p>
            {config.memories.map((m, i) => (
              <div className="epilogue-memory" key={i}>
                <span className="overline">
                  Chapitre 0{i + 1} · {scores[i]} %
                </span>
                <h3>{m.title}</h3>
                {m.photo && (
                  <figure className="memory-photo small">
                    <img src={m.photo} alt={`Photo du souvenir : ${m.title}`} />
                  </figure>
                )}
                <p>{m.text}</p>
              </div>
            ))}
            <div className="personal-message">
              « {victoryMessageFor(config)} »
              <div className="text-right text-base mt-3">— {config.h1.name}</div>
            </div>
            <div className="reward">
              <span className="overline">Votre récompense est révélée</span>
              <strong>{config.reward}</strong>
            </div>
            <button
              className="rpg-button w-full"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                setDownload("");
                try {
                  await downloadSouvenirCard(config, scores, life);
                  setDownload("Votre carte de victoire est prête.");
                } catch {
                  setDownload("La carte n'a pas pu être créée. Réessayez.");
                } finally {
                  setBusy(false);
                }
              }}
            >
              <Download size={14} />
              {busy ? "Scellement de la carte…" : "Télécharger notre carte de victoire"}
            </button>
            {download && (
              <p className="text-xs text-primary mt-3" role="status">
                {download}
              </p>
            )}
            <button
              className="text-button mx-auto flex items-center gap-2 mt-5"
              onClick={() => {
                try {
                  localStorage.removeItem(PROGRESS_KEY);
                } catch {
                  /* Optional storage. */
                }
                setLife(100);
                setPhase("prologue");
                setChapter(0);
                setScores([]);
              }}
            >
              <RotateCcw size={13} /> Rejouer la chronique
            </button>
            <Link to="/atelier" className="text-button block mt-3">
              Retourner à l'Atelier
            </Link>
          </section>
        )}
      </main>
    </div>
  );
}
