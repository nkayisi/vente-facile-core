/**
 * Quel dépôt une vente sort, maintenant que plus aucune caisse ne le dit.
 *
 * La règle vivait en deux copies - une par surface - et chacune disait que sa
 * place était ici. Ces cas sont ceux des deux, réunis : une règle qui changerait
 * d'un seul côté ferait proposer un choix sur une surface et deviner un dépôt
 * sur l'autre, pour le même vendeur.
 */
import { describe, it, expect } from "vitest";
import {
  choixOffert,
  depotAServir,
  motifComptoirFerme,
  PHRASES_COMPTOIR_FERME,
} from "../src/pos/entrepot-de-vente";

const A = { id: "a", name: "Boutique" };
const B = { id: "b", name: "Réserve" };

describe("depotAServir", () => {
  it("n'en propose aucun sans affectation", () => {
    expect(depotAServir([], null)).toBeNull();
    expect(depotAServir([], "a")).toBeNull();
  });

  it("sert l'unique dépôt sans rien demander", () => {
    expect(depotAServir([A], null)).toEqual(A);
  });

  it("ne devine RIEN entre plusieurs dépôts", () => {
    // Pas même le premier, ni le principal : une vente sort du stock.
    expect(depotAServir([A, B], null)).toBeNull();
  });

  it("honore le choix mémorisé", () => {
    expect(depotAServir([A, B], "b")).toEqual(B);
  });

  it("écarte un choix qui n'est plus un dépôt d'action", () => {
    // Le choix vit par appareil : il survit à un changement d'affectation.
    expect(depotAServir([A, B], "c")).toBeNull();
    expect(depotAServir([A], "b")).toEqual(A);
  });
});

describe("choixOffert", () => {
  it("se tait sur zéro ou un dépôt", () => {
    expect(choixOffert([])).toBe(false);
    expect(choixOffert([A])).toBe(false);
  });

  it("paraît dès deux dépôts", () => {
    expect(choixOffert([A, B])).toBe(true);
  });
});

describe("motifComptoirFerme", () => {
  it("distingue « aucun dépôt » de « dépôt à choisir »", () => {
    expect(motifComptoirFerme([], null)).toBe("aucun-entrepot");
    expect(motifComptoirFerme([A, B], null)).toBe("entrepot-a-choisir");
  });

  it("ne retient rien dès qu'un dépôt est servi", () => {
    expect(motifComptoirFerme([A], A)).toBeNull();
    expect(motifComptoirFerme([A, B], B)).toBeNull();
  });

  it("n'envoie chercher un gérant que lorsqu'il n'y a rien à choisir", () => {
    expect(PHRASES_COMPTOIR_FERME["aucun-entrepot"]).toContain("gérant");
    expect(PHRASES_COMPTOIR_FERME["entrepot-a-choisir"]).not.toContain("gérant");
  });
});
