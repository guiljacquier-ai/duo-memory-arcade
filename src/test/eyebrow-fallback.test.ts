import { describe, expect, it, vi } from "vitest";

vi.mock("../assets/characters/manifest.json", () => ({
  default: {
    hair: [
      { id: "bun", label: "Chignon", file: "chignon_base.png", status: "ready" },
    ],
    clothes: [
      { id: "explorateur", label: "Manteau d'explorateur", file: "cuir_base.png", tintable: false, status: "ready" },
    ],
    eyebrow: [],
  },
}));

import { BROWS, DEFAULT_CONFIG, READY_BROWS, normalizeConfig } from "@/lib/chroniques";

describe("repli des sourcils sans entrée ready", () => {
  it("conserve les quatre options historiques et les valeurs valides", () => {
    expect(READY_BROWS).toEqual([]);
    expect(BROWS).toHaveLength(4);
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, name: "Thomas", brows: "fins" },
      h2: { ...DEFAULT_CONFIG.h2, name: "Léa", brows: "arques" },
    });
    expect([config.h1.brows, config.h2.brows]).toEqual(["fins", "arques"]);
    expect([config.h1.name, config.h2.name]).toEqual(["Thomas", "Léa"]);
  });

  it("utilise le sourcil historique du héros pour une valeur inconnue", () => {
    const config = normalizeConfig({
      ...DEFAULT_CONFIG,
      h1: { ...DEFAULT_CONFIG.h1, brows: "unknown" },
      h2: { ...DEFAULT_CONFIG.h2, brows: undefined },
    });
    expect([config.h1.brows, config.h2.brows]).toEqual(["epais", "arques"]);
  });
});
