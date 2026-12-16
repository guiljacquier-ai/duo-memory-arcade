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
    config: Chronicle | null;
    version: string;
  }>({
    loading: true,
    config: null,
    version: "",
  });
  useEffect(() => {
    const load = () => {
      const payload = window.location.hash.slice(1);
      setState({ loading: false, config: loadSharedGame(id, payload), version: id + payload });
    };
    load();
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, [id]);
  return state.loading ? (
    <div className="game-screen text-center">La chronique s'ouvre…</div>
  ) : state.config ? (
    <Game key={state.version} config={state.config} />
  ) : (
    <div className="game-screen">
      <div className="game-shell rpg-panel dialogue text-center">
        <h1 className="text-4xl">Le sceau est incomplet.</h1>
        <p className="mt-4">
          Demandez au créateur de recopier le lien entier, y compris ce qui suit #. Sans cette
          partie, le récit ne peut pas être retrouvé sur un autre appareil.
        </p>
        <Link to="/" className="rpg-button mt-5">
          Découvrir Chroniques à Deux
        </Link>
      </div>
    </div>
  );
}
