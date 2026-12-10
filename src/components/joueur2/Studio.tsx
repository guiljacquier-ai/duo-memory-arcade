import { useEffect, useState, type ReactNode } from "react";
import {
  ACCESSORIES, applyDuoMode, BOSSES, describeAvatar, embellish, EXPRESSIONS, HAIR_STYLES, HAIRS, MAX_TEXT,
  MINI_GAMES, MODES, OUTFITS, REWARDS, selectGameForSlot, SKINS, THEMES,
  type AvatarLook, type BossId, type GameConfig, type Memory, type MiniGameId,
} from "@/lib/joueur2";
import { copyText, createShareUrl } from "@/lib/share";
import { sfx } from "@/lib/sfx";
import { Avatar } from "./Pixel";

type Props = { config: GameConfig; onChange: (config: GameConfig) => void; onLaunch: () => void; onReset: () => void };
const STEP_TITLES = ["Le Duo & l’Ambiance", "Souvenir 1 · La rencontre", "Souvenir 2 · Le moment fou", "Souvenir 3 · Private joke", "Le Défi & le Boss", "Message & partage"];

export function Studio({ config, onChange, onLaunch, onReset }: Props) {
  const [step, setStep] = useState(0);
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const set = (patch: Partial<GameConfig>) => onChange({ ...config, ...patch });
  const setMemory = (index: number, patch: Partial<Memory>) => set({ memories: config.memories.map((memory, position) => position === index ? { ...memory, ...patch } : memory) });
  const go = (direction: number) => { sfx.click(); setStep((current) => Math.min(5, Math.max(0, current + direction))); window.scrollTo({ top: 0 }); };
  useEffect(() => { setShareUrl(""); setCopied(false); setCopyError(false); }, [config]);
  const copyLink = async () => {
    sfx.click();
    const url = shareUrl || createShareUrl(config);
    setShareUrl(url);
    const success = await copyText(url);
    setCopied(success);
    setCopyError(!success);
    if (success) setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="space-y-5">
      <div className="card-retro p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-pixel text-sm">Étape {step + 1} sur 6</span>
          <div className="flex gap-2">
            <button onClick={() => { void copyLink(); }} className={`btn-retro px-3 py-2 text-xs ${copied ? "bg-success text-primary-foreground" : "bg-accent text-accent-foreground"}`}>{copied ? "✓ Copié !" : "🔗 Copier le lien"}</button>
            <button onClick={() => { sfx.click(); onLaunch(); }} className="btn-retro bg-secondary px-3 py-2 text-xs text-secondary-foreground">👁 Jouer</button>
          </div>
        </div>
        <div className="flex gap-1">
          {STEP_TITLES.map((title, index) => <button key={title} aria-label={`Aller à l’étape ${index + 1}`} onClick={() => { sfx.click(); setStep(index); }} className={`h-2.5 flex-1 rounded-full border border-border ${index <= step ? "bg-primary" : "bg-muted"}`} />)}
        </div>
        <h2 className="mt-3 font-pixel text-sm leading-relaxed">{STEP_TITLES[step]}</h2>
        {copied && <p role="status" className="mt-2 text-xs font-bold text-success">Ton lien unique est prêt à être partagé.</p>}
        {copyError && <p role="alert" className="mt-2 text-xs text-destructive">La copie automatique est bloquée. Sélectionne le lien à l’étape 6.</p>}
      </div>

      {step === 0 && (
        <div className="space-y-4">
          <Card title="À qui destines-tu cette aventure ?">
            <div className="grid grid-cols-3 gap-2">
              {MODES.map((mode) => <button key={mode.id} onClick={() => { sfx.heart(); onChange(applyDuoMode(config, mode.id)); }} className={`btn-retro px-2 py-3 text-xs ${config.mode === mode.id ? "bg-accent text-accent-foreground outline-2 outline-primary" : "bg-card"}`}><span className="block text-2xl">{mode.emoji}</span>{mode.label}</button>)}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">{MODES.find((mode) => mode.id === config.mode)?.description}. Les exemples et le message final sont adaptés, puis restent modifiables.</p>
          </Card>
          <Card>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Prénom Joueur 1"><input className="field-retro" value={config.p1} maxLength={14} onChange={(event) => set({ p1: event.target.value })} /></Field>
              <Field label="Prénom Joueur 2"><input className="field-retro" value={config.p2} maxLength={14} onChange={(event) => set({ p2: event.target.value })} /></Field>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Le Joueur 2 est celui ou celle qui jouera au jeu.</p>
          </Card>
          <Card title="Ambiance de la vallée">
            <div className="grid gap-2">
              {THEMES.map((theme) => <button key={theme.id} onClick={() => { sfx.click(); set({ theme: theme.id }); }} className={`scene-${theme.id} scene-sky btn-retro flex items-center gap-3 px-4 py-3 text-left text-sm text-foreground ${config.theme === theme.id ? "outline-3 outline-primary" : ""}`}><span className="text-xl">{theme.emoji}</span>{theme.label}{config.theme === theme.id && <span className="ml-auto">✔</span>}</button>)}
            </div>
          </Card>
          <AvatarEditor name={config.p1 || "Joueur 1"} look={config.a1} onChange={(a1) => set({ a1 })} />
          <AvatarEditor name={config.p2 || "Joueur 2"} look={config.a2} onChange={(a2) => set({ a2 })} />
        </div>
      )}

      {step >= 1 && step <= 3 && <MemoryEditor key={step} index={step - 1} memory={config.memories[step - 1] ?? { title: "", text: "", photo: null }} selectedGame={config.selectedGames[step - 1] ?? "home"} required={step === 1} onChange={(patch) => setMemory(step - 1, patch)} onGameChange={(game) => set({ selectedGames: selectGameForSlot(config.selectedGames, step - 1, game) })} />}

      {step === 4 && (
        <div className="space-y-4">
          <Card title="Tes 3 mini-jeux">
            <p className="mb-3 text-xs text-muted-foreground">Change chaque jeu dans son souvenir (étapes 2 à 4). Le même jeu ne peut pas apparaître deux fois.</p>
            <div className="grid gap-2">
              {config.selectedGames.map((id, index) => { const game = MINI_GAMES.find((item) => item.id === id)!; return <div key={`${id}-${index}`} className="flex items-center gap-3 rounded-2xl bg-muted p-3 text-sm"><span className="text-2xl">{game.icon}</span><span><b>Niveau {index + 1}</b><br />{game.title}</span><span className="ml-auto text-lg">✓</span></div>; })}
            </div>
          </Card>
          <Card title="Choisis le boss final">
            <div className="grid gap-2">
              {BOSSES.map((boss) => <button key={boss.id} onClick={() => { sfx.click(); set({ boss: boss.id as BossId }); }} className={`btn-retro flex items-center gap-3 px-4 py-3 text-left ${config.boss === boss.id ? "bg-accent outline-2 outline-primary" : "bg-card"}`}><span className="text-3xl">{boss.icon}</span><span className="font-sans"><b className="block text-sm">{boss.title}</b><span className="text-xs text-muted-foreground">{boss.description}</span></span></button>)}
            </div>
          </Card>
          <Card title={`Question bonus posée à ${config.p2 || "Joueur 2"}`}>
            <div className="space-y-3">
              <Field label="La question"><input className="field-retro" value={config.quiz.question} maxLength={90} onChange={(event) => set({ quiz: { ...config.quiz, question: event.target.value } })} /></Field>
              <p className="text-xs font-semibold">Les 3 réponses (coche la bonne) :</p>
              {config.quiz.choices.map((choice, index) => <div key={index} className="flex items-center gap-2"><button aria-label={`Bonne réponse : choix ${index + 1}`} onClick={() => { sfx.click(); set({ quiz: { ...config.quiz, correct: index } }); }} className={`grid size-9 shrink-0 place-items-center rounded-full border border-border text-sm ${config.quiz.correct === index ? "bg-success" : "bg-card"}`}>{config.quiz.correct === index ? "✔" : ""}</button><input className="field-retro" value={choice} maxLength={40} onChange={(event) => set({ quiz: { ...config.quiz, choices: config.quiz.choices.map((value, position) => position === index ? event.target.value : value) } })} /></div>)}
              <Field label="Réaction si bonne réponse 🎉"><textarea className="field-retro" rows={2} maxLength={MAX_TEXT} value={config.quiz.good} onChange={(event) => set({ quiz: { ...config.quiz, good: event.target.value } })} /></Field>
              <Field label="Réaction si mauvaise réponse 😜"><textarea className="field-retro" rows={2} maxLength={MAX_TEXT} value={config.quiz.bad} onChange={(event) => set({ quiz: { ...config.quiz, bad: event.target.value } })} /></Field>
            </div>
          </Card>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-4">
          <Card title="Le mot doux final 💌"><textarea className="field-retro" rows={5} maxLength={400} value={config.finalMessage} onChange={(event) => set({ finalMessage: event.target.value })} /><p className="mt-1 text-right text-xs text-muted-foreground">{config.finalMessage.length}/400</p></Card>
          <Card title="La récompense à débloquer 🏆">
            <div className="grid gap-2">
              {REWARDS.map((reward) => <button key={reward} onClick={() => { sfx.click(); set({ reward }); }} className={`btn-retro px-4 py-2.5 text-left font-sans text-sm font-bold ${config.reward === reward ? "bg-accent" : "bg-card"}`}>{reward}</button>)}
              <input className="field-retro" placeholder="…ou écris ta propre récompense" maxLength={40} value={REWARDS.includes(config.reward) ? "" : config.reward} onChange={(event) => set({ reward: event.target.value || REWARDS[0]! })} />
            </div>
          </Card>
          <Card title="Partager cette création">
            <p className="text-xs leading-relaxed text-muted-foreground">Le lien autonome contient ta création et la recharge directement. Les photos peuvent rendre le lien assez long.</p>
            <button onClick={() => { void copyLink(); }} className={`btn-retro mt-3 w-full py-3 text-sm ${copied ? "bg-success text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{copied ? "✓ Lien copié !" : "🔗 Copier le lien unique"}</button>
            {shareUrl && <input aria-label="Lien unique de la création" readOnly onFocus={(event) => event.target.select()} className="field-retro mt-3 text-xs" value={shareUrl} />}
          </Card>
          <button onClick={() => { sfx.chest(); onLaunch(); }} className="btn-retro w-full bg-primary py-5 text-sm text-primary-foreground">▶ LANCER NOTRE JEU</button>
        </div>
      )}

      <div className="flex gap-3">
        <button disabled={step === 0} onClick={() => go(-1)} className="btn-retro flex-1 bg-card py-3 text-sm text-card-foreground">◀ Retour</button>
        {step < 5 && <button onClick={() => go(1)} className="btn-retro flex-1 bg-accent py-3 text-sm text-accent-foreground">Suivant ▶</button>}
      </div>
      <button onClick={() => { if (confirm("Recharger l’exemple Léa & Thomas ? Tes modifications seront perdues.")) { onReset(); setStep(0); } }} className="w-full text-center text-xs text-foreground/60 underline">Recharger l’exemple</button>
    </div>
  );
}

function Card({ title, children }: { title?: string; children: ReactNode }) {
  return <section className="card-retro p-4">{title && <h3 className="mb-3 font-pixel text-sm leading-relaxed">{title}</h3>}{children}</section>;
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block space-y-1"><span className="text-xs font-extrabold">{label}</span>{children}</label>;
}
function Swatches({ label, colors, value, onPick }: { label: string; colors: string[]; value: string; onPick: (color: string) => void }) {
  return <div><p className="mb-1 text-xs font-extrabold">{label}</p><div className="flex flex-wrap gap-1.5">{colors.map((color) => <button key={color} aria-label={`${label} ${color}`} onClick={() => { sfx.click(); onPick(color); }} style={{ backgroundColor: color }} className={`size-7 rounded-full border border-border ${value === color ? "ring-3 ring-primary" : ""}`} />)}</div></div>;
}

function AvatarEditor({ name, look, onChange }: { name: string; look: AvatarLook; onChange: (look: AvatarLook) => void }) {
  return (
    <Card title={`Avatar de ${name}`}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
        <div className="scene-sky grid size-24 place-items-center rounded-3xl border border-border"><Avatar look={look} size={82} className="animate-floaty" /></div>
        <div className="space-y-2"><Swatches label="Peau" colors={SKINS} value={look.skin} onPick={(skin) => onChange({ ...look, skin })} /><Swatches label="Cheveux" colors={HAIRS} value={look.hair} onPick={(hair) => onChange({ ...look, hair })} /></div>
      </div>
      <div className="mt-4 space-y-3">
        <div><p className="mb-1 text-xs font-extrabold">Coupe</p><div className="grid grid-cols-4 gap-1.5">{HAIR_STYLES.map((style) => <button key={style.id} onClick={() => { sfx.click(); onChange({ ...look, hairStyle: style.id }); }} className={`rounded-2xl border border-border py-1.5 text-xs font-bold ${look.hairStyle === style.id ? "bg-accent" : "bg-card"}`}>{style.label}</button>)}</div></div>
        <Swatches label="Tenue" colors={OUTFITS} value={look.outfit} onPick={(outfit) => onChange({ ...look, outfit })} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Accessoire"><select className="field-retro text-sm" value={look.accessory} onChange={(event) => onChange({ ...look, accessory: event.target.value as AvatarLook["accessory"] })}>{ACCESSORIES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></Field>
          <Field label="Expression"><select className="field-retro text-sm" value={look.expression} onChange={(event) => onChange({ ...look, expression: event.target.value as AvatarLook["expression"] })}>{EXPRESSIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></Field>
        </div>
        <Field label="Décris son apparence (facultatif)"><textarea className="field-retro text-sm" rows={2} maxLength={180} placeholder="Ex. cheveux roux longs, lunettes, souriante…" value={look.description} onChange={(event) => onChange({ ...look, description: event.target.value })} /></Field>
        <button disabled={!look.description.trim()} onClick={() => { sfx.heart(); onChange(describeAvatar(look)); }} className="btn-retro bg-secondary px-3 py-2 text-xs text-secondary-foreground">✨ Assembler depuis la description</button>
        <div>
          <p className="mb-1 text-xs font-extrabold">Photo pour le visage (facultative)</p>
          {look.photo ? <div className="flex items-center gap-3"><img src={look.photo} alt={`Référence de ${name}`} className="size-16 rounded-2xl border border-border object-cover" /><button onClick={() => onChange({ ...look, photo: null })} className="btn-retro bg-card px-3 py-2 text-xs">Retirer la photo</button></div> : <label className="btn-retro block cursor-pointer bg-muted py-3 text-center text-xs">📷 Importer une photo<input type="file" accept="image/*" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (file) onChange({ ...look, photo: await toDataUrl(file) }); }} /></label>}
        </div>
      </div>
    </Card>
  );
}

async function toDataUrl(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const max = 720;
    const ratio = Math.min(1, max / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * ratio);
    canvas.height = Math.round(image.height * ratio);
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally { URL.revokeObjectURL(url); }
}

function MemoryEditor({ index, memory, selectedGame, required, onChange, onGameChange }: { index: number; memory: Memory; selectedGame: MiniGameId; required: boolean; onChange: (patch: Partial<Memory>) => void; onGameChange: (game: MiniGameId) => void }) {
  const [variant, setVariant] = useState(index);
  const placeholders = ["Là où tout a commencé", "Notre road-trip de folie", "Le rituel du dimanche"];
  return (
    <Card title={`Niveau ${index + 1}`}>
      <div className="space-y-3">
        <Field label="Mini-jeu associé"><select className="field-retro font-sans text-sm" value={selectedGame} onChange={(event) => { sfx.click(); onGameChange(event.target.value as MiniGameId); }}>{MINI_GAMES.map((game) => <option key={game.id} value={game.id}>{game.icon} {game.title} — {game.short}</option>)}</select></Field>
        <Field label="Titre du souvenir"><input className="field-retro" value={memory.title} maxLength={40} placeholder={placeholders[index]} onChange={(event) => onChange({ title: event.target.value })} /></Field>
        <Field label="L’anecdote"><textarea className="field-retro" rows={3} maxLength={MAX_TEXT} value={memory.text} onChange={(event) => onChange({ text: event.target.value })} /></Field>
        <div className="flex items-center justify-between gap-2"><button disabled={!memory.text.trim()} onClick={() => { sfx.heart(); onChange({ text: embellish(memory.text, variant) }); setVariant((value) => value + 1); }} className="btn-retro bg-accent px-3 py-2 text-xs text-accent-foreground">✨ Embellir le texte</button><span className={`font-pixel text-xs ${memory.text.length >= MAX_TEXT ? "text-destructive" : "text-muted-foreground"}`}>{memory.text.length}/{MAX_TEXT}</span></div>
        <div>
          <p className="mb-1 text-xs font-extrabold">Photo {required ? "" : "(facultative)"}</p>
          {memory.photo ? <div className="flex items-end gap-3"><img src={memory.photo} alt="Aperçu du souvenir" className="size-28 rounded-2xl border border-border object-cover" /><button onClick={() => onChange({ photo: null })} className="btn-retro bg-card px-3 py-2 text-xs">Retirer</button></div> : <label className="btn-retro block cursor-pointer bg-muted py-4 text-center text-xs">📷 Ajouter une photo<input type="file" accept="image/*" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (file) onChange({ photo: await toDataUrl(file) }); }} /></label>}
        </div>
      </div>
    </Card>
  );
}
