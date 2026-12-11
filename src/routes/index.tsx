import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Game } from "@/components/joueur2/Game";
import { Studio } from "@/components/joueur2/Studio";
import { DEFAULT_CONFIG, normalizeConfig, STORAGE_KEY, type GameConfig } from "@/lib/joueur2";
import { setMuted, sfx } from "@/lib/sfx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JOUEUR 2 — Créez votre aventure cosy à deux" },
      { name: "description", content: "Transformez vos souvenirs en aventure bucolique : 9 mini-jeux, boss final et carte souvenir." },
      { property: "og:title", content: "JOUEUR 2 — Créez votre aventure cosy à deux" },
      { property: "og:description", content: "Créez une aventure personnalisée pour votre couple, vos amis ou votre famille." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [view, setView] = useState<"studio" | "game">("studio");
  const [config, setConfig] = useState<GameConfig>(DEFAULT_CONFIG);
  const [muted, setMute] = useState(false);
  const [gameKey, setGameKey] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setConfig(normalizeConfig(JSON.parse(raw)));
    } catch { /* ignore broken save */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); } catch { /* quota: photos too large */ }
  }, [config]);
  useEffect(() => setMuted(muted), [muted]);

  const play = () => { setGameKey((k) => k + 1); setView("game"); window.scrollTo({ top: 0 }); };

  return (
    <div className={`scene-${config.theme} scene-bg min-h-screen bg-background sm:py-8`}>
      <div className="mx-auto min-h-screen max-w-[480px] bg-background px-4 pb-12 pt-4 sm:min-h-0 sm:rounded-xl sm:border sm:border-border sm:rounded-[2rem] sm:shadow-[var(--shadow-soft)]">
        <header className="mb-4 flex items-center justify-between gap-2">
          <span className="font-pixel text-sm text-accent ">JOUEUR 2</span>
          <button onClick={() => { setMute((m) => !m); }} aria-label={muted ? "Activer le son" : "Couper le son"}
            className="grid size-9 place-items-center rounded-full border border-border bg-card text-base">{muted ? "🔇" : "🔊"}</button>
        </header>
        <nav className="mb-5 grid grid-cols-2 gap-2" aria-label="Vues">
          {(["studio", "game"] as const).map((v) => (
            <button key={v} onClick={() => { sfx.click(); if (v === "game") play(); else setView("studio"); }}
              className={`btn-retro py-3 text-sm ${view === v ? "bg-accent text-accent-foreground" : "bg-card text-card-foreground"}`}>
              {v === "studio" ? "🎨 Studio" : "🎮 Jouer"}
            </button>
          ))}
        </nav>
        {view === "studio" ? (
          <>
            <button onClick={() => { sfx.win(); play(); }} className="btn-retro mb-5 w-full bg-primary p-4 text-left text-primary-foreground">
              <span className="block text-xs">▶ Tester le jeu</span>
              <span className="mt-1 block font-sans text-sm font-semibold">Exemple prêt : {config.p2} & {config.p1}</span>
            </button>
            <Studio config={config} onChange={setConfig} onLaunch={play} onReset={() => setConfig(DEFAULT_CONFIG)} />
          </>
        ) : (
          <Game key={gameKey} config={config} onEdit={() => setView("studio")} />
        )}
      </div>
    </div>
  );
}
