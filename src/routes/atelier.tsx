import { createFileRoute } from "@tanstack/react-router";
import { Atelier } from "@/components/chroniques/Atelier";
import { Shell } from "@/components/chroniques/Shell";
import { useChronicle } from "@/components/chroniques/useChronicle";
export const Route = createFileRoute("/atelier")({
  head: () => ({
    meta: [
      { title: "L'Atelier — CHRONIQUES À DEUX" },
      {
        name: "description",
        content: "Créez vos héros, choisissez vos épreuves et scellez un récit unique à offrir.",
      },
      { property: "og:title", content: "L'Atelier — CHRONIQUES À DEUX" },
      { property: "og:description", content: "Quatre chapitres pour écrire votre légende." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  const { config, setConfig, ready, saveError } = useChronicle();
  return (
    <Shell>
      <div data-testid={ready ? "atelier-ready" : "atelier-loading"}>
        <Atelier config={config} onChange={setConfig} saveError={saveError} />
      </div>
    </Shell>
  );
}
