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

- The Chronicle model lives in src/lib/chroniques.ts; localStorage holds editing drafts. Sealed creations are immutable rows read/written only through the save_chronicle/get_chronicle database functions (no direct table access), so a link id is the only key; /play/demo and legacy hash links load without network.
- Memory photos are compressed in the browser (lib/photo.ts) and stored as data URLs inside the Chronicle, validated by normalizeConfig, so drafts and sealed rows stay self-contained.
- The three spaces are file routes /, /atelier and /aventure; /play/$id preserves gift links and uses the same Game orchestrator.
- Original RPG illustrations (world, bosses) are SVG in components/chroniques/Art.tsx; their shared semantic palette lives in styles.css. Trial vignettes are low-resolution pixel scenes mapped in components/chroniques/trial-scenes.ts (shown pixelated by TrialArt and behind each TrialFrame header) and depict each mechanic without a repeated duo; each trial's bond-specific symbolism lives in TRIAL_MEANINGS (lib/chroniques.ts), shared by TrialInfo and the briefing, so the texts never diverge; TrialInfo stays outside the Atelier selection button so help never toggles a trial. BossInfo likewise stays outside the boss selection button, and its real-life symbolism follows the chosen bond.
- Display typography uses the shared Fraunces token; homepage cover avatars stay in normal flow before its text so longer names cannot cause overlap.
- WorldArt's opt-in `cozy` scene uses the low-resolution pixel forest pointer shown with pixelated scaling. Heroes are stacked transparent PNG layers from src/assets/characters (kept in the repo at the user's request): lib/hero-layers.ts globs the files that really exist and resolves options to layers (order shadow, skin, eyes, eyebrow, clothes, beard, hair; hairColor drives hair, beard and eyebrows; hair uses the exact manifest file recoloured per pixel; beard and eyebrows use a dedicated colour PNG first, otherwise are repainted per pixel by the luminance ramp in lib/hair-recolor.ts, alpha untouched, because CSS blend tints left halos; skin uses its exact manifest PNG without tint; clothes use the exact manifest file and keep that tint only when their entry is tintable; a missing PNG is skipped), and HeroArt/LayeredHero (screen) and lib/hero-canvas.ts (victory card) are its only renderers, so every screen shows the same hero. Glasses and accessories stay in the Hero data but are not rendered or editable for now.
- Homepage review examples must be visibly labelled fictitious until replaced with verified customer testimonials, to avoid misleading visitors.
- Each of the six trials has a separate module under components/chroniques/trials and a paused, visibility-aware clock; scoring, generated maps and the Veille layout/sentinels live in lib/trial-rules.ts to permit unit tests.
- Atelier memory tabs use the clamped `souvenir` search index; moving a trial also moves its memory and keeps its tab active, so edits survive without scroll jumps.
- The Game orchestrator always briefs before each trial, then unlocks its memory; weighted power is computed once from the three scores for both two-phase bosses.
- Boss timing/defense rules live in lib/combat-rules.ts; both bosses share BossBattle with distinct telegraphs and mechanics.
- Sound and optional ambient music are synthesized with Web Audio in lib/sfx.ts after the user enables sound; no audio assets.
- The downloadable victory card is drawn on canvas in lib/souvenir-card.ts, using PNG blobs and mobile share with a download fallback.
- Local adventure checkpoints are validated in lib/game-progress.ts and bound to the chronicle and gift path; interrupted trials resume at briefing and combat at power, so timers and in-flight battles are never restored inconsistently. computeSummary in lib/chroniques.ts supplies the same weighted power and life-based final rank to screen and card.

- Hairstyle ids and files come directly from characters/manifest.json; hair-options.ts keeps only legacy aliases, and HAIR_STYLES is a historical compatibility list, never the active selector, so adding a ready manifest entry needs no code change.
- Outfit ids, files and tintability come directly from characters/manifest.json through lib/outfit-options.ts; OUTFITS is a historical compatibility list, never the active selector, so adding a ready manifest entry needs no code change.
- Eyebrow ids and files come directly from characters/manifest.json through lib/eyebrow-options.ts; BROWS is the historical fallback only when no manifest entry is ready.
- Beard ids and files come directly from characters/manifest.json through lib/beard-options.ts; unknown or inactive values fall back to none, a null file adds no layer, and FACIAL remains the historical compatibility list.
- Eye ids and files come from the flat eyes manifest array through lib/eyes-options.ts; select ready entries with a first-available fallback, and apply only eyeColor when tintable is true, so eyes never inherit the hair palette.
- Skin ids, labels, previews and files come from the flat skin manifest array through lib/skin-options.ts; invalid ids fall back to originale or the first available entry, and its exact PNG is never tinted or recoloured.
