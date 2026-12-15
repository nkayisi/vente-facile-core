/**
 * Le ticket de comptage : ce qu'il dit, et ce qu'il ne dit plus.
 *
 * Le Z portait un fond d'ouverture et deux heures de session ; un comptage
 * n'ouvre ni ne ferme rien. Ce qui reste est l'écart, et le PÉRIMÈTRE sur
 * lequel il porte - sans quoi deux comptages d'un même tiroir se liraient
 * comme une contradiction.
 */
import { describe, it, expect } from "vitest";
import {
  buildCashCountReceipt,
  DOCUMENT_IDENTITIES,
  type CashCountReceiptData,
} from "../src/receipt/index";

const chrome = { org: { name: "Boutique Test" } };
const texte = (blocs: unknown) => JSON.stringify(blocs);

const base: CashCountReceiptData = {
  kind: "cash_count",
  chrome,
  number: "CPT-20261214-B3U7-0001",
  date: "14/12/2026 18:30",
  cashierName: "Caissier One",
  warehouseNames: ["Entrepôt Principal"],
  balances: [
    { currency: "USD", expected: 1322.5, counted: 1320, difference: -2.5 },
    { currency: "CDF", expected: 377500, counted: 377500, difference: 0 },
  ],
  notes: "Erreur de rendu de monnaie en fin de journée.",
};

describe("Comptage de caisse", () => {
  const blocs = buildCashCountReceipt(base);
  const t = texte(blocs);

  it("porte son propre genre et son propre préfixe, jamais ceux du Z", () => {
    expect(DOCUMENT_IDENTITIES.cash_count.prefix).toBe("CPT");
    expect(DOCUMENT_IDENTITIES.cash_count.prefix).not.toBe(
      DOCUMENT_IDENTITIES.cash_session.prefix
    );
    expect(t).toContain("COMPTAGE DE CAISSE");
    expect(t).toContain("CPT-20261214-B3U7-0001");
    expect(t).not.toContain("CLÔTURE");
  });

  it("nomme le périmètre : qui a compté, et où", () => {
    expect(t).toContain("Compté par");
    expect(t).toContain("Caissier One");
    expect(t).toContain("Dépôt");
    expect(t).toContain("Entrepôt Principal");
    // Le sous-titre dit que le papier ne couvre pas le tiroir entier.
    expect(t).toContain("Constat sur les encaissements du compteur");
  });

  it("ne porte plus ni fond d'ouverture ni heure de session", () => {
    expect(t).not.toContain("Fond d'ouverture");
    expect(t).not.toContain("Ouverte le");
    expect(t).not.toContain("Fermée le");
    expect(t).not.toContain("Ventes de la session");
  });

  it("dit l'écart dans le sens où il se lit, et le dit « aucun » quand il l'est", () => {
    expect(t).toContain("Manquant");
    expect(t).toContain("Écart");
    expect(t).toContain("aucun");
    // Un tiroir juste n'affiche pas « Excédent 0,00 », qui se lirait comme un
    // écart de zéro constaté plutôt que comme un tiroir qui tombe juste.
    expect(t).not.toContain("Excédent");
  });

  it("écrit son explication quand il y en a une", () => {
    expect(t).toContain("Explication de l'écart");
    expect(t).toContain("Erreur de rendu de monnaie");
  });

  it("n'écrit aucune explication quand il n'y en a pas", () => {
    const juste = texte(
      buildCashCountReceipt({
        ...base,
        balances: [{ currency: "USD", expected: 100, counted: 100, difference: 0 }],
        notes: undefined,
      })
    );
    expect(juste).not.toContain("Explication de l'écart");
  });

  it("dit « non compté », jamais un zéro, pour une devise qu'on n'a pas regardée", () => {
    const partiel = texte(
      buildCashCountReceipt({
        ...base,
        balances: [
          { currency: "USD", expected: 0, counted: null, difference: null },
          { currency: "CDF", expected: 50000, counted: 50000, difference: 0 },
        ],
        notes: undefined,
      })
    );
    expect(partiel).toContain("non compté");
    expect(partiel).not.toContain("Manquant");
  });

  it("nomme les dépôts au pluriel, et le hors-dépôt plutôt que de se taire", () => {
    const deux = texte(
      buildCashCountReceipt({ ...base, warehouseNames: ["Boutique", "Réserve"] })
    );
    expect(deux).toContain("Dépôts");
    expect(deux).toContain("Boutique, Réserve");

    const aucun = texte(buildCashCountReceipt({ ...base, warehouseNames: [] }));
    expect(aucun).toContain("hors dépôt");
  });

  it("sort marqué DUPLICATA à la réimpression, sous le même numéro", () => {
    const copie = texte(buildCashCountReceipt({ ...base, isDuplicate: true }));
    expect(copie).toContain("DUPLICATA");
    expect(copie).toContain("CPT-20261214-B3U7-0001");
  });
});
