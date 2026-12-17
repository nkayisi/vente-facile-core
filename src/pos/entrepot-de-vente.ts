/**
 * Quel dépôt une vente sort, maintenant que plus aucune caisse ne le dit.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ L'ENTREPÔT ÉTAIT DÉRIVÉ D'UNE SESSION ; IL DEVIENT UN CHOIX.            │
 * │                                                                          │
 * │ Une vente savait quel stock sortir parce qu'elle naissait sur un         │
 * │ comptoir, et qu'un comptoir appartient à un dépôt. Vendre ne demande     │
 * │ plus rien : le dépôt vient donc du VENDEUR, parmi ceux où il peut agir.  │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * ⚠ ENTRE PLUSIEURS DÉPÔTS, ON NE DEVINE RIEN - PAS MÊME LE PRINCIPAL.
 *   C'est la seule divergence avec `entrepotParDefaut` d'une DÉPENSE, et elle
 *   est voulue : une charge d'établissement se rattache raisonnablement au
 *   dépôt principal, alors qu'une vente SORT DU STOCK à chaque encaissement.
 *   Se tromper de dépôt ne se voit qu'à l'inventaire suivant, où le manquant
 *   passe pour un vol. On demande, une fois, et on retient la réponse.
 *
 * ⚠ UN CHOIX UNIQUE N'EST PAS UN CHOIX : affecté à un seul dépôt, le vendeur
 *   n'a rien à dire, et aucun sélecteur ne paraît.
 *
 * ⚠ LE CHOIX RETENU EST VÉRIFIÉ À CHAQUE OUVERTURE : il vit par appareil, donc
 *   il survit à un changement d'affectation. Le rendre sans le croiser avec les
 *   dépôts d'action ferait vendre depuis un dépôt que le serveur refusera,
 *   après le ticket.
 *
 * ⚠ LA CLÉ DE STOCKAGE NE VIT PAS ICI, et c'est la seule chose qui ne descend
 *   pas : le back-office retient le choix dans `localStorage` sous une clé
 *   PAR ÉTABLISSEMENT, le terminal dans `local_settings` sous `pos.entrepot`.
 *   Deux mécanismes, deux portées, et aucune raison de les unifier - ce qui
 *   doit être commun, c'est la DÉCISION, pas l'endroit où on la range.
 *
 * ⚠ ET SUR LE TERMINAL, CETTE CLÉ N'ENTRE PAS DANS `CLES_CONSERVEES` de la
 *   purge de déconnexion : c'est un choix de COMPTE (quel dépôt je sers), pas
 *   un réglage d'appareil comme l'imprimante ou le thème.
 *
 * Module PUR, lu par les DEUX surfaces : la règle vivait en deux copies, l'une
 * au back-office et l'autre sur le terminal, chacune disant que sa place était
 * ici. Elle y est.
 */

/**
 * Un dépôt qu'on peut servir : seul son identifiant décide, et c'est voulu.
 *
 * ⚠ LE TYPE EST GÉNÉRIQUE PARCE QUE LES DEUX SURFACES NOMMENT LEUR DÉPÔT
 *   AUTREMENT : `{id, name}` au back-office, `{id, nom}` sur le terminal.
 *   Imposer une forme obligerait l'une des deux à recopier sa liste avant
 *   chaque appel, et une recopie est un endroit où un identifiant se perd.
 */
export interface DepotIdentifiable {
  id: string;
}

/**
 * Le dépôt à servir, ou `null` quand il faut demander.
 *
 * `retenu` est ce que l'appareil a mémorisé ; il n'est honoré que s'il est
 * encore un dépôt d'action.
 */
export function depotAServir<T extends DepotIdentifiable>(
  actionnables: readonly T[],
  retenu: string | null | undefined
): T | null {
  if (actionnables.length === 0) return null;
  const memorise = retenu ? actionnables.find((d) => d.id === retenu) : undefined;
  if (memorise) return memorise;
  return actionnables.length === 1 ? actionnables[0] : null;
}

/** Le sélecteur ne paraît que s'il y a réellement un choix à faire. */
export function choixOffert(actionnables: readonly DepotIdentifiable[]): boolean {
  return actionnables.length > 1;
}

export type MotifComptoirFerme = "aucun-entrepot" | "entrepot-a-choisir";

/**
 * Pourquoi le comptoir ne peut pas s'ouvrir, ou `null`.
 *
 * ⚠ LES DEUX CAS NE SE DISENT PAS DE LA MÊME FAÇON : sans aucune affectation,
 *   le vendeur ne peut rien y faire et doit s'adresser à son gérant ; avec
 *   plusieurs dépôts et aucun choix, il lui suffit d'en choisir un. Les
 *   confondre ferait chercher un réglage à celui qui n'a qu'un geste à faire.
 */
export function motifComptoirFerme(
  actionnables: readonly DepotIdentifiable[],
  depot: DepotIdentifiable | null
): MotifComptoirFerme | null {
  if (actionnables.length === 0) return "aucun-entrepot";
  return depot ? null : "entrepot-a-choisir";
}

export const PHRASES_COMPTOIR_FERME: Record<MotifComptoirFerme, string> = {
  "aucun-entrepot":
    "Aucun entrepôt ne vous est affecté : demandez à votre gérant de vous en affecter un pour pouvoir vendre.",
  "entrepot-a-choisir": "Choisissez l'entrepôt que vous servez pour commencer à vendre.",
};
