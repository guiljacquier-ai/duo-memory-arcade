import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/chroniques/Home";
import { Shell } from "@/components/chroniques/Shell";
import { useChronicle } from "@/components/chroniques/useChronicle";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CHRONIQUES À DEUX — Les liens font les légendes" },
      {
        name: "description",
        content:
          "Offrez une aventure RPG personnalisée : deux héros, trois épreuves et vos plus beaux souvenirs.",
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
  const { config, ready } = useChronicle();
  return (
    <Shell>
      <div data-testid={ready ? "chronicle-ready" : "chronicle-loading"}>
        <Home config={config} />
      </div>
    </Shell>
  );
}
