/**
 * Les dates de péremption, lues pareil sur le back-office et sur le terminal.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ AUCUN `Date` ICI, ET C'EST TOUT L'INTÉRÊT DU MODULE.                    │
 * │                                                                          │
 * │ Une date de péremption est un JOUR (« 2026-12-31 »), jamais un instant. │
 * │ `new Date("2026-12-31")` la lit à minuit UTC : à l'ouest de Greenwich,  │
 * │ elle devient la VEILLE, et un lot y serait annoncé périmé un jour trop  │
 * │ tôt. Tout se fait ici sur des chaînes ISO et sur un compte de jours      │
 * │ entier, sans fuseau. L'appelant fournit « aujourd'hui » au jour LOCAL    │
 * │ du marchand.                                                             │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * Les valeurs d'état sont CELLES DU SERVEUR (`StockBatchSerializer.etat`,
 * `?etat=`) : `perime`, `bientot`, `ok`, `sans_date`. Un lot daté d'AUJOURD'HUI
 * n'est pas périmé : il l'est le lendemain.
 */

/** « Prévenir N jours avant », quand l'établissement n'a rien réglé. */
export const FENETRE_PAR_DEFAUT = 30;

export type EtatPeremption = "perime" | "bientot" | "ok" | "sans_date";

export const ETATS_PEREMPTION: readonly EtatPeremption[] = [
  "perime",
  "bientot",
  "ok",
  "sans_date",
];

export const LIBELLES_ETAT_PEREMPTION: Readonly<Record<EtatPeremption, string>> = {
  perime: "Périmé",
  bientot: "Bientôt périmé",
  ok: "En date",
  sans_date: "Sans date",
};

const ISO = /^(\d{4})-(\d{2})-(\d{2})/;

/** Les trois composantes d'un jour ISO, ou `null` s'il ne se lit pas. */
function composantes(iso: string | null | undefined): [number, number, number] | null {
  if (!iso) return null;
  const m = ISO.exec(iso);
  if (!m) return null;
  const annee = Number(m[1]);
  const mois = Number(m[2]);
  const jour = Number(m[3]);
  if (mois < 1 || mois > 12 || jour < 1 || jour > 31) return null;
  return [annee, mois, jour];
}

/**
 * Le rang d'un jour civil (jours depuis le 1970-01-01), en arithmétique
 * entière : l'algorithme « days from civil » de Howard Hinnant.
 */
export function rangDuJour(iso: string): number | null {
  const c = composantes(iso);
  if (!c) return null;
  const [a, m, j] = c;
  const y = m <= 2 ? a - 1 : a;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + j - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}

/** Jours qui séparent `aujourdhui` de la péremption (négatif : déjà passée). */
export function joursRestants(peremption: string, aujourdhui: string): number | null {
  const fin = rangDuJour(peremption);
  const debut = rangDuJour(aujourdhui);
  if (fin === null || debut === null) return null;
  return fin - debut;
}

/** L'état d'un lot, au jour du marchand et à la fenêtre de l'établissement. */
export function etatPeremption(
  peremption: string | null | undefined,
  aujourdhui: string,
  jours: number = FENETRE_PAR_DEFAUT
): EtatPeremption {
  if (!peremption) return "sans_date";
  const reste = joursRestants(peremption, aujourdhui);
  if (reste === null) return "sans_date";
  if (reste < 0) return "perime";
  if (reste <= jours) return "bientot";
  return "ok";
}

/** « 31/12/2026 », lu depuis la chaîne ISO, sans passer par une heure. */
export function dateFrDuJour(iso: string | null | undefined): string {
  const c = composantes(iso);
  if (!c) return "";
  const [a, m, j] = c;
  return `${String(j).padStart(2, "0")}/${String(m).padStart(2, "0")}/${a}`;
}

/** « expire dans 12 jours », « périmé depuis hier »... */
export function phraseJoursRestants(reste: number): string {
  if (reste === 0) return "expire aujourd'hui";
  if (reste === 1) return "expire demain";
  if (reste > 1) return `expire dans ${reste} jours`;
  if (reste === -1) return "périmé depuis hier";
  return `périmé depuis ${-reste} jours`;
}

export const MESSAGE_DATE_REQUISE =
  "Cet article est périssable : indiquez sa date de péremption.";
export const MESSAGE_DATE_PASSEE =
  "Cette date de péremption est déjà passée : une marchandise périmée ne s'entre pas en stock.";

export interface RefusDeDate {
  code: "date_peremption_requise" | "date_peremption_passee";
  message: string;
}

/**
 * La règle d'ENTRÉE, miroir de `peremption.refus_de_date` du serveur : un
 * article périssable exige sa date, jamais antérieure au jour de l'acte.
 *
 * ⚠ Elle ne vaut que pour une entrée. Renseigner les dates d'une marchandise
 * déjà en rayon ou corriger un lot accepte une date passée : on constate.
 */
export function exigerDatePeremption(options: {
  perissable: boolean;
  peremption: string | null | undefined;
  aujourdhui: string;
}): RefusDeDate | null {
  const { perissable, peremption, aujourdhui } = options;
  if (perissable && !peremption) {
    return { code: "date_peremption_requise", message: MESSAGE_DATE_REQUISE };
  }
  if (peremption) {
    const reste = joursRestants(peremption, aujourdhui);
    if (reste !== null && reste < 0) {
      return { code: "date_peremption_passee", message: MESSAGE_DATE_PASSEE };
    }
  }
  return null;
}

export interface LigneDatation {
  peremption: string | null | undefined;
  quantite: number;
}

/**
 * « Renseigner les dates » : chaque ligne porte une date et une quantité
 * positive, et le tout ne dépasse pas la part sans date. Rend la phrase du
 * premier refus, ou `null`.
 */
export function verifierDatation(lignes: LigneDatation[], sansDate: number): string | null {
  if (lignes.length === 0) return "Indiquez au moins une date.";
  for (const ligne of lignes) {
    if (!composantes(ligne.peremption ?? null)) return "Chaque ligne doit porter une date.";
    if (!(ligne.quantite > 0)) return "Chaque ligne doit porter une quantité.";
  }
  const total = lignes.reduce((s, l) => s + l.quantite, 0);
  // Comparaison au millième : les quantités en ont trois.
  if (Math.round(total * 1000) > Math.round(sansDate * 1000)) {
    return "La quantité datée dépasse la marchandise sans date.";
  }
  return null;
}
