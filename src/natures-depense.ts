/**
 * La NATURE d'une catégorie de dépense : ce qui décide si elle réduit le bénéfice.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ SEULE UNE CHARGE RÉDUIT LE BÉNÉFICE NET.                                 │
 * │                                                                          │
 * │ Les marchands saisissent en dépense l'achat de la marchandise qu'ils     │
 * │ revendent (son coût est DÉJÀ dans le coût des articles vendus), l'argent │
 * │ que le propriétaire prend pour lui, et un équipement. Aucun des trois    │
 * │ n'est une perte de la boutique : seule la charge (loyer, salaires,       │
 * │ électricité) réduit le bénéfice net, au jour où elle est payée.          │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * Les valeurs sont celles de la colonne du serveur
 * (`apps/cashbook/natures.py`) ; le back-office vérifie qu'elles s'accordent.
 */

export type NatureDepense =
  | "charge"
  | "goods_purchase"
  | "owner_withdrawal"
  | "equipment";

export const NATURE_CHARGE: NatureDepense = "charge";

/** Dans l'ordre d'affichage : la charge d'abord, c'est le cas ordinaire. */
export const NATURES_DEPENSE: ReadonlyArray<{
  valeur: NatureDepense;
  libelle: string;
  /** Ce que la nature fait au bénéfice, dit au moment de choisir. */
  effet: string;
}> = [
  {
    valeur: "charge",
    libelle: "Charge",
    effet: "Déduite du bénéfice net le jour où elle est payée.",
  },
  {
    valeur: "goods_purchase",
    libelle: "Achat de marchandises",
    effet:
      "Ne réduit pas le bénéfice : le coût de la marchandise est compté quand elle se vend.",
  },
  {
    valeur: "owner_withdrawal",
    libelle: "Retrait du propriétaire",
    effet:
      "L'argent sort de la caisse, mais ce n'est pas une perte de la boutique : le bénéfice ne bouge pas.",
  },
  {
    valeur: "equipment",
    libelle: "Équipement",
    effet: "Un investissement : il ne réduit pas le bénéfice du mois.",
  },
];

const PAR_VALEUR = new Map(NATURES_DEPENSE.map((n) => [n.valeur, n]));

/** La nature lue d'une réponse, ou null si la valeur est inconnue. */
export function lireNature(valeur: unknown): NatureDepense | null {
  return typeof valeur === "string" && PAR_VALEUR.has(valeur as NatureDepense)
    ? (valeur as NatureDepense)
    : null;
}

/**
 * ⚠ Une nature ABSENTE vaut charge : c'est le défaut de la colonne, et ce que
 * le serveur compte. Un serveur antérieur ne la rend pas du tout.
 */
export function estUneCharge(nature: NatureDepense | null | undefined): boolean {
  return (lireNature(nature) ?? NATURE_CHARGE) === NATURE_CHARGE;
}

export function libelleNature(nature: NatureDepense | null | undefined): string {
  return PAR_VALEUR.get(lireNature(nature) ?? NATURE_CHARGE)!.libelle;
}

export function effetDeLaNature(nature: NatureDepense | null | undefined): string {
  return PAR_VALEUR.get(lireNature(nature) ?? NATURE_CHARGE)!.effet;
}

/**
 * Le corps d'une modification de catégorie ne porte la nature QUE si elle a
 * changé.
 *
 * ⚠ C'est une écriture explicite de la nature qui tranche la proposition du
 * serveur (`nature_proposee`) : renvoyer la nature inchangée à chaque
 * renommage effacerait une question que le propriétaire n'a pas tranchée.
 */
export function natureAEnvoyer(
  avant: NatureDepense | null | undefined,
  apres: NatureDepense | null | undefined,
): NatureDepense | undefined {
  const a = lireNature(avant) ?? NATURE_CHARGE;
  const b = lireNature(apres);
  return b !== null && b !== a ? b : undefined;
}
