import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/components/chroniques/Game";
import { useChronicle } from "@/components/chroniques/useChronicle";
export const Route = createFileRoute("/aventure")({
  head: () => ({
    meta: [
      { title: "L'Aventure — CHRONIQUES À DEUX" },
      {
        name: "description",
        content: "Entrez dans votre aventure : épreuves, souvenirs et combat épique.",
      },
      { property: "og:title", content: "L'Aventure — CHRONIQUES À DEUX" },
      { property: "og:description", content: "Le portail des échos vous attend." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  const { config, ready } = useChronicle();
  return (
    <div data-testid={ready ? "game-ready" : "game-loading"}>
      {ready ? (
        <Game config={config} />
      ) : (
        <div className="game-screen text-center">Le récit s'ouvre…</div>
      )}
    </div>
  );
}
