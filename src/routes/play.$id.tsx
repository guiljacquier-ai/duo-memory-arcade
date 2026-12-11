import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Game } from "@/components/joueur2/Game";
import { STORAGE_KEY, type GameConfig } from "@/lib/joueur2";
import { loadSharedGame } from "@/lib/share";
import { setMuted } from "@/lib/sfx";

export const Route = createFileRoute("/play/$id")({
  head: () => ({
    meta: [
      { title: "JOUEUR 2 — Votre aventure personnalisée" },
      { name: "description", content: "Jouez à une aventure bucolique personnalisée, créée spécialement pour votre duo." },
      { property: "og:title", content: "JOUEUR 2 — Votre aventure personnalisée" },
      { property: "og:description", content: "Une aventure à deux vous attend : souvenirs, mini-jeux et boss final." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SharedGame,
});

function SharedGame() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [state, setState] = useState<{ loading: boolean; config: GameConfig | null }>({ loading: true, config: null });
  const [muted, setMute] = useState(false);
  useEffect(() => {
    const config = loadSharedGame(id, window.location.hash.slice(1));
    setState({ loading: false, config });
  }, [id]);
  useEffect(() => setMuted(muted), [muted]);
  const edit = () => {
    if (state.config) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.config)); } catch { /* The editor still receives the shared state on its next save. */ }
    }
    void navigate({ to: "/" });
  };
  return (
    <div className={`min-h-screen bg-background sm:py-8 ${state.config ? `scene-${state.config.theme} scene-bg` : ""}`}>
      <div className="mx-auto min-h-screen max-w-[480px] px-4 pb-12 pt-4 sm:min-h-0 sm:rounded-[2rem] sm:border sm:border-border sm:shadow-[var(--shadow-soft)]">
        <header className="mb-5 flex items-center justify-between gap-2">
          <Link to="/" className="font-pixel text-sm text-primary">🌻 JOUEUR 2</Link>
          <button onClick={() => setMute((value) => !value)} aria-label={muted ? "Activer le son" : "Couper le son"} className="grid size-10 place-items-center rounded-full border border-border bg-card text-base">{muted ? "🔇" : "🔊"}</button>
        </header>
        {state.loading ? <div className="card-retro p-8 text-center"><p className="animate-floaty text-4xl">🌱</p><p className="mt-3 text-sm">Votre aventure pousse doucement…</p></div>
          : state.config ? <Game config={state.config} onEdit={edit} />
            : <div className="card-retro p-6 text-center"><p className="text-4xl">🧺</p><h1 className="mt-3 font-pixel text-lg text-primary">Ce lien est incomplet</h1><p className="mt-2 text-sm leading-relaxed">Demande au créateur de copier de nouveau le lien entier, ou commence ta propre aventure.</p><Link to="/" className="btn-retro mt-5 inline-block bg-primary px-5 py-3 text-sm text-primary-foreground">Créer notre jeu</Link></div>}
      </div>
    </div>
  );
}
