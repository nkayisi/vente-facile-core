/**
 * Le comptage de caisse : l'écart par devise, la note, le périmètre.
 *
 * ⚠ Les décimales viennent d'une fonction INJECTÉE, comme dans le code : le
 * CDF n'a pas de centime, et un écart de 0,4 FC n'existe pas. Un test écrit
 * sur deux décimales partout ne dirait rien du tiroir d'un marchand congolais.
 */
import { describe, it, expect } from "vitest";
import {
  AUCUN_COMPTAGE,
  NOTE_REQUISE,
  choixDentrepotOffert,
  devisesEnEcart,
  ecartDeComptage,
  ecartsDuComptage,
  entrepotsDuComptage,
  motifDeRefus,
  noteRequise,
} from "../src/comptage";

/** Les deux devises du produit : le franc sans centime, le dollar avec. */
const DECIMALES = (code: string) => (code === "CDF" ? 0 : 2);

describe("l'écart d'une devise", () => {
  it("rend la différence, arrondie à l'unité physique de la devise", () => {
    const usd = ecartDeComptage(
      { currency: "USD", expected: 1322.5, counted: 1320 },
      DECIMALES
    );
    expect(usd.difference).toBe(-2.5);
    expect(usd.significatif).toBe(true);

    const cdf = ecartDeComptage(
      { currency: "CDF", expected: 377500, counted: 377499.6 },
      DECIMALES
    );
    // Le franc n'a pas de centime : l'écart s'inscrit en francs entiers.
    expect(cdf.difference).toBe(0);
    expect(cdf.significatif).toBe(false);
  });

  it("ne juge rien tant que la devise n'est pas comptée", () => {
    const e = ecartDeComptage(
      { currency: "USD", expected: 500, counted: null },
      DECIMALES
    );
    expect(e.difference).toBeNull();
    expect(e.significatif).toBe(false);
  });

  it("traite une saisie illisible comme non comptée, jamais comme un zéro", () => {
    // Un `NaN` est ce que rend une saisie que l'appelant n'a pas su lire. Le
    // prendre pour zéro affirmerait un tiroir VIDE, et proposerait d'inscrire
    // un écart égal à tout l'attendu.
    const e = ecartDeComptage(
      { currency: "USD", expected: 500, counted: Number.NaN },
      DECIMALES
    );
    expect(e.counted).toBeNull();
    expect(e.difference).toBeNull();
  });

  it("un tiroir juste n'est pas un écart de bruit flottant", () => {
    const e = ecartDeComptage(
      { currency: "USD", expected: 0.1 + 0.2, counted: 0.3 },
      DECIMALES
    );
    expect(e.difference).toBe(0);
    expect(e.significatif).toBe(false);
  });

  it("zéro compté est une AFFIRMATION, et son écart est vrai", () => {
    const e = ecartDeComptage(
      { currency: "USD", expected: 1200, counted: 0 },
      DECIMALES
    );
    expect(e.difference).toBe(-1200);
    expect(e.significatif).toBe(true);
  });
});

describe("la note explicative", () => {
  const lignes = [
    { currency: "USD", expected: 100, counted: 100 },
    { currency: "CDF", expected: 50000, counted: 49000 },
  ];

  it("est obligatoire dès qu'UNE devise présente un écart", () => {
    const ecarts = ecartsDuComptage(lignes, DECIMALES);
    expect(devisesEnEcart(ecarts)).toEqual(["CDF"]);
    expect(noteRequise(ecarts)).toBe(true);
    expect(motifDeRefus(ecarts, "")).toBe(NOTE_REQUISE);
    expect(motifDeRefus(ecarts, "   ")).toBe(NOTE_REQUISE);
    expect(motifDeRefus(ecarts, "Erreur de rendu de monnaie")).toBeNull();
  });

  it("ne l'est pas quand tout tombe juste", () => {
    const justes = ecartsDuComptage(
      [{ currency: "USD", expected: 100, counted: 100 }],
      DECIMALES
    );
    expect(noteRequise(justes)).toBe(false);
    expect(motifDeRefus(justes, "")).toBeNull();
  });
});

describe("ce qui retient l'enregistrement", () => {
  it("refuse un comptage qui ne compte rien", () => {
    const vide = ecartsDuComptage(
      [
        { currency: "USD", expected: 100, counted: null },
        { currency: "CDF", expected: 50000, counted: null },
      ],
      DECIMALES
    );
    expect(motifDeRefus(vide, "")).toBe(AUCUN_COMPTAGE);
  });

  it("accepte qu'une devise sur deux reste non comptée", () => {
    // Un tiroir peut ne contenir que des francs un jour où personne n'a payé
    // en dollars : exiger les deux ferait saisir un zéro qui ment.
    const partiel = ecartsDuComptage(
      [
        { currency: "USD", expected: 0, counted: null },
        { currency: "CDF", expected: 50000, counted: 50000 },
      ],
      DECIMALES
    );
    expect(motifDeRefus(partiel, "")).toBeNull();
  });
});

describe("le périmètre d'un comptage", () => {
  it("n'offre aucun choix sur un dépôt unique", () => {
    expect(choixDentrepotOffert(["w1"])).toBe(false);
    expect(choixDentrepotOffert([])).toBe(false);
    expect(choixDentrepotOffert(["w1", "w2"])).toBe(true);
  });

  it("compte sur tous ses dépôts tant qu'aucun n'est désigné", () => {
    expect(entrepotsDuComptage(["w1", "w2"])).toEqual(["w1", "w2"]);
    expect(entrepotsDuComptage(["w1", "w2"], null)).toEqual(["w1", "w2"]);
  });

  it("se borne au dépôt désigné", () => {
    expect(entrepotsDuComptage(["w1", "w2"], "w2")).toEqual(["w2"]);
  });

  it("écarte un dépôt qu'on ne sert plus, au lieu de l'honorer", () => {
    // Un identifiant resté dans l'état d'un écran après un changement
    // d'affectation : le compter ferait porter l'écart sur l'argent d'un autre.
    expect(entrepotsDuComptage(["w1", "w2"], "w9")).toEqual(["w1", "w2"]);
    expect(entrepotsDuComptage([], "w9")).toEqual([]);
  });
});
