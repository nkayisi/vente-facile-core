/**
 * L'assortiment d'un entrepôt : où un article est DISPONIBLE.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ UN ARTICLE N'EST DISPONIBLE QUE LÀ OÙ ON L'A RENDU DISPONIBLE.          │
 * │                                                                          │
 * │ Avec ou sans stock. Toute liste d'articles est celle d'un entrepôt, et  │
 * │ un article absent de l'entrepôt de la caisse ne s'y vend pas. C'est la  │
 * │ règle du serveur (`apps/inventory/assortiment.py`) ; ce module porte ce │
 * │ que les deux surfaces doivent dire et cocher À L'IDENTIQUE : les        │
 * │ entrepôts proposés, ceux cochés au départ, « Tout sélectionner », et    │
 * │ les phrases des refus.                                                   │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * ⚠ CRÉER UN ARTICLE N'EXIGE PAS LE DROIT DE GÉRER L'ASSORTIMENT. Qui crée un
 * article le place dans ses entrepôts d'action (au moins un) : sans cela, il
 * créerait un article qui n'apparaît sur aucun de ses écrans. Le droit
 * `products.manage_availability` ouvre les gestes QUI SUIVENT : rendre
 * disponible ailleurs, retirer, copier un assortiment.
 */
import { entrepotsActionnables, type EntrepotDuMembre, type MembrePerimetre } from './perimetre';

/** Le droit de gérer l'assortiment, borné aux entrepôts d'action du membre. */
export const PERMISSION_GERER_ASSORTIMENT = 'products.manage_availability';

/** La phrase du comptoir pour un article qui existe ailleurs. Jamais de bouton à côté. */
export const PAS_DISPONIBLE_ICI = "Cet article n'est pas disponible dans cet entrepôt.";

/** Le refus d'un formulaire qui ne coche aucun entrepôt. */
export const AUCUN_ENTREPOT_CHOISI = 'Choisissez au moins un entrepôt.';

/** Le membre a-t-il le droit de gérer l'assortiment ? */
export function peutGererAssortiment(permissions: Iterable<string> | null | undefined): boolean {
  if (!permissions) return false;
  for (const p of permissions) if (p === PERMISSION_GERER_ASSORTIMENT) return true;
  return false;
}

/**
 * Les entrepôts où le membre peut placer un article : ses entrepôts d'ACTION,
 * actifs (tous les actifs pour le propriétaire). C'est la liste du champ
 * « Entrepôts » d'une création et celle que « Tout sélectionner » coche.
 */
export function entrepotsGerables<T extends EntrepotDuMembre>(
  m: MembrePerimetre,
  tous: readonly T[]
): T[] {
  return entrepotsActionnables(m, tous);
}

/**
 * Les entrepôts cochés à l'ouverture du formulaire.
 *
 * - RIEN par défaut : un article ne se place pas d'office partout ;
 * - l'entrepôt du CONTEXTE (une caisse, une feuille d'appro…) s'il est gérable ;
 * - le seul entrepôt gérable, s'il n'y en a qu'un : un choix unique n'est pas un
 *   choix.
 */
export function cochesInitiales(
  gerables: readonly { id: string }[],
  contexte?: string | null
): string[] {
  if (contexte && gerables.some((e) => e.id === contexte)) return [contexte];
  if (gerables.length === 1) return [gerables[0].id];
  return [];
}

/** Tous les gérables sont-ils cochés ? Faux sur une liste vide. */
export function toutCoche(
  gerables: readonly { id: string }[],
  coches: readonly string[]
): boolean {
  if (gerables.length === 0) return false;
  const pris = new Set(coches);
  return gerables.every((e) => pris.has(e.id));
}

/** « Tout sélectionner » : coche tout, ou décoche tout si tout l'était déjà. */
export function basculerTout(
  gerables: readonly { id: string }[],
  coches: readonly string[]
): string[] {
  return toutCoche(gerables, coches) ? [] : gerables.map((e) => e.id);
}

/** Coche ou décoche un entrepôt, dans l'ordre de la liste. */
export function basculerEntrepot(
  gerables: readonly { id: string }[],
  coches: readonly string[],
  id: string
): string[] {
  const pris = new Set(coches);
  if (pris.has(id)) pris.delete(id);
  else pris.add(id);
  return gerables.filter((e) => pris.has(e.id)).map((e) => e.id);
}

/** Le libellé de la case « Tout sélectionner », qui dit ce qu'elle fera. */
export function libelleToutSelectionner(
  gerables: readonly { id: string }[],
  coches: readonly string[]
): string {
  return toutCoche(gerables, coches) ? 'Tout désélectionner' : 'Tout sélectionner';
}

/**
 * Le membre peut-il rendre un article disponible DANS CET entrepôt ?
 *
 * Le droit, et un entrepôt d'action actif. Le bouton « Rendre disponible ici »
 * ne s'affiche qu'à cette condition, et JAMAIS au comptoir.
 */
export function peutGererIci(
  m: MembrePerimetre | null | undefined,
  permissions: Iterable<string> | null | undefined,
  entrepot: { id: string; is_active?: boolean } | null | undefined
): boolean {
  if (!m || !entrepot || !peutGererAssortiment(permissions)) return false;
  return entrepotsActionnables(m, [entrepot]).length === 1;
}

/**
 * Proposer de créer l'article cherché ? Seulement si RIEN ne correspond, ni ici
 * ni ailleurs : un article qui existe ailleurs se rend disponible, il ne se
 * recrée pas (un doublon partage son code-barres, et ses ventes se perdent
 * entre deux fiches).
 */
export function proposerCreation(resultat: {
  trouves: number;
  ailleurs?: number | null;
}): boolean {
  return resultat.trouves === 0 && (resultat.ailleurs ?? 0) === 0;
}

/** La phrase d'un article non disponible dans un entrepôt nommé. */
export function motifIndisponible(nomArticle: string, nomEntrepot?: string | null): string {
  const lieu = nomEntrepot ? `l'entrepôt « ${nomEntrepot} »` : 'cet entrepôt';
  return `« ${nomArticle} » n'est pas disponible dans ${lieu}.`;
}
