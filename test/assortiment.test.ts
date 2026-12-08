/**
 * L'assortiment : les entrepôts proposés, cochés, et les phrases des refus.
 *
 * Miroir de `apps/inventory/assortiment.py` : un article n'est disponible que
 * là où on l'a rendu disponible, et qui le crée le place dans ses entrepôts
 * d'action, au moins un.
 */
import { describe, expect, it } from "vitest";

import {
  AUCUN_ENTREPOT_CHOISI,
  PAS_DISPONIBLE_ICI,
  PERMISSION_GERER_ASSORTIMENT,
  basculerEntrepot,
  basculerTout,
  cochesInitiales,
  entrepotsGerables,
  libelleToutSelectionner,
  motifIndisponible,
  peutGererAssortiment,
  peutGererIci,
  proposerCreation,
  toutCoche,
  type MembrePerimetre,
} from "../src/index";
import {
  lignesEnRupture,
  type LigneStockee,
  type StockedProductLike,
} from "../src/pos/index";

const A = { id: "a", name: "Boutique" };
const B = { id: "b", name: "Réserve" };
const C = { id: "c", name: "Fermé", is_active: false };
const TOUS = [A, B, C];

const proprietaire: MembrePerimetre = {
  role: "owner", consulteTout: false, voitCollegues: true, affectes: [],
};
const gerant: MembrePerimetre = {
  role: "manager", consulteTout: true, voitCollegues: true, affectes: [A, C],
};

describe("les entrepôts où l'on peut placer un article", () => {
  it("le propriétaire : tous les entrepôts actifs", () => {
    expect(entrepotsGerables(proprietaire, TOUS).map((e) => e.id)).toEqual(["a", "b"]);
  });

  it("un membre : ses entrepôts d'action actifs, jamais ceux qu'il ne fait que lire", () => {
    expect(entrepotsGerables(gerant, TOUS).map((e) => e.id)).toEqual(["a"]);
  });
});

describe("les cases cochées à l'ouverture", () => {
  it("rien par défaut", () => {
    expect(cochesInitiales([A, B])).toEqual([]);
  });

  it("l'entrepôt du contexte, s'il est gérable", () => {
    expect(cochesInitiales([A, B], "b")).toEqual(["b"]);
    expect(cochesInitiales([A, B], "zzz")).toEqual([]);
  });

  it("le seul entrepôt gérable, d'office", () => {
    expect(cochesInitiales([A])).toEqual(["a"]);
  });
});

describe("Tout sélectionner", () => {
  it("coche tout, puis décoche tout", () => {
    expect(basculerTout([A, B], ["a"])).toEqual(["a", "b"]);
    expect(basculerTout([A, B], ["a", "b"])).toEqual([]);
  });

  it("une liste vide n'est jamais « tout cochée »", () => {
    expect(toutCoche([], [])).toBe(false);
  });

  it("le libellé dit ce que la case fera", () => {
    expect(libelleToutSelectionner([A, B], ["a"])).toBe("Tout sélectionner");
    expect(libelleToutSelectionner([A, B], ["b", "a"])).toBe("Tout désélectionner");
  });

  it("une case se bascule et garde l'ordre de la liste", () => {
    expect(basculerEntrepot([A, B], ["b"], "a")).toEqual(["a", "b"]);
    expect(basculerEntrepot([A, B], ["a", "b"], "a")).toEqual(["b"]);
  });
});

describe("gérer ICI", () => {
  const droits = [PERMISSION_GERER_ASSORTIMENT];

  it("exige le droit", () => {
    expect(peutGererAssortiment([])).toBe(false);
    expect(peutGererIci(proprietaire, [], A)).toBe(false);
    expect(peutGererIci(proprietaire, droits, A)).toBe(true);
  });

  it("et un entrepôt d'action actif", () => {
    expect(peutGererIci(gerant, droits, A)).toBe(true);
    expect(peutGererIci(gerant, droits, B)).toBe(false);
    expect(peutGererIci(proprietaire, droits, C)).toBe(false);
  });
});

describe("proposer de créer", () => {
  it("seulement si rien ne correspond, ni ici ni ailleurs", () => {
    expect(proposerCreation({ trouves: 0, ailleurs: 0 })).toBe(true);
    expect(proposerCreation({ trouves: 0 })).toBe(true);
    expect(proposerCreation({ trouves: 0, ailleurs: 2 })).toBe(false);
    expect(proposerCreation({ trouves: 1, ailleurs: 0 })).toBe(false);
  });
});

describe("les phrases", () => {
  it("nomment l'article et l'entrepôt", () => {
    expect(motifIndisponible("Riz", "Réserve")).toBe(
      "« Riz » n'est pas disponible dans l'entrepôt « Réserve ».",
    );
    expect(motifIndisponible("Riz")).toBe("« Riz » n'est pas disponible dans cet entrepôt.");
    expect(PAS_DISPONIBLE_ICI).toBe("Cet article n'est pas disponible dans cet entrepôt.");
    expect(AUCUN_ENTREPOT_CHOISI).toBe("Choisissez au moins un entrepôt.");
  });
});

describe("l'encaissement d'un article retiré de l'entrepôt", () => {
  const savon: StockedProductLike = {
    id: "p2", name: "Savon", track_inventory: true,
    stock_quantity: 0, stock_packages: null, stock_loose: null,
  };
  const ligne = (product: StockedProductLike): LigneStockee =>
    ({ product, quantity: 1, packageQuantity: 0, unitPrice: 100 } as unknown as LigneStockee);

  it("se ferme sur « indisponible », AVANT la rupture", () => {
    const r = lignesEnRupture([ligne(savon)], { indisponibles: new Set(["p2"]) });
    expect(r.map((x) => x.cause)).toEqual(["indisponible"]);
    expect(r[0].raison).toContain("n'est pas disponible dans cet entrepôt");
  });

  it("le verrou passe AVANT l'assortiment", () => {
    const r = lignesEnRupture([ligne(savon)], {
      indisponibles: new Set(["p2"]),
      verrous: new Map([["p2", "INV-1"]]),
    });
    expect(r.map((x) => x.cause)).toEqual(["verrou"]);
  });

  it("sans l'option, rien ne change", () => {
    const r = lignesEnRupture([ligne(savon)]);
    expect(r.map((x) => x.cause)).toEqual(["rupture"]);
  });
});
