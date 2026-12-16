import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Game } from "@/components/chroniques/Game";
import type { Chronicle } from "@/lib/chroniques";
import { loadSharedGame } from "@/lib/share";
export const Route = createFileRoute("/play/$id")({
  head: () => ({
    meta: [
      { title: "Votre chronique offerte — CHRONIQUES À DEUX" },
      {
        name: "description",
        content:
          "Une aventure RPG a été écrite spécialement pour vous. Découvrez vos héros et vos souvenirs.",
      },
      { property: "og:title", content: "Une chronique vous attend — CHRONIQUES À DEUX" },
      { property: "og:description", content: "Votre lien a fait naître une légende." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shared,
});
function Shared() {
  const { id } = Route.useParams();
  const [state, setState] = useState<{
    loading: boolean;
    failed: boolean;
    config: Chronicle | null;
    version: string;
  }>({ loading: true, failed: false, config: null, version: "" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let current = true;
    const load = () => {
      const payload = window.location.hash.slice(1);
      setState((s) => ({ ...s, loading: true, failed: false }));
      loadSharedGame(id, payload)
        .then((config) => {
          if (current) setState({ loading: false, failed: false, config, version: id + payload });
        })
        .catch(() => {
          if (current) setState({ loading: false, failed: true, config: null, version: "" });
        });
    };
    load();
    window.addEventListener("hashchange", load);
    return () => {
      current = false;
      window.removeEventListener("hashchange", load);
    };
  }, [id, attempt]);
  return state.loading ? (
    <div className="game-screen text-center">La chronique s'ouvre…</div>
  ) : state.config ? (
    <Game key={state.version} config={state.config} />
  ) : state.failed ? (
    <div className="game-screen">
      <div className="game-shell rpg-panel dialogue text-center">
        <h1 className="text-4xl">Le portail ne répond pas.</h1>
        <p className="mt-4">
          La chronique n'a pas pu être chargée. Vérifiez votre connexion, puis réessayez.
        </p>
        <button className="rpg-button mt-5" onClick={() => setAttempt((a) => a + 1)}>
          Réessayer
        </button>
      </div>
    </div>
  ) : (
    <div className="game-screen">
      <div className="game-shell rpg-panel dialogue text-center">
        <h1 className="text-4xl">Le sceau est incomplet.</h1>
        <p className="mt-4">
          Cette chronique est introuvable. Demandez au créateur de vous renvoyer le lien complet de
          son cadeau.
        </p>
        <Link to="/" className="rpg-button mt-5">
          Découvrir Chroniques à Deux
        </Link>
      </div>
    </div>
  );
}
