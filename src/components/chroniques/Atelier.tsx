import { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  ChevronUp,
  ChevronDown,
  WandSparkles,
  RotateCcw,
  ImagePlus,
  Trash2,
  Gift,
} from "lucide-react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  BONDS,
  BOSSES,
  BROWS,
  DEFAULT_CONFIG,
  ATELIER_EYES_OPTIONS,
  EYE_COLORS,
  FACIAL,
  OUTFIT_COLORS,
  READY_BROWS,
  READY_FACIAL,
  REWARDS,
  TRIALS,
  applyBond,
  embellish,
  defaultVictoryMessage,
  victoryMessageFor,
  moveTrial,
  toggleTrial,
  type Chronicle,
  type Hero,
  type Memory,
} from "@/lib/chroniques";
import { ATELIER_HAIR_OPTIONS, ATELIER_OUTFIT_OPTIONS, LAYER_CATALOG } from "@/lib/hero-layers";
import { availableSkinOptions, normalizeSkinId, skinManifestEntry } from "@/lib/skin-options";
import { HAIR_SWATCHES, getHairSwatchById } from "@/config/hairPalette";
import { sealChronicle, copyText } from "@/lib/share";
import { compressPhoto } from "@/lib/photo";
import { BossArt, HeroArt, TrialArt, WorldArt } from "./Art";
import { TrialInfo } from "./TrialInfo";
import { BossInfo } from "./BossInfo";
import { sfx } from "@/lib/sfx";

