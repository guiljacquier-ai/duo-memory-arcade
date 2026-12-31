import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/chroniques/Home";
import { Shell } from "@/components/chroniques/Shell";
import { DEFAULT_CONFIG } from "@/lib/chroniques";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CHRONIQUES À DEUX — Les liens font les légendes" },
      {
        name: "description",
        content:
          "Offrez une aventure RPG personnalisée : héros pixel-art, souvenirs, anecdotes et photos facultatives.",
      },
      { property: "og:title", content: "CHRONIQUES À DEUX" },
      { property: "og:description", content: "Transformez vos souvenirs en une légende à offrir." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <Shell>
      <div data-testid="chronicle-ready">
        <Home config={DEFAULT_CONFIG} />
      </div>
    </Shell>
  );
}
