/**
 * Le comptage de caisse : ce qui remplace la clôture Z.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ COMPTER N'EST PLUS FERMER.                                               │
 * │                                                                          │
 * │ Le Z fermait une session : on ne pouvait compter qu'en cessant de        │
 * │ vendre, et seulement si l'on avait ouvert une caisse le matin. Un        │
 * │ comptage est désormais un geste autonome et daté, qu'on fait quand on    │
 * │ veut et autant de fois qu'on veut. Il n'ouvre ni ne ferme rien.          │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * ⚠ IL N'ÉCRIT RIEN EN CAISSE DE LUI-MÊME. Constater un écart et l'inscrire
 *   sont deux gestes, le second confirmé et motivé : aligner la trésorerie sur
 *   un comptage fait à la légère réécrirait le bilan sans que le marchand
 *   puisse s'y opposer.
 *
 * Les trois surfaces lisent ce module : le serveur pour refuser, les deux
 * clients pour fermer leur bouton et nommer le motif. Un seuil ou une phrase
 * écrits trois fois feraient constater trois écarts différents sur un même
 * tiroir.
 */

import { MONEY_EPS } from "./currency";

/** Ce qu'une personne a compté dans une devise, face à ce que le livre annonce. */
export interface LigneComptage {
  currency: string;
  /** Le solde du livre de caisse pour cette devise, calculé par le serveur. */
  expected: number;
  /** Ce qu'il y a dans le tiroir. `null` tant que rien n'est saisi. */
  counted: number | null;
}

/** Une devise comptée, avec son écart jugé. */
export interface EcartDeComptage extends LigneComptage {
  /**
   * `counted - expected`, arrondi aux décimales PHYSIQUES de la devise.
   *
   * ⚠ L'arrondi n'est pas cosmétique : c'est ce montant qui s'inscrira en
   *   caisse si le marchand le demande, et un mouvement de 0,004 $ n'existe
   *   pas. `null` tant que la devise n'est pas comptée.
   */
  difference: number | null;
  /** Vrai dès que l'écart est un vrai écart, et non du bruit flottant. */
  significatif: boolean;
}

/**
 * Les décimales physiques d'une devise : le CDF en a zéro, l'USD deux.
 *
 * C'est `decimalsOf` de `CurrencyTable` et de `MoneyHelpers`, que les trois
 * surfaces ont déjà sous la main. Le module ne construit pas sa propre table :
 * une seconde source de décimales ferait arrondir deux fois différemment.
 */
export type Decimales = (code: string) => number;

/**
 * Arrondi à la plus petite unité physique de la devise.
 *
 * ⚠ LE ZÉRO NÉGATIF EST RAMENÉ À ZÉRO, ET CE N'EST PAS UNE COQUETTERIE.
 *   `Math.round(-0.4)` rend `-0`, que `toFixed(2)` écrit « -0.00 » : un tiroir
 *   JUSTE sortirait sur le papier du marchand avec un manquant de zéro. C'est
 *   le défaut « Sorties -0 $ » que le bilan de caisse a déjà dû corriger, et
 *   il naît ici, au seul endroit qui fabrique la différence.
 */
function arrondir(montant: number, decimales: number): number {
  const facteur = 10 ** decimales;
  const arrondi = Math.round(montant * facteur) / facteur;
  return arrondi === 0 ? 0 : arrondi;
}

/** Juge une devise : son écart, et s'il compte. */
export function ecartDeComptage(
  ligne: LigneComptage,
  decimales: Decimales
): EcartDeComptage {
  if (ligne.counted === null || !Number.isFinite(ligne.counted)) {
    return { ...ligne, counted: null, difference: null, significatif: false };
  }
  const difference = arrondir(
    ligne.counted - ligne.expected,
    decimales(ligne.currency)
  );
  return {
    ...ligne,
    difference,
    // Déjà arrondie à l'unité physique, la différence est un multiple exact de
    // celle-ci : `MONEY_EPS` n'absorbe donc que le bruit flottant résiduel, et
    // c'est la tolérance que le comptoir oppose déjà au même couple de
    // montants. Un seuil écrit ici en dur s'en écarterait un jour.
    significatif: Math.abs(difference) > MONEY_EPS,
  };
}

/** Juge chaque devise d'un comptage. */
export function ecartsDuComptage(
  lignes: readonly LigneComptage[],
  decimales: Decimales
): EcartDeComptage[] {
  return lignes.map((l) => ecartDeComptage(l, decimales));
}

/** Les devises dont l'écart appelle une explication. */
export function devisesEnEcart(ecarts: readonly EcartDeComptage[]): string[] {
  return ecarts.filter((e) => e.significatif).map((e) => e.currency);
}

/**
 * Une note est obligatoire dès qu'UNE devise présente un écart.
 *
 * La règle du Z, reprise telle quelle : un tiroir qui ne tombe pas juste est un
 * fait qui se constate par écrit, sans quoi personne ne saura demain pourquoi
 * il manquait de l'argent.
 */
export function noteRequise(ecarts: readonly EcartDeComptage[]): boolean {
  return ecarts.some((e) => e.significatif);
}

/** La phrase du serveur, mot pour mot : le marchand lit déjà celle-là. */
export const NOTE_REQUISE =
  "Une note explicative est obligatoire lorsque le comptage diffère du solde attendu.";

/** Rien à enregistrer tant qu'aucune devise n'est comptée. */
export const AUCUN_COMPTAGE =
  "Comptez au moins une devise avant d'enregistrer.";

/**
 * Ce qui retient l'enregistrement, ou `null` quand rien ne le retient.
 *
 * ⚠ UNE DEVISE NON COMPTÉE N'EST PAS UN REFUS, et c'est délibéré : un tiroir
 *   peut ne contenir que des francs un jour où personne n'a payé en dollars.
 *   Exiger les deux ferait saisir un zéro qui AFFIRME un tiroir vide, alors
 *   qu'on ne l'a pas regardé. Ce qu'on refuse, c'est un comptage qui ne
 *   compte rien.
 */
export function motifDeRefus(
  ecarts: readonly EcartDeComptage[],
  note: string
): string | null {
  if (!ecarts.some((e) => e.counted !== null)) return AUCUN_COMPTAGE;
  if (noteRequise(ecarts) && note.trim() === "") return NOTE_REQUISE;
  return null;
}

/**
 * Les entrepôts sur lesquels porte un comptage.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ CHACUN COMPTE CE QU'IL A FAIT ENTRER, DANS LE DÉPÔT QU'IL SERT.         │
 * │                                                                          │
 * │ L'attendu se lit sur les mouvements dont la personne est l'AUTEUR, et    │
 * │ seulement dans ses entrepôts. Affectée à un seul dépôt, elle n'a rien à  │
 * │ choisir ; affectée à plusieurs, elle désigne celui qu'elle compte, ou    │
 * │ les compte tous à la fois.                                              │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * ⚠ UN CHOIX HORS DE SES ENTREPÔTS EST ÉCARTÉ, jamais honoré : un identifiant
 *   resté dans l'état d'un écran après un changement d'affectation ferait
 *   sinon compter sur un dépôt qu'on ne sert plus, et l'écart porterait sur
 *   l'argent de quelqu'un d'autre.
 */
export function entrepotsDuComptage(
  affectes: readonly string[],
  choisi?: string | null
): string[] {
  if (choisi && affectes.includes(choisi)) return [choisi];
  return [...affectes];
}

/** Y a-t-il un choix à offrir ? Un dépôt unique n'en est pas un. */
export function choixDentrepotOffert(affectes: readonly string[]): boolean {
  return affectes.length > 1;
}