const CHAPTERS = [
  "Le lien & les héros",
  "Les trois épreuves",
  "Le gardien final",
  "Scellement & partage",
];
export function Atelier({
  config,
  onChange,
  saveError,
}: {
  config: Chronicle;
  onChange: (config: Chronicle) => void;
  saveError: boolean;
}) {
  const [chapter, setChapter] = useState(0),
    [heroIndex, setHeroIndex] = useState(0),
    [variant, setVariant] = useState(0);
  const [share, setShare] = useState(""),
    [status, setStatus] = useState(""),
    [sealing, setSealing] = useState(false),
    [photoError, setPhotoError] = useState(-1);
  const navigate = useNavigate({ from: "/atelier" });
  const { souvenir } = useSearch({ from: "/atelier" });
  const memoryIndex = Math.max(0, Math.min(souvenir, Math.max(0, config.trials.length - 1)));
  const selectMemory = (index: number) => {
    void navigate({
      search: (previous) => ({ ...previous, souvenir: index }),
      replace: true,
      resetScroll: false,
    });
  };
  const hero = heroIndex === 0 ? config.h1 : config.h2;
  const hairSwatch = getHairSwatchById(hero.hairSwatchId);
  const skinId = normalizeSkinId(hero.skin);
  const skinOptions = availableSkinOptions();
  const activeSkin = skinManifestEntry(skinId);
  const update = (patch: Partial<Chronicle>) => {
    onChange({ ...config, ...patch });
    setShare("");
    setStatus("");
  };
  const updateHero = (patch: Partial<Hero>) => {
    const nextHero = { ...hero, ...patch };
    const message = victoryMessageFor(config);
    update({
      ...(heroIndex === 0 ? { h1: nextHero } : { h2: nextHero }),
      ...(heroIndex === 1 &&
      patch.name !== undefined &&
      message === defaultVictoryMessage(config.bond, config.h2.name)
        ? { victoryMessage: defaultVictoryMessage(config.bond, patch.name) }
        : {}),
    });
  };
  const canContinue =
    chapter === 0
      ? !!config.h1.name.trim() && !!config.h2.name.trim()
      : chapter === 1
        ? config.trials.length === 3 &&
          config.memories.every((m) => m.title.trim() && m.text.trim())
        : !!config.victoryMessage.trim() && !!config.reward.trim();
  const copy = async () => {
    setSealing(true);
    setStatus("");
    try {
      const url = share || (await sealChronicle(config));
      setShare(url);
      const ok = await copyText(url);
      setStatus(
        ok
          ? "Sceau apposé. Le lien a été copié !"
          : "Ton lien est prêt. Sélectionne-le ci-dessous pour le copier.",
      );
    } catch {
      setStatus("Le scellement a échoué. Vérifie ta connexion, puis réessaie.");
    } finally {
      setSealing(false);
    }
  };
  const setPhoto = (index: number, photo: string | null) =>
    update({
      memories: config.memories.map((m, j): Memory => {
        if (j !== index) return m;
        const { title, text } = m;
        return photo ? { title, text, photo } : { title, text };
      }),
    });
  const pickPhoto = async (index: number, file: File | undefined) => {
    if (!file) return;
    try {
      setPhoto(index, await compressPhoto(file));
      setPhotoError(-1);
    } catch {
      setPhotoError(index);
    }
  };
  return (
    <>
      <div className="breadcrumb">
        <span>L'ATELIER DU HÉROS & DU RÉCIT</span>
        <span>{saveError ? "SAUVEGARDE INDISPONIBLE" : "SAUVEGARDE LOCALE AUTOMATIQUE"}</span>
      </div>
      <div className="atelier-heading">
        <span className="overline">La plume est entre vos mains</span>
        <h1>Écrivez votre propre légende.</h1>
        <p>Quatre chapitres pour créer une aventure qui ne ressemble qu'à vous.</p>
      </div>
      <nav className="chapter-tabs" aria-label="Chapitres de création">
        {CHAPTERS.map((name, i) => (
          <button
            key={name}
            className={`chapter-tab ${i === chapter ? "active" : ""}`}
            aria-current={i === chapter ? "step" : undefined}
            onClick={() => setChapter(i)}
          >
            <span className="chapter-number">0{i + 1}</span>
            <span>{name}</span>
          </button>
        ))}
      </nav>
      <div className="atelier-layout">
        <section
          className={`atelier-form rpg-panel reveal ${chapter === 3 ? "sealing-chapter" : ""}`}
          key={chapter}
        >
          {chapter === 0 && (
            <>
              <h2>Le lien & les héros</h2>
              <p className="intro">
                Avant les épreuves, il y a vous. Donnez un visage à vos compagnons de quête,
                illustrés en pixel-art.
              </p>
              <span className="field-label">La nature de votre lien</span>
              <div className="bond-choice">
                {BONDS.map((b) => (
                  <button
                    key={b.id}
                    className={`choice-card ${config.bond === b.id ? "selected" : ""}`}
                    aria-pressed={config.bond === b.id}
                    onClick={() => {
                      onChange(applyBond(config, b.id));
                      setShare("");
                    }}
                  >
                    <strong>{b.label}</strong>
                    <small>{b.description}</small>
                  </button>
                ))}
              </div>
              <div className="hero-switch">
                {[config.h1, config.h2].map((h, i) => (
                  <button
                    key={i}
                    aria-pressed={heroIndex === i}
                    className={heroIndex === i ? "selected" : ""}
                    onClick={() => setHeroIndex(i)}
                  >
                    Héros {i + 1} · {h.name || "Sans nom"}
                  </button>
                ))}
              </div>
              <label className="field-group block">
                <span className="field-label">Nom du héros {heroIndex + 1}</span>
                <input
                  value={hero.name}
                  maxLength={16}
                  onChange={(e) => updateHero({ name: e.target.value })}
                />
              </label>
         <div className="mobile-hero-preview" data-testid="mobile-hero-preview">
  <HeroArt hero={hero} size={104} cozy />
  <div className="mobile-hero-preview-copy">
    <span>Héros {heroIndex + 1} · En cours</span>
    <strong>{hero.name || `Héros ${heroIndex + 1}`}</strong>
    <small>Coupe, regard et tenue en direct</small>
  </div>
</div>
              <h3 className="text-xl mb-4 mt-6">Visage & regard</h3>
              <div className="skin-picker" role="group" aria-label="Teinte de peau">
                <div className="skin-picker-heading">
                  <span className="skin-picker-label">Teinte de peau</span>
                  <span className="skin-picker-active" aria-live="polite">{activeSkin?.label}</span>
                </div>
                <div className="skin-swatch-row">
                  {skinOptions.map((entry) => {
                    const file = entry.file.normalize("NFC");
                    const src = file.toLowerCase().endsWith(".png")
                      ? LAYER_CATALOG["skin"]?.[file.slice(0, -4)]
                      : undefined;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        className="skin-swatch"
                        title={entry.label}
                        aria-label={`Teinte de peau · ${entry.label}`}
                        aria-pressed={skinId === entry.id}
                        onClick={() => updateHero({ skin: entry.id })}
                      >
                        <span className="skin-swatch-preview" style={{ backgroundColor: entry.swatch }}>
                          {!entry.swatch && src && (
                            <img src={src} alt="" width={32} height={32} loading="lazy"
                              onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="editor-grid mt-4">
                <Choice
                  label="Forme des yeux"
                  value={hero.eyes}
                  options={ATELIER_EYES_OPTIONS}
                  onChange={(eyes) => updateHero({ eyes })}
                />
                <Choice
                  label="Sourcils"
                  value={hero.brows}
                  options={READY_BROWS.length > 0 ? READY_BROWS : BROWS}
                  onChange={(brows) => updateHero({ brows })}
                />
                <Choice
                  label="Barbe / moustache"
                  value={hero.facial}
                  options={READY_FACIAL.length > 0 ? READY_FACIAL : FACIAL.filter(({ id }) => id === "none")}
                  onChange={(facial) => updateHero({ facial })}
                />
              </div>
              <Swatches
                label="Couleur des yeux"
                colors={EYE_COLORS}
                value={hero.eyeColor}
                onChange={(eyeColor) => updateHero({ eyeColor })}
              />
              <label className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-primary"
                  checked={hero.freckles}
                  onChange={(e) => updateHero({ freckles: e.target.checked })}
                />
                Taches de rousseur
              </label>
              <h3 className="text-xl mb-4 mt-7">Coiffure</h3>
              <Choice
                label="Coupe de cheveux"
                value={hero.hairStyle}
                options={ATELIER_HAIR_OPTIONS}
                onChange={(hairStyle) => updateHero({ hairStyle })}
              />
              <div className="mt-4">
                <div role="group" aria-label="Couleur des cheveux">
                  <span className="field-label">Couleur des cheveux</span>
                  <div className="color-row">
                    {HAIR_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.id}
                        className="color-swatch"
                        aria-label={`Couleur des cheveux · ${swatch.label}`}
                        title={swatch.label}
                        aria-pressed={swatch.id === hairSwatch.id}
                        disabled={swatch.status !== "ready"}
                        style={{ background: swatch.hex }}
                        onClick={() => updateHero({ hairSwatchId: swatch.id, hairColor: swatch.hex })}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <h3 className="text-xl mb-4 mt-7">Style d'aventurier</h3>
              <div className="editor-grid">
                <Choice
                  label="Tenue"
                  value={hero.outfit}
                  options={ATELIER_OUTFIT_OPTIONS}
                  onChange={(outfit) => updateHero({ outfit })}
                />
              </div>
              <Swatches
                label="Couleur de tenue"
                colors={OUTFIT_COLORS}
                value={hero.outfitColor}
                onChange={(outfitColor) => updateHero({ outfitColor })}
              />
              <label className="custom-color-field">
                <span className="custom-color-copy">
                  <strong>Couleur sur mesure</strong>
                  <small>Choisissez la teinte exacte de la tenue</small>
                </span>
                <span className="custom-color-control">
                  <span>{hero.outfitColor.toUpperCase()}</span>
                  <input
                    aria-label="Couleur personnalisée de tenue"
                    type="color"
                    value={hero.outfitColor}
                    onChange={(e) => updateHero({ outfitColor: e.target.value })}
                  />
                </span>
              </label>
              <p className="intro mt-6">
                Chaque trait compose votre personnage en temps réel. Vos héros sont illustrés en
                pixel-art, sans import photo ; les photos de vos souvenirs restent facultatives.
              </p>
            </>
          )}
          {chapter === 1 && (
            <>
              <h2>Les trois épreuves</h2>
              <p className="intro">
                Choisissez 3 épreuves parmi 6, ordonnez-les et associez vos souvenirs à chaque
                chapitre.{" "}
                <strong className="selection-count" aria-live="polite">
                  {config.trials.length}/3 choisies
                </strong>
              </p>
              <div className="trial-selection">
                {TRIALS.map((t) => {
                  const index = config.trials.indexOf(t.id);
                  return (
                    <article key={t.id} className={`select-trial ${index >= 0 ? "selected" : ""}`}>
                      <button
                        type="button"
                        className="trial-select-button"
                        aria-pressed={index >= 0}
                        aria-label={`Choisir ${t.title}`}
                        disabled={index < 0 && config.trials.length === 3}
                        onClick={() => update({ trials: toggleTrial(config.trials, t.id) })}
                      >
                        <TrialArt id={t.id} />
                        {index >= 0 && <span className="order-badge">{index + 1}</span>}
                        <div className="text">
                          <h3>{t.title}</h3>
                          <p>
                            {t.tagline} · {t.seconds} secondes
                          </p>
                        </div>
                      </button>
                      <TrialInfo trial={t} bond={config.bond} />
                    </article>
                  );
                })}
              </div>
              <section className="memories-section" aria-labelledby="memories-title">
                <div className="memories-heading">
                  <span className="overline">Après les épreuves, place au récit</span>
                  <h3 id="memories-title">Vos souvenirs liés aux épreuves</h3>
                  <p>
                    Choisissez un souvenir pour le personnaliser. Une anecdote suffit ; la photo est
                    facultative. Vous pouvez passer de l’un à l’autre sans rien perdre.
                  </p>
                </div>
                <div className="memory-tabs" role="tablist" aria-label="Souvenirs à modifier">
                  {config.trials.map((id, i) => (
                    <button
                      type="button"
                      role="tab"
                      id={`memory-tab-${i}`}
                      aria-selected={memoryIndex === i}
                      aria-controls="memory-panel"
                      tabIndex={memoryIndex === i ? 0 : -1}
                      className="memory-tab"
                      key={id}
                      onClick={() => selectMemory(i)}
                      onKeyDown={(event) => {
                        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                        event.preventDefault();
                        const last = config.trials.length - 1;
                        const next =
                          event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? last
                              : (i + (event.key === "ArrowRight" ? 1 : -1) + config.trials.length) %
                                config.trials.length;
                        selectMemory(next);
                        document.getElementById(`memory-tab-${next}`)?.focus();
                      }}
                    >
                      <span>Souvenir {i + 1}</span>
                      <small>{TRIALS.find((trial) => trial.id === id)?.title}</small>
                    </button>
                  ))}
                </div>
                {config.trials.map((id, i) =>
                  i === memoryIndex ? (
                    <div
                      className="memory-editor"
                      key={id}
                      id="memory-panel"
                      role="tabpanel"
                      aria-labelledby={`memory-tab-${i}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3>
                          <span className="text-primary mr-1">0{i + 1}</span>{" "}
                          {TRIALS.find((t) => t.id === id)?.title}
                        </h3>
                        <div className="flex gap-1">
                          <button
                            aria-label={`Monter l'épreuve ${i + 1}`}
                            disabled={i === 0}
                            className="text-button"
                            onClick={() => {
                              const memories = [...config.memories];
                              const prev = memories[i - 1],
                                cur = memories[i];
                              if (prev && cur) {
                                memories[i - 1] = cur;
                                memories[i] = prev;
                              }
                              update({ trials: moveTrial(config.trials, i, -1), memories });
                              selectMemory(i - 1);
                            }}
                          >
                            <ChevronUp size={18} />
                          </button>
                          <button
                            aria-label={`Descendre l'épreuve ${i + 1}`}
                            disabled={i === config.trials.length - 1}
                            className="text-button"
                            onClick={() => {
                              const memories = [...config.memories];
                              const next = memories[i + 1],
                                cur = memories[i];
                              if (next && cur) {
                                memories[i + 1] = cur;
                                memories[i] = next;
                              }
                              update({ trials: moveTrial(config.trials, i, 1), memories });
                              selectMemory(i + 1);
                            }}
                          >
                            <ChevronDown size={18} />
                          </button>
                        </div>
                      </div>
                      <label>
                        <span className="field-label">Titre du souvenir {i + 1}</span>
                        <input
                          aria-label={`Titre du souvenir ${i + 1}`}
                          maxLength={40}
                          value={config.memories[i]?.title ?? ""}
                          onChange={(e) =>
                            update({
                              memories: config.memories.map((m, j) =>
                                j === i ? { ...m, title: e.target.value } : m,
                              ),
                            })
                          }
                        />
                      </label>
                      <label>
                        <span className="field-label">Anecdote {i + 1}</span>
                        <textarea
                          aria-label={`Anecdote ${i + 1}`}
                          maxLength={140}
                          value={config.memories[i]?.text ?? ""}
                          onChange={(e) =>
                            update({
                              memories: config.memories.map((m, j) =>
                                j === i ? { ...m, text: e.target.value } : m,
                              ),
                            })
                          }
                        />
                      </label>
                      <div className="memory-tools">
                        <button
                          className="text-button flex items-center gap-1"
                          onClick={() => {
                            update({
                              memories: config.memories.map((m, j) =>
                                j === i ? { ...m, text: embellish(m.text, variant) } : m,
                              ),
                            });
                            setVariant((v) => v + 1);
                          }}
                        >
                          <WandSparkles size={12} /> Embellir le texte
                        </button>
                        <span>{config.memories[i]?.text.length ?? 0}/140</span>
                      </div>
                      <div className="photo-field">
                        {config.memories[i]?.photo ? (
                          <>
                            <img
                              className="photo-thumb"
                              src={config.memories[i]?.photo}
                              alt={`Aperçu de la photo du souvenir ${i + 1}`}
                            />
                            <div className="photo-actions">
                              <label className="text-button flex items-center gap-1">
                                <ImagePlus size={13} /> Remplacer la photo
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  aria-label={`Remplacer la photo du souvenir ${i + 1}`}
                                  onChange={(e) => {
                                    void pickPhoto(i, e.target.files?.[0]);
                                    e.target.value = "";
                                  }}
                                />
                              </label>
                              <button
                                className="text-button flex items-center gap-1"
                                aria-label={`Retirer la photo du souvenir ${i + 1}`}
                                onClick={() => setPhoto(i, null)}
                              >
                                <Trash2 size={13} /> Retirer
                              </button>
                            </div>
                          </>
                        ) : (
                          <label className="photo-add">
                            <ImagePlus size={16} />
                            <span>
                              Ajouter une photo <small>(facultatif)</small>
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              aria-label={`Ajouter une photo au souvenir ${i + 1}`}
                              onChange={(e) => {
                                void pickPhoto(i, e.target.files?.[0]);
                                e.target.value = "";
                              }}
                            />
                          </label>
                        )}
                        {photoError === i && (
                          <p role="alert" className="photo-error">
                            Cette image n'a pas pu être ajoutée. Essaie une autre photo.
                          </p>
                        )}
                      </div>
                    </div>
                  ) : null,
                )}
              </section>
              {config.trials.includes("arcanes") && (
                <details className="mt-7">
                  <summary className="text-primary text-sm cursor-pointer">
                    Personnaliser les 4 questions des Arcanes
                  </summary>
                  {config.quiz.map((q, i) => (
                    <div className="memory-editor" key={i}>
                      <label>
                        <span className="field-label">Question {i + 1}</span>
                        <input
                          maxLength={90}
                          value={q.question}
                          onChange={(e) =>
                            update({
                              quiz: config.quiz.map((v, j) =>
                                i === j ? { ...v, question: e.target.value } : v,
                              ),
                            })
                          }
                        />
                      </label>
                      {q.choices.map((c, ci) => (
                        <div className="flex items-center gap-2 mb-2" key={ci}>
                          <input
                            type="radio"
                            className="w-4 h-4 shrink-0 accent-primary"
                            name={`correct-${i}`}
                            aria-label={`Bonne réponse ${ci + 1} de la question ${i + 1}`}
                            checked={q.correct === ci}
                            onChange={() =>
                              update({
                                quiz: config.quiz.map((v, j) =>
                                  i === j ? { ...v, correct: ci } : v,
                                ),
                              })
                            }
                          />
                          <input
                            aria-label={`Réponse ${ci + 1} de la question ${i + 1}`}
                            value={c}
                            maxLength={40}
                            onChange={(e) =>
                              update({
                                quiz: config.quiz.map((v, j) =>
                                  i === j
                                    ? {
                                        ...v,
                                        choices: v.choices.map((a, k) =>
                                          ci === k ? e.target.value : a,
                                        ),
                                      }
                                    : v,
                                ),
                              })
                            }
                          />
                        </div>
                      ))}
                      <label>
                        <span className="field-label">Indice {i + 1}</span>
                        <input
                          value={q.hint}
                          maxLength={80}
                          onChange={(e) =>
                            update({
                              quiz: config.quiz.map((v, j) =>
                                i === j ? { ...v, hint: e.target.value } : v,
                              ),
                            })
                          }
                        />
                      </label>
                    </div>
                  ))}
                </details>
              )}
            </>
          )}
          {chapter === 2 && (
            <>
              <h2>Le gardien final</h2>
              <p className="intro">
                Choisissez celui qui protège le dernier chapitre de votre récit. Vos scores
                détermineront votre puissance face à lui.
              </p>
              <div className="boss-choices">
                {BOSSES.map((b) => {
                  const selected = config.boss === b.id;
                  return (
                    <article
                      className={`boss-card boss-card-${b.id} ${selected ? "selected" : ""}`}
                      key={b.id}
                    >
                      <button
                        type="button"
                        className="boss-choice"
                        aria-pressed={selected}
                        aria-label={`Choisir ${b.title}`}
                        onClick={() => update({ boss: b.id })}
                      >
                        <span className="boss-portrait">
                          <BossArt kind={b.id} />
                          {selected && (
                            <span className="boss-selected-badge">
                              <Check size={12} strokeWidth={3} aria-hidden="true" />
                              Sélectionné
                            </span>
                          )}
                        </span>
                        <span className="overline">{b.subtitle}</span>
                        <h3>{b.title}</h3>
                        <p>{b.description}</p>
                      </button>
                      <BossInfo boss={b} bond={config.bond} />
                    </article>
                  );
                })}
              </div>
              <div className="gift-reveal-note">
                <Gift size={20} aria-hidden="true" />
                <p>
                  <strong>La surprise se dévoile à la toute fin.</strong>
                  Votre message et votre récompense seront révélés dans l’épilogue, après la
                  victoire contre le gardien.
                </p>
              </div>
              <label className="field-group block">
                <span className="field-label">Votre message de victoire</span>
                <textarea
                  aria-label="Votre message de victoire"
                  className="victory-message-input"
                  rows={4}
                  maxLength={400}
                  value={config.victoryMessage}
                  onChange={(e) => update({ victoryMessage: e.target.value })}
                />
              </label>
              <span className="field-label">La récompense qui attend votre proche</span>
              <div
                className="reward-suggestions"
                role="group"
                aria-label="Suggestions de récompenses"
              >
                {REWARDS.map((r) => (
                  <button
                    type="button"
                    key={r}
                    className="reward-suggestion"
                    aria-pressed={r === config.reward}
                    onClick={() => update({ reward: r })}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <label className="reward-custom-field">
                <span className="field-label">Ou écrivez votre propre récompense</span>
                <input
                  aria-label="Récompense personnalisée"
                  value={config.reward}
                  maxLength={50}
                  onChange={(e) => update({ reward: e.target.value })}
                />
              </label>
            </>
          )}
         {chapter === 3 && (
            <>
              <div className="seal-heading">
                <span className="seal-emblem" aria-hidden="true">
                  <Gift size={25} />
                </span>
                <span className="overline">04 · Un cadeau qui ne ressemble qu’à vous</span>
                <h2>Scellement & partage</h2>
                <p className="intro">
                  Tout ce qui vous lie, dans une aventure à offrir. Il ne reste qu’à y apposer votre
                  sceau.
                </p>
              </div>
              <section className="seal-keepsake" aria-labelledby="seal-summary-title">
                <div className="seal-duo" aria-hidden="true">
                  <HeroArt hero={config.h1} size={70} cozy />
                  <HeroArt hero={config.h2} size={70} cozy />
                </div>
                <span className="overline" id="seal-summary-title">
                  Votre chronique, prête à offrir
                </span>
                <p className="seal-dedication">Une aventure à votre image. Un cadeau qui reste.</p>
                <div className="summary-row">
                  <span>Les héros</span>
                  <strong>
                    {config.h1.name} & {config.h2.name}
                  </strong>
                </div>
                <div className="summary-row">
                  <span>Le lien</span>
                  <strong>{BONDS.find((b) => b.id === config.bond)?.label}</strong>
                </div>
                {config.trials.map((id, i) => (
                  <div className="summary-row" key={id}>
                    <span>Épreuve {i + 1}</span>
                    <strong className="text-right">{TRIALS.find((t) => t.id === id)?.title}</strong>
                  </div>
                ))}
                <div className="summary-row">
                  <span>Le gardien</span>
                  <strong className="text-right">
                    {BOSSES.find((b) => b.id === config.boss)?.title}
                  </strong>
                </div>
                <div className="summary-row">
                  <span>La récompense</span>
                  <strong className="text-right">{config.reward || "À définir"}</strong>
                </div>
                <p className="seal-epilogue">
                  <Gift size={16} aria-hidden="true" />
                  <span>
                    <strong>Le plus beau trésor, c’est votre attention.</strong> Après la victoire,
                    votre message et votre récompense se révèlent : une dernière surprise, rien que
                    pour votre proche.
                  </span>
                </p>
              </section>
              <div className="share-info seal-guide">
                <p>
                  <strong>Scellez.</strong> Votre récit, avec vos photos si vous en ajoutez, réuni
                  dans un lien court, sans inscription.
                </p>
                <p>
                  <strong>Offrez.</strong> Un lien scellé à remettre à votre proche, conservé en
                  ligne et retrouvable sur tout appareil.
                </p>
                <p>
                  <strong>Un souvenir préservé.</strong> Ce cadeau reste tel que vous l’avez scellé.
                  Une retouche ? Créez un nouveau sceau.
                </p>
              </div>
              <div className="seal-actions">
              <div className="seal-price-block">
  <div className="seal-price-row">
    <strong className="seal-price">9,90 €</strong>
    <span className="seal-price-note">paiement unique</span>
  </div>
  <p className="seal-value-line">
    Coffret complet · 3 épreuves &amp; gardien · Certificat PDF inclus
  </p>
</div>
                <button
                  className="rpg-button rpg-cta w-full"
                  disabled={
                    sealing ||
                    config.trials.length !== 3 ||
                    !config.h1.name.trim() ||
                    !config.h2.name.trim()
                  }
                  onClick={() => void copy()}
                >
                  {status.includes("copié") ? <Check size={15} /> : <Copy size={15} />}{" "}
                  {sealing
                    ? "Scellement en cours…"
                    : status.includes("copié")
                      ? "Lien copié !"
                      : "Sceller le coffret · 9,90 €"}
                </button>
                <p className="seal-reassurance">
                  Sans inscription · E-mail demandé au paiement · Lien partageable débloqué après
                  règlement
                </p>
                <details className="seal-promo mt-2">
                  <summary className="text-xs cursor-pointer">J’ai un code de réduction</summary>
                  <p className="text-xs mt-1">
                    Le code pourra être saisi à l’étape de règlement.
                  </p>
                </details>
                {status && (
                  <p role="status" className="share-status">
                    {status}
                  </p>
                )}
                {share && (
                  <label className="block mt-3">
                    <span className="field-label">Lien de votre chronique</span>
                    <input
                      aria-label="Lien de votre chronique"
                      readOnly
                      value={share}
                      onFocus={(e) => e.target.select()}
                    />
                  </label>
                )}
                <Link to="/aventure" className="rpg-button rpg-outline mt-3 w-full">
                  Tester la 1re épreuve <ArrowRight size={14} />
                </Link>
                <small className="block mt-1 text-center">
                  Aperçu des épreuves suivantes en vidéo
                </small>
                <button
                  className="text-button seal-reset"
                  onClick={() => {
                    if (
                      window.confirm("Remplacer votre chronique par l'exemple de Thomas & Léa ?")
                    ) {
                      onChange(DEFAULT_CONFIG);
                      setShare("");
                      setChapter(0);
                    }
                  }}
                >
                  <RotateCcw size={12} />
                  Reprendre le scénario d'exemple
                </button>
              </div>
            </>
          )}
          {chapter < 3 && (
            <div className="chapter-bottom">
              <button
                className="rpg-button rpg-outline"
                onClick={() => setChapter((c) => Math.max(0, c - 1))}
                disabled={chapter === 0}
              >
                <ArrowLeft size={13} />
                Précédent
              </button>
              <button
                className="rpg-button"
                disabled={!canContinue}
                onClick={() => {
                  sfx.click();
                  setChapter((c) => c + 1);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Chapitre suivant <ArrowRight size={13} />
              </button>
            </div>
          )}
        </section>
        <aside className="hero-preview rpg-panel">
          <details className="hero-preview-mobile" data-testid="mobile-legend-summary">
            <summary>
              <span className="mobile-legend-copy">
                <span className="overline">Votre légende prend vie</span>
                <strong>
                  {config.h1.name || "Héros 1"} & {config.h2.name || "Héros 2"}
                </strong>
                <small>
                  {BONDS.find((b) => b.id === config.bond)?.label} · {config.trials.length}/3
                  épreuves
                </small>
              </span>
            <span className="mobile-legend-heroes" aria-hidden="true">
  <span className="mobile-hero-medallion">
    <HeroArt hero={config.h1} size={46} cozy />
    <span className="mobile-hero-initial">{(config.h1.name || "H1").trim().slice(0, 1).toUpperCase()}</span>
  </span>
  <span className="mobile-hero-medallion">
    <HeroArt hero={config.h2} size={46} cozy />
    <span className="mobile-hero-initial">{(config.h2.name || "H2").trim().slice(0, 1).toUpperCase()}</span>
  </span>
</span>
              <ChevronDown className="mobile-legend-chevron" size={17} aria-hidden="true" />
            </summary>
            <div className="mobile-legend-details">
              <p>
                Deux héros illustrés en pixel-art. Ajoutez une photo à un souvenir seulement si
                vous le souhaitez.
              </p>
              <div className="mobile-legend-memories">
                <span className="overline">Le récit, en un regard</span>
                {config.memories.map((m, i) => (
                  <p key={i}>
                    0{i + 1} · {m.title}
                  </p>
                ))}
              </div>
            </div>
          </details>
          <div className="hero-preview-desktop">
            <span className="overline">Votre légende prend vie</span>
            <div className="preview-scene atelier-cozy-scene">
              <WorldArt compact cozy />
              <div className="preview-heroes">
                <HeroArt hero={config.h1} size={chapter === 0 && heroIndex === 0 ? 137 : 111} cozy />
                <HeroArt hero={config.h2} size={chapter === 0 && heroIndex === 1 ? 137 : 111} cozy />
              </div>
            </div>
            <h3>
              {config.h1.name || "Héros 1"} & {config.h2.name || "Héros 2"}
            </h3>
            <span className="overline">
              {BONDS.find((b) => b.id === config.bond)?.label} · 3 épreuves
            </span>
            <p>
              Chaque détail vous rapproche d'une aventure unique. Vos mots seront le véritable trésor
              de cette quête.
            </p>
            <div className="mt-5 pt-4 border-t border-border text-left">
              <span className="overline">Le récit, en un regard</span>
              {config.memories.map((m, i) => (
                <p key={i} className="!block !text-xs">
                  0{i + 1} · {m.title}
                </p>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string; disabled?: boolean }[];
  onChange: (v: T) => void;
}) {
  return (
    <label>
      <span className="field-label">{label}</span>
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.id} value={o.id} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
function Swatches({
  label,
  colors,
  value,
  onChange,
}: {
  label: string;
  colors: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="color-row">
        {colors.map((c, i) => (
          <button
            key={c}
            className="color-swatch"
            aria-label={`${label} ${i + 1}`}
            aria-pressed={c === value}
            style={{ background: c }}
            onClick={() => onChange(c)}
          />
        ))}
      </div>
    </div>
  );
}
