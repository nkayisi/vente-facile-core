/**
 * Identification des documents.
 *
 * Le défaut central du ticket précédent : le reçu de vente n'avait AUCUN titre
 * (après l'en-tête, il attaquait directement « Recu: <ref> »), tandis que le
 * reçu de règlement affichait « REÇU DE PAIEMENT » en 11 pt. Deux documents,
 * deux structures d'identification différentes, impossibles à distinguer d'un
 * coup d'œil dans une liasse.
 *
 * Chaque document porte désormais le même dispositif : un bandeau en vidéo
 * inversée sous l'en-tête, et un numéro préfixé par type.
 */

export type DocumentKind =
  | "sale"
  | "credit_sale"
  | "proforma"
  | "debt_payment"
  | "advance"
  | "adjustment"
  | "sale_return"
  | "cash_session"
  | "cash_count"
  | "expense"
  | "expense_request"
  | "day_report";

export interface DocumentIdentity {
  /** Texte du bandeau inversé. */
  band: string;
  /** Sous-titre sous le bandeau, en petit. */
  sub?: string;
  /** Préfixe attendu du numéro de document. */
  prefix: string;
  /** Libellé de la ligne qui porte le numéro. */
  numberLabel: string;
}

export const DOCUMENT_IDENTITIES: Record<DocumentKind, DocumentIdentity> = {
  sale: { band: "REÇU DE VENTE", prefix: "VT", numberLabel: "Reçu n°" },
  credit_sale: {
    band: "VENTE À CRÉDIT",
    sub: "Facture à régler",
    prefix: "VT",
    numberLabel: "Facture n°",
  },
  proforma: {
    band: "FACTURE PROFORMA",
    sub: "Sans valeur comptable, non fiscale",
    prefix: "PRO",
    numberLabel: "Proforma n°",
  },
  debt_payment: {
    band: "REÇU DE RÈGLEMENT",
    prefix: "RGL",
    numberLabel: "Reçu n°",
  },
  advance: { band: "REÇU D'AVANCE", prefix: "AVC", numberLabel: "Reçu n°" },
  adjustment: {
    band: "AJUSTEMENT DE SOLDE",
    prefix: "AJU",
    numberLabel: "Pièce n°",
  },
  sale_return: { band: "BON DE RETOUR", prefix: "RET", numberLabel: "Bon n°" },
  /**
   * ⚠ LA CLÔTURE SURVIT AU RETRAIT DES CAISSES, ET SEULEMENT POUR ÊTRE RELUE.
   *   Aucun écran ne la produit plus : `cash_count` l'a remplacée. Mais les
   *   terminaux en service ont des Z dans leur `print_jobs`, et une
   *   réimpression repasse par `buildCashSessionReceipt` : retirer le genre
   *   maintenant rendrait inréimprimable un ticket déjà rangé, c'est-à-dire
   *   exactement ce qu'un caissier vient chercher quand il a perdu son
   *   papier. Elle part avec les tables, quand le parc est passé.
   */
  cash_session: {
    band: "CLÔTURE DE CAISSE (Z)",
    prefix: "CZ",
    numberLabel: "Ticket n°",
  },
  /**
   * Le comptage : un constat, pas une clôture.
   *
   * Son sous-titre ne dit pas ce qu'il n'est pas, il dit son PÉRIMÈTRE, qui
   * est la seule chose qu'un lecteur ne devinerait pas : ce papier ne couvre
   * pas le tiroir entier, mais ce que le compteur y a fait entrer. Deux
   * comptages du même tiroir par deux vendeurs ne se contredisent donc pas.
   */
  cash_count: {
    band: "COMPTAGE DE CAISSE",
    sub: "Constat sur les encaissements du compteur",
    prefix: "CPT",
    numberLabel: "Comptage n°",
  },
  expense: { band: "REÇU DE DÉPENSE", prefix: "DEP", numberLabel: "Reçu n°" },
  // Même numéro que le reçu qui suivra au paiement : c'est la même dépense,
  // vue avant et après la sortie d'argent.
  expense_request: {
    band: "DEMANDE DE DÉPENSE",
    sub: "Ne vaut pas justificatif de sortie de caisse",
    prefix: "DEP",
    numberLabel: "Demande n°",
  },
  /**
   * Lecture de contrôle de la journée : ni numéro, ni valeur probante. Le
   * terminal ne la range pas, elle se régénère depuis l'écran.
   */
  day_report: {
    band: "RAPPORT DE LA JOURNÉE",
    sub: "Lecture de contrôle, ne clôture aucune caisse",
    prefix: "",
    numberLabel: "",
  },
};

/** Mention portée par toute réimpression, pour la distinguer de l'original. */
export const DUPLICATE_CHIP = "DUPLICATA";
