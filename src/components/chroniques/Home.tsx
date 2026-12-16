import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Feather, Gift, Play, Sparkles, Swords } from "lucide-react";
import { BOSSES, BONDS, TRIALS, type Chronicle } from "@/lib/chroniques";
import { HeroArt, TrialArt, WorldArt } from "./Art";

export function Home({ config }: { config: Chronicle }) {
  const boss = BOSSES.find((b) => b.id === config.boss)!;
  return (
    <>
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
            Offrez bien plus qu'un message : transformez vos souvenirs et vos photos en une quête
            dont votre proche est le héros.
          </p>
          <div className="home-cta">
            <Link to="/atelier" className="rpg-button rpg-cta">
              <Feather size={16} /> Créer notre chronique <ArrowRight size={15} />
            </Link>
            <Link to="/play/$id" params={{ id: "demo" }} className="rpg-button rpg-demo">
              <Play size={15} /> Tester une démo
            </Link>
          </div>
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
        <div className="home-duo" aria-hidden>
          <HeroArt hero={config.h1} size={120} />
          <HeroArt hero={config.h2} size={120} />
        </div>
      </div>
      <div className="home-grid">
        <section className="adventure-cover">
          <WorldArt />
          <div className="cover-shade" />
          <div className="cover-top">
            <span className="cover-tag">Une chronique vous attend</span>
            <span className="cover-tag">{BONDS.find((b) => b.id === config.bond)?.label} · I</span>
          </div>
          <div className="hero-duo-cover">
            <HeroArt hero={config.h1} size={70} />
            <HeroArt hero={config.h2} size={70} />
          </div>
          <div className="cover-bottom">
            <span className="overline">La légende de</span>
            <h2>
              {config.h1.name} & {config.h2.name}
            </h2>
            <p>
              Au-delà des arbres, un ancien gardien veille sur vos souvenirs. Trois épreuves vous
              séparent du dernier chapitre.
            </p>
            <div className="cover-actions">
              <Link to="/aventure" className="rpg-button">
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
            <TrialArt id={t.id} duo={[config.h1, config.h2]} />
            <div className="trial-small-body">
              <h3>{t.title}</h3>
              <p>
                {t.tagline} · {t.seconds} s
              </p>
            </div>
          </article>
        ))}
      </div>
      <footer className="site-footer">
        <span>CHRONIQUES À DEUX · Les liens font les légendes.</span>
        <span>Créé pour être offert. Joué pour se souvenir.</span>
      </footer>
    </>
  );
}
