import { useEffect, useState } from "react";
import {
  PROGRESS_KEY,
  parseCheckpoint,
  type Checkpoint,
  chronicleSignature,
} from "@/lib/game-progress";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Clock3,
  Feather,
  Gift,
  Link2,
  Play,
  Sparkles,
  Swords,
} from "lucide-react";
import {
  BOSSES,
  BONDS,
  TRIALS,
  STORAGE_KEY,
  DEFAULT_CONFIG,
  normalizeConfig,
  type Chronicle,
} from "@/lib/chroniques";
import { HeroArt, TrialArt } from "./Art";
import { TrialInfo } from "./TrialInfo";

export function Home({ config }: { config: Chronicle }) {
  const [progress, setProgress] = useState<Checkpoint | null>(null);
  useEffect(() => {
    try {
      const saved = parseCheckpoint(localStorage.getItem(PROGRESS_KEY));
      const draft = normalizeConfig(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"));
      if (
        saved &&
        (saved.path !== "/aventure" || saved.signature === chronicleSignature(draft)) &&
        (saved.path !== "/play/demo" || saved.signature === chronicleSignature(DEFAULT_CONFIG))
      )
        setProgress(saved);
    } catch {
      /* No resume banner. */
    }
  }, []);
  const boss = BOSSES.find((b) => b.id === config.boss)!;
  return (
    <>
      {progress && (
        <aside className="resume-banner rpg-panel">
          <div>
            <strong>Reprendre l’aventure en cours</strong>
            <p>
              Votre dernier chapitre est préservé. Une épreuve interrompue reprend à sa
              présentation.
            </p>
          </div>
          {progress.path === "/aventure" ? (
            <Link to="/aventure" className="rpg-button">
              Reprendre l’aventure en cours <ArrowRight size={14} />
            </Link>
          ) : (
            <Link
              to="/play/$id"
              params={{ id: progress.path.split("/")[2]?.split("#")[0] ?? "demo" }}
              hash={progress.path.split("#")[1] ?? ""}
              className="rpg-button"
            >
              Reprendre l’aventure en cours <ArrowRight size={14} />
            </Link>
          )}
        </aside>
      )}
      <div className="breadcrumb">
        <span>VOTRE HISTOIRE MÉRITE UNE LÉGENDE</span>
        <span>ÉDITION PERSONNELLE · VOL. I</span>
      </div>
      <div className="home-heading">
        <div>
          <span className="overline">Un récit. Deux héros. Votre lien.</span>
          <h1>
            Les grandes aventures
            <br />
            <em>commencent à deux.</em>
          </h1>
          <p>
            Offrez bien plus qu'un message : transformez vos souvenirs et anecdotes en une quête
            dont votre proche est le héros. Vos héros sont illustrés en pixel-art ; les photos de
            vos chapitres sont facultatives.
          </p>
          <div className="home-cta">
            <Link to="/atelier" className="rpg-button rpg-cta">
              <Feather size={16} /> Créer votre chronique <ArrowRight size={15} />
            </Link>
            <Link to="/play/$id" params={{ id: "demo" }} className="rpg-button rpg-demo">
              <Play size={15} /> Tester une démo <ArrowRight size={14} />
            </Link>
          </div>
          <p className="home-demo-note">
            <Play size={13} aria-hidden="true" />
            <span>Envie de voir avant d’écrire ? La démo est jouable immédiatement, sans inscription.</span>
          </p>
          <ul className="home-badges">
            <li className="badge-gold">
              <Sparkles size={12} /> 100 % personnalisé
            </li>
            <li className="badge-emerald">
              <Clock3 size={12} /> Prêt en 5 minutes
            </li>
            <li className="badge-coral">
              <Gift size={12} /> Sans inscription
            </li>
          </ul>
        </div>
        <aside
          className="home-duo-preview coffret-frame"
          aria-label="Aperçu du duo"
          data-testid="home-duo-preview"
        >
          <div className="home-duo-meta">
            <span className="overline">Aperçu du duo</span>
            <span className="duo-preview-badge">
              <Sparkles size={10} aria-hidden="true" /> 100 % personnalisés
            </span>
          </div>
          <div className="home-duo-stage">
            <span className="duo-ground" aria-hidden="true" />
            <div className="home-duo" aria-hidden="true">
              <HeroArt hero={config.h1} size={120} />
              <HeroArt hero={config.h2} size={120} />
            </div>
          </div>
        </aside>
      </div>
      <div className="home-grid">
    <section
          className="adventure-cover cover--top-dock"
          data-testid="adventure-cover"
        >
          <img
            className="cover-forest"
            src="/nuit-bg.jpg"
            alt=""
            width={832}
            height={1248}
            fetchPriority="high"
            data-testid="adventure-cover-forest"
          />
          <div className="cover-landscape" />
          <div
            className="hero-duo-cover cover-duo--grounded"
            aria-hidden="true"
            data-testid="cover-heroes"
          >
            <HeroArt hero={config.h1} className="cover-hero" />
            <HeroArt hero={config.h2} className="cover-hero" />
          </div>
          <div className="cover-shade" />
          <div className="cover-bottom cover-bottom--dock cover-bottom--top">
            <div className="cover-copy">
              <span className="overline">La légende de</span>
              <h2>
                {config.h1.name} & {config.h2.name}
              </h2>
              <p>
                Au-delà des arbres, un ancien gardien veille sur vos souvenirs. Trois épreuves vous
                séparent du dernier chapitre.
              </p>
            </div>
            <div className="cover-cta-row">
              <div className="cover-actions">
                <Link to="/play/$id" params={{ id: "demo" }} className="rpg-button">
                  <Play size={14} /> Entrer dans l'aventure <ArrowRight size={14} />
                </Link>
                <Link to="/atelier" className="text-button">
                  Écrire ma chronique
                </Link>
              </div>
              <div className="cover-meta">
                <span className="flex items-center gap-1.5">
                  <Clock3 size={11} /> 3–5 minutes
                </span>
                <span className="flex items-center gap-1.5">
                  <Swords size={11} /> 3 épreuves · 1 gardien
                </span>
              </div>
            </div>
          </div>
          <div className="cover-top">
            <span className="cover-tag">Une chronique vous attend</span>
            <span className="cover-tag">
              {BONDS.find((b) => b.id === config.bond)?.label} · I
            </span>
          </div>
        </section>
        <aside className="chapter-summary rpg-panel">
          <div className="summary-heading">
            <span className="overline">Le fil de votre quête</span>
            <span className="text-primary text-xs">◇</span>
          </div>
          <h2>
            Chaque souvenir,
            <br />
            un nouveau chapitre.
          </h2>
          <div className="chapter-route">
            {config.trials.map((id, i) => (
              <div className={`chapter-stop stop-${i}`} key={id}>
                <small>Épreuve 0{i + 1}</small>
                <h3>{TRIALS.find((t) => t.id === id)?.title}</h3>
                <p>{config.memories[i]?.title}</p>
              </div>
            ))}
            <div className="chapter-stop stop-boss">
              <small>Le gardien final</small>
              <h3>{boss.title}</h3>
              <p>{boss.subtitle}</p>
            </div>
          </div>
          <div className="gift-note">
            <Gift className="inline mr-2 text-primary" size={14} />
            Au bout de la quête : vos mots, une récompense et une carte de victoire à conserver.
          </div>
        </aside>
      </div>
      <div className="section-head">
        <div>
          <span className="overline">Choisissez votre chemin</span>
          <h2>Six épreuves, une seule légende.</h2>
        </div>
        <Link to="/atelier">
          Découvrir l'Atelier <ArrowRight className="inline ml-1" size={12} />
        </Link>
      </div>
      <div className="trial-gallery">
        {TRIALS.map((t) => (
          <article key={t.id} className="trial-small rpg-panel">
            <div className="trial-art-frame">
              <TrialArt id={t.id} />
              <TrialInfo trial={t} bond={config.bond} />
            </div>
            <div className="trial-small-body">
              <h3>{t.title}</h3>
              <p>
                {t.tagline} · {t.seconds} s
              </p>
            </div>
          </article>
        ))}
      </div>
      <section className="home-how rpg-panel" aria-labelledby="home-how-title">
        <span className="overline">Un cadeau qui ne ressemble qu'à vous</span>
        <h2 id="home-how-title">Trois petits pas. Une grande aventure.</h2>
        <ol className="home-steps">
          <li>
            <span className="step-icon" aria-hidden="true">
              <Feather size={20} />
            </span>
            <h3>1. Personnalisez en quelques minutes</h3>
            <p>
              Deux héros illustrés en pixel-art, vos souvenirs et anecdotes : donnez vie à votre
              histoire dans l'Atelier. Les photos sont facultatives.
            </p>
          </li>
          <li>
            <span className="step-icon" aria-hidden="true">
              <Link2 size={20} />
            </span>
            <h3>2. Partagez le lien unique</h3>
            <p>Scellez votre chronique, copiez son lien court et offrez-le à votre proche.</p>
          </li>
          <li>
            <span className="step-icon" aria-hidden="true">
              <Gift size={20} />
            </span>
            <h3>3. Vivez l'aventure et gardez votre carte souvenir</h3>
            <p>
              Traversez les épreuves, retrouvez vos souvenirs et téléchargez votre carte de
              victoire.
            </p>
          </li>
        </ol>
        <div className="home-reassurance">
          <p>
            <Check size={17} aria-hidden="true" />
            <span>
              Aperçu immédiat dans l'Atelier · Modifiable avant scellement · Sans inscription
            </span>
          </p>
          <Link to="/atelier" className="rpg-button">
            Créer notre chronique <ArrowRight size={14} />
          </Link>
        </div>
        <p className="home-seal-note">
          Après scellement, votre cadeau reste intact. Une modification ? Scellez une nouvelle
          version pour obtenir un nouveau lien.
        </p>
      </section>
      <aside className="home-reviews" aria-labelledby="home-reviews-title">
        <div className="reviews-heading">
          <h2 id="home-reviews-title">Un cadeau à jouer, une histoire à garder.</h2>
          <span>Exemples d'avis fictifs — pas de témoignages clients vérifiés</span>
        </div>
        <div className="reviews-grid">
          <figure className="rpg-panel">
            <blockquote>
              « J'aurais choisi nos petits fous rires plutôt qu'un long discours. Les retrouver au
              fil d'une quête, c'est une jolie idée de cadeau. »
            </blockquote>
            <figcaption>
              Camille · Pour un anniversaire <span>Personnage fictif</span>
            </figcaption>
          </figure>
          <figure className="rpg-panel">
            <blockquote>
              « Personnaliser les deux héros, glisser nos souvenirs et garder une carte à la fin :
              c'est le genre d'attention que j'aimerais offrir à mon meilleur ami. »
            </blockquote>
            <figcaption>
              Alex · Pour une amitié <span>Personnage fictif</span>
            </figcaption>
          </figure>
        </div>
      </aside>
      <footer className="site-footer">
        <span>CHRONIQUES À DEUX · Les liens font les légendes.</span>
        <span>Créé pour être offert. Joué pour se souvenir.</span>
      </footer>
    </>
  );
}
