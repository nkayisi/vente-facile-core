/**
 * Les dates de péremption : états, jours restants, règle d'entrée, datation.
 *
 * ⚠ Aucun `Date` dans le module : ces cas tiennent dans n'importe quel fuseau,
 * et c'est ce qu'un `new Date("AAAA-MM-JJ")` ne garantirait pas.
 */
import { describe, it, expect } from "vitest";
import {
  dateFrDuJour,
  etatPeremption,
  exigerDatePeremption,
  joursRestants,
  phraseJoursRestants,
  rangDuJour,
  verifierDatation,
} from "../src/peremption";

describe("rang d'un jour", () => {
  it("compte depuis le 1970-01-01, années bissextiles comprises", () => {
    expect(rangDuJour("1970-01-01")).toBe(0);
    expect(rangDuJour("2024-03-01")! - rangDuJour("2024-02-28")!).toBe(2);
    expect(rangDuJour("2026-03-01")! - rangDuJour("2026-02-28")!).toBe(1);
    expect(rangDuJour("2027-01-01")! - rangDuJour("2026-12-31")!).toBe(1);
  });

  it("rend null sur une chaîne illisible", () => {
    expect(rangDuJour("31/12/2026")).toBeNull();
    expect(rangDuJour("2026-13-01")).toBeNull();
  });
});

describe("état d'un lot", () => {
  const aujourdhui = "2026-12-09";

  it("un lot daté d'aujourd'hui n'est pas périmé", () => {
    expect(etatPeremption("2026-12-09", aujourdhui)).toBe("bientot");
    expect(etatPeremption("2026-12-08", aujourdhui)).toBe("perime");
  });

  it("la fenêtre est incluse et vient de l'établissement", () => {
    expect(etatPeremption("2027-01-08", aujourdhui)).toBe("bientot");
    expect(etatPeremption("2027-01-09", aujourdhui)).toBe("ok");
    expect(etatPeremption("2026-12-15", aujourdhui, 5)).toBe("ok");
    expect(etatPeremption("2026-12-14", aujourdhui, 5)).toBe("bientot");
  });

  it("sans date ou illisible : sans_date", () => {
    expect(etatPeremption(null, aujourdhui)).toBe("sans_date");
    expect(etatPeremption("", aujourdhui)).toBe("sans_date");
    expect(etatPeremption("demain", aujourdhui)).toBe("sans_date");
  });

  it("jours restants et leur phrase", () => {
    expect(joursRestants("2026-12-19", aujourdhui)).toBe(10);
    expect(phraseJoursRestants(10)).toBe("expire dans 10 jours");
    expect(phraseJoursRestants(1)).toBe("expire demain");
    expect(phraseJoursRestants(0)).toBe("expire aujourd'hui");
    expect(phraseJoursRestants(-1)).toBe("périmé depuis hier");
    expect(phraseJoursRestants(-4)).toBe("périmé depuis 4 jours");
  });

  it("la date s'écrit à la française, sans passer par une heure", () => {
    expect(dateFrDuJour("2026-12-31")).toBe("31/12/2026");
    expect(dateFrDuJour("2026-01-05T00:00:00Z")).toBe("05/01/2026");
    expect(dateFrDuJour(null)).toBe("");
  });
});

describe("règle d'entrée", () => {
  const aujourdhui = "2026-12-09";

  it("un périssable exige sa date", () => {
    expect(
      exigerDatePeremption({ perissable: true, peremption: null, aujourdhui })?.code
    ).toBe("date_peremption_requise");
    expect(exigerDatePeremption({ perissable: false, peremption: null, aujourdhui })).toBeNull();
  });

  it("une date passée est refusée, celle du jour acceptée", () => {
    expect(
      exigerDatePeremption({ perissable: true, peremption: "2026-12-08", aujourdhui })?.code
    ).toBe("date_peremption_passee");
    expect(
      exigerDatePeremption({ perissable: true, peremption: "2026-12-09", aujourdhui })
    ).toBeNull();
  });
});

describe("renseigner les dates", () => {
  it("borne la datation à la part sans date, au millième", () => {
    const lignes = [
      { peremption: "2027-01-01", quantite: 2.5 },
      { peremption: "2026-11-01", quantite: 0.5 },
    ];
    expect(verifierDatation(lignes, 3)).toBeNull();
    expect(verifierDatation(lignes, 2.999)).not.toBeNull();
  });

  it("refuse une ligne sans date ou sans quantité", () => {
    expect(verifierDatation([], 3)).not.toBeNull();
    expect(verifierDatation([{ peremption: null, quantite: 1 }], 3)).not.toBeNull();
    expect(verifierDatation([{ peremption: "2027-01-01", quantite: 0 }], 3)).not.toBeNull();
  });
});
