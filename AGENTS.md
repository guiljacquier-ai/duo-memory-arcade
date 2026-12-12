<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- JOUEUR 2 is a client-only app: game config lives in React state + localStorage (key in src/lib/joueur2.ts); shared creations use an autonomous URL hash plus a local fallback, with no backend.
- Sound effects are synthesized with Web Audio in src/lib/sfx.ts; no audio files.
- The souvenir card is drawn on a canvas in src/lib/souvenir-card.ts; no screenshot library.
- Les 3 niveaux sont choisis parmi 9 mini-jeux dans components/joueur2/MiniGames.tsx ; leurs scores déterminent l’ATK utilisée par les deux boss tactiles de components/joueur2/BossArena.tsx.
- Visual style is soft/warm (rounded cards, diffuse shadows, no thick black borders); keep illustrations as smooth SVG, not pixel art.
