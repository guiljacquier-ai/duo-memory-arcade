import { useState, type ReactNode } from "react";
import {
  embellish, HAIR_STYLES, HAIRS, MAX_TEXT, OUTFITS, REWARDS, SKINS, THEMES,
  type AvatarLook, type GameConfig, type Memory,
} from "@/lib/joueur2";
import { sfx } from "@/lib/sfx";
import { Avatar } from "./Pixel";

type Props = { config: GameConfig; onChange: (c: GameConfig) => void; onLaunch: () => void; onReset: () => void };

const STEP_TITLES = ["Le Duo & l'Ambiance", "Souvenir 1 · La rencontre", "Souvenir 2 · Le moment fou", "Souvenir 3 · Private joke", "Le Mini-Défi", "Message final"];

export function Studio({ config, onChange, onLaunch, onReset }: Props) {
  const [step, setStep] = useState(0);
  const set = (patch: Partial<GameConfig>) => onChange({ ...config, ...patch });
  const setMemory = (i: number, patch: Partial<Memory>) =>
    set({ memories: config.memories.map((m, j) => (j === i ? { ...m, ...patch } : m)) });
  const go = (d: number) => {
    sfx.click();
    setStep((s) => Math.min(5, Math.max(0, s + d)));
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="space-y-5">
      <div className="card-retro p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-pixel text-sm">Étape {step + 1} sur 6</span>
          <button onClick={() => { sfx.click(); onLaunch(); }} className="btn-retro bg-secondary px-2 py-1.5 text-xs text-secondary-foreground">
            👁 Aperçu en direct
          </button>
        </div>
        <div className="flex gap-1">
          {STEP_TITLES.map((t, i) => (
            <button key={t} aria-label={`Aller à l'étape ${i + 1}`} onClick={() => { sfx.click(); setStep(i); }}
              className={`h-3 flex-1 rounded-full border border-border ${i <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>
        <h2 className="mt-3 font-pixel text-xs leading-relaxed">{STEP_TITLES[step]}</h2>
      </div>

      {step === 0 && (
        <div className="space-y-4">
          <Card>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Prénom Joueur 1"><input className="field-retro" value={config.p1} maxLength={14} onChange={(e) => set({ p1: e.target.value })} /></Field>
              <Field label="Prénom Joueur 2"><input className="field-retro" value={config.p2} maxLength={14} onChange={(e) => set({ p2: e.target.value })} /></Field>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Le Joueur 2 est celui ou celle qui jouera au jeu.</p>
          </Card>
          <Card title="Ambiance du jeu">
            <div className="grid gap-2">
              {THEMES.map((t) => (
                <button key={t.id} onClick={() => { sfx.click(); set({ theme: t.id }); }}
                  className={`scene-${t.id} scene-sky btn-retro flex items-center gap-3 px-3 py-3 text-left text-sm text-primary-foreground ${config.theme === t.id ? "outline-3 outline-accent" : ""}`}>
                  <span className="text-xl">{t.emoji}</span>{t.label}{config.theme === t.id && <span className="ml-auto">✔</span>}
                </button>
              ))}
            </div>
          </Card>
          <AvatarEditor name={config.p1 || "Joueur 1"} look={config.a1} onChange={(a1) => set({ a1 })} />
          <AvatarEditor name={config.p2 || "Joueur 2"} look={config.a2} onChange={(a2) => set({ a2 })} />
        </div>
      )}

      {step >= 1 && step <= 3 && (
        <MemoryEditor key={step} index={step - 1} memory={config.memories[step - 1] ?? { title: "", text: "", photo: null }}
          required={step === 1} onChange={(p) => setMemory(step - 1, p)} />
      )}

      {step === 4 && (
        <Card title={`Question posée à ${config.p2 || "Joueur 2"}`}>
          <div className="space-y-3">
            <Field label="La question">
              <input className="field-retro" value={config.quiz.question} maxLength={90} onChange={(e) => set({ quiz: { ...config.quiz, question: e.target.value } })} />
            </Field>
            <p className="text-xs font-semibold">Les 3 réponses (coche la bonne) :</p>
            {config.quiz.choices.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <button aria-label={`Bonne réponse : choix ${i + 1}`} onClick={() => { sfx.click(); set({ quiz: { ...config.quiz, correct: i } }); }}
                  className={`grid size-9 shrink-0 place-items-center rounded-2xl border border-border text-sm ${config.quiz.correct === i ? "bg-success" : "bg-card"}`}>
                  {config.quiz.correct === i ? "✔" : ""}
                </button>
                <input className="field-retro" value={c} maxLength={40}
                  onChange={(e) => set({ quiz: { ...config.quiz, choices: config.quiz.choices.map((x, j) => (j === i ? e.target.value : x)) } })} />
              </div>
            ))}
            <Field label="Réaction si bonne réponse 🎉">
              <textarea className="field-retro" rows={2} maxLength={MAX_TEXT} value={config.quiz.good} onChange={(e) => set({ quiz: { ...config.quiz, good: e.target.value } })} />
            </Field>
            <Field label="Réaction si mauvaise réponse 😜">
              <textarea className="field-retro" rows={2} maxLength={MAX_TEXT} value={config.quiz.bad} onChange={(e) => set({ quiz: { ...config.quiz, bad: e.target.value } })} />
            </Field>
          </div>
        </Card>
      )}

      {step === 5 && (
        <div className="space-y-4">
          <Card title="Le mot doux final 💌">
            <textarea className="field-retro" rows={5} maxLength={400} value={config.finalMessage} onChange={(e) => set({ finalMessage: e.target.value })} />
            <p className="mt-1 text-right text-xs text-muted-foreground">{config.finalMessage.length}/400</p>
          </Card>
          <Card title="La récompense à débloquer 🏆">
            <div className="grid gap-2">
              {REWARDS.map((r) => (
                <button key={r} onClick={() => { sfx.click(); set({ reward: r }); }}
                  className={`btn-retro px-3 py-2.5 text-left font-sans text-sm font-bold ${config.reward === r ? "bg-accent" : "bg-card"}`}>{r}</button>
              ))}
              <input className="field-retro" placeholder="…ou écris ta propre récompense" maxLength={40}
                value={REWARDS.includes(config.reward) ? "" : config.reward} onChange={(e) => set({ reward: e.target.value || REWARDS[0]! })} />
            </div>
          </Card>
          <button onClick={() => { sfx.chest(); onLaunch(); }} className="btn-retro w-full bg-primary py-5 text-sm text-primary-foreground">
            ▶ LANCER NOTRE JEU
          </button>
        </div>
      )}

      <div className="flex gap-3">
        <button disabled={step === 0} onClick={() => go(-1)} className="btn-retro flex-1 bg-card py-3 text-sm text-card-foreground">◀ Retour</button>
        {step < 5 && <button onClick={() => go(1)} className="btn-retro flex-1 bg-accent py-3 text-sm text-accent-foreground">Suivant ▶</button>}
      </div>
      <button onClick={() => { if (confirm("Recharger l'exemple Léa & Thomas ? Tes modifications seront perdues.")) { onReset(); setStep(0); } }}
        className="w-full text-center text-xs text-foreground/60 underline">Recharger l'exemple</button>
    </div>
  );
}

function Card({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="card-retro p-4">
      {title && <h3 className="mb-3 font-pixel text-sm leading-relaxed">{title}</h3>}
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-extrabold">{label}</span>
      {children}
    </label>
  );
}

function Swatches({ label, colors, value, onPick }: { label: string; colors: string[]; value: string; onPick: (c: string) => void }) {
  return (
    <div>
      <p className="mb-1 text-xs font-extrabold">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {colors.map((c) => (
          <button key={c} aria-label={`${label} ${c}`} onClick={() => { sfx.click(); onPick(c); }} style={{ backgroundColor: c }}
            className={`size-7 rounded-2xl border border-border ${value === c ? "ring-3 ring-primary" : ""}`} />
        ))}
      </div>
    </div>
  );
}

function AvatarEditor({ name, look, onChange }: { name: string; look: AvatarLook; onChange: (l: AvatarLook) => void }) {
  return (
    <Card title={`Avatar de ${name}`}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
        <div className="grid size-24 place-items-center rounded-2xl border border-border bg-muted">
          <Avatar look={look} size={80} className="animate-floaty" />
        </div>
        <div className="space-y-2">
          <Swatches label="Peau" colors={SKINS} value={look.skin} onPick={(skin) => onChange({ ...look, skin })} />
          <Swatches label="Cheveux" colors={HAIRS} value={look.hair} onPick={(hair) => onChange({ ...look, hair })} />
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <div>
          <p className="mb-1 text-xs font-extrabold">Coupe</p>
          <div className="grid grid-cols-4 gap-1.5">
            {HAIR_STYLES.map((h) => (
              <button key={h.id} onClick={() => { sfx.click(); onChange({ ...look, hairStyle: h.id }); }}
                className={`rounded-2xl border border-border py-1.5 text-xs font-bold ${look.hairStyle === h.id ? "bg-accent" : "bg-card"}`}>{h.label}</button>
            ))}
          </div>
        </div>
        <Swatches label="Tenue" colors={OUTFITS} value={look.outfit} onPick={(outfit) => onChange({ ...look, outfit })} />
      </div>
    </Card>
  );
}

async function toDataUrl(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const max = 720;
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k);
    c.height = Math.round(img.height * k);
    c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function MemoryEditor({ index, memory, required, onChange }: { index: number; memory: Memory; required: boolean; onChange: (p: Partial<Memory>) => void }) {
  const [variant, setVariant] = useState(index);
  const placeholders = ["Là où tout a commencé", "Notre road-trip de folie", "Le rituel du dimanche"];
  return (
    <Card title={`Niveau ${index + 1}`}>
      <div className="space-y-3">
        <Field label="Titre du souvenir">
          <input className="field-retro" value={memory.title} maxLength={40} placeholder={placeholders[index]} onChange={(e) => onChange({ title: e.target.value })} />
        </Field>
        <Field label="L'anecdote">
          <textarea className="field-retro" rows={3} maxLength={MAX_TEXT} value={memory.text} onChange={(e) => onChange({ text: e.target.value })} />
        </Field>
        <div className="flex items-center justify-between gap-2">
          <button disabled={!memory.text.trim()} onClick={() => { sfx.heart(); onChange({ text: embellish(memory.text, variant) }); setVariant((v) => v + 1); }}
            className="btn-retro bg-accent px-3 py-2 text-xs text-accent-foreground">✨ Embellir le texte</button>
          <span className={`font-pixel text-xs ${memory.text.length >= MAX_TEXT ? "text-destructive" : "text-muted-foreground"}`}>{memory.text.length}/{MAX_TEXT}</span>
        </div>
        <div>
          <p className="mb-1 text-xs font-extrabold">Photo {required ? "" : "(facultative)"}</p>
          {memory.photo ? (
            <div className="flex items-end gap-3">
              <img src={memory.photo} alt="Aperçu du souvenir" className="size-28 rounded-2xl border border-border object-cover" />
              <button onClick={() => onChange({ photo: null })} className="btn-retro bg-card px-2 py-1.5 text-xs">Retirer</button>
            </div>
          ) : (
            <label className="btn-retro block cursor-pointer bg-muted py-4 text-center text-xs">
              📷 Ajouter une photo
              <input type="file" accept="image/*" className="sr-only"
                onChange={async (e) => { const f = e.target.files?.[0]; if (f) onChange({ photo: await toDataUrl(f) }); }} />
            </label>
          )}
        </div>
      </div>
    </Card>
  );
}
