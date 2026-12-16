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
- The client-only Chronicle model lives in src/lib/chroniques.ts; browser state/localStorage holds editing drafts and autonomous /play/$id hash links carry shared creations without a backend.
- The three spaces are file routes /, /atelier and /aventure; /play/$id preserves gift links and uses the same Game orchestrator.
- Original RPG illustrations and detailed no-photo heroes are SVG in components/chroniques/Art.tsx; their shared semantic palette lives in styles.css.
- Each of the six trials has a separate module under components/chroniques/trials and a paused, visibility-aware clock; scoring and generated maps live in lib/trial-rules.ts to permit unit tests.
- The Game orchestrator always briefs before each trial, then unlocks its memory; weighted power is computed once from the three scores for both two-phase bosses.
- Boss timing/defense rules live in lib/combat-rules.ts; both bosses share BossBattle with distinct telegraphs and mechanics.
- Sound and optional ambient music are synthesized with Web Audio in lib/sfx.ts after the user enables sound; no audio assets.
- The downloadable victory card is drawn on canvas in lib/souvenir-card.ts, using PNG blobs and mobile share with a download fallback.
