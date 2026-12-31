import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Atelier } from "@/components/chroniques/Atelier";
import { Shell } from "@/components/chroniques/Shell";
import { useChronicle } from "@/components/chroniques/useChronicle";

const atelierSearchSchema = z.object({
  souvenir: z.number().int().default(0).catch(0),
});

export const Route = createFileRoute("/atelier")({
  validateSearch: atelierSearchSchema,
  head: () => ({
    meta: [
      { title: "L'Atelier — CHRONIQUES À DEUX" },
      {
        name: "description",
        content: "Créez vos héros pixel-art, choisissez vos épreuves et ajoutez vos souvenirs, avec des photos facultatives.",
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
