import { describe, it, expect } from "vitest";
import {
  NATURES_DEPENSE,
  effetDeLaNature,
  estUneCharge,
  libelleNature,
  lireNature,
  natureAEnvoyer,
} from "../src/natures-depense";

describe("la nature d'une catégorie de dépense", () => {
  it("porte les quatre valeurs du serveur, la charge en tête", () => {
    expect(NATURES_DEPENSE.map((n) => n.valeur)).toEqual([
      "charge",
      "goods_purchase",
      "owner_withdrawal",
      "equipment",
    ]);
  });

  it("seule la charge réduit le bénéfice, et une nature absente en est une", () => {
    expect(estUneCharge("charge")).toBe(true);
    expect(estUneCharge(null)).toBe(true);
    expect(estUneCharge(undefined)).toBe(true);
    expect(estUneCharge("goods_purchase")).toBe(false);
    expect(estUneCharge("owner_withdrawal")).toBe(false);
    expect(estUneCharge("equipment")).toBe(false);
  });

  it("une valeur inconnue ne devient pas une nature", () => {
    expect(lireNature("investissement")).toBeNull();
    expect(lireNature(42)).toBeNull();
    expect(libelleNature("investissement" as never)).toBe("Charge");
  });

  it("dit ce que la nature fait au bénéfice", () => {
    expect(effetDeLaNature("charge")).toMatch(/Déduite du bénéfice net/);
    expect(effetDeLaNature("goods_purchase")).toMatch(/Ne réduit pas le bénéfice/);
    expect(libelleNature("owner_withdrawal")).toBe("Retrait du propriétaire");
  });

  it("n'envoie la nature que si elle a changé", () => {
    // Un renommage ne doit pas trancher la proposition du serveur.
    expect(natureAEnvoyer("charge", "charge")).toBeUndefined();
    expect(natureAEnvoyer(null, "charge")).toBeUndefined();
    expect(natureAEnvoyer("charge", "equipment")).toBe("equipment");
    expect(natureAEnvoyer("equipment", "charge")).toBe("charge");
    expect(natureAEnvoyer("charge", null)).toBeUndefined();
  });

  it("aucun libellé ne porte de tiret cadratin", () => {
    for (const n of NATURES_DEPENSE) {
      expect(n.libelle + n.effet).not.toMatch(/—/);
    }
  });
});
