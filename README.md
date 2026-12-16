# CHRONIQUES À DEUX

A French, mobile-first narrative RPG gift: two illustrated heroes, three selected trials, personal memories and a two-phase final guardian.

## Development

```sh
bun install
bun run dev
bun run test --maxWorkers=2
```

## Structure

- `/`: narrative overview and quick launch.
- `/atelier`: four creation chapters, live hero editor and sharing.
- `/aventure`: immersive play using the local creation.
- `/play/$id`: short gift link; the sealed chronicle (with its optional memory photos) is stored in Lovable Cloud. `/play/demo` plays the built-in example and older `#payload` links still open.
- `src/lib/chroniques.ts`: configuration, examples, normalization, power and rank.
- `src/lib/trial-rules.ts`: scores and seeded maze generation.
- `src/lib/combat-rules.ts`: boss phases, timing and defense outcomes.
- `src/components/chroniques/trials`: six separate gameplay modules.
- `src/components/chroniques/Art.tsx`: original SVG landscapes, pixel heroes and bosses.

Editing drafts live in localStorage. Shared links contain the story itself; recipients may forward them. There is no backend or remote AI. Text embellishment and audio synthesis work locally. Victory cards use HTML canvas and PNG downloads, with the mobile share sheet when supported.
