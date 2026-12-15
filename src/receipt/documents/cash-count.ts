/**
 * Ticket de comptage de caisse : ce qu'on remet après avoir compté le tiroir.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ IL REMPLACE LE Z, ET IL N'EN EST PAS UN.                                 │
 * │                                                                          │
 * │ Le Z arrêtait une session : il portait un fond d'ouverture, une heure    │
 * │ d'ouverture, une heure de fermeture et les ventes de la session. Un      │
 * │ comptage n'ouvre ni ne ferme rien : il dit, à un instant, ce que le      │
 * │ livre annonce et ce que le compteur a trouvé. Ces quatre lignes          │
 * │ disparaissent donc, et il ne reste que l'écart - qui est tout l'objet.   │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * ⚠ LE PÉRIMÈTRE EST SUR LE PAPIER, ET IL DOIT Y ÊTRE. Le comptage porte sur
 *   les mouvements dont le compteur est l'AUTEUR, dans les dépôts qu'il sert :
 *   deux vendeurs d'un même tiroir rendent donc deux papiers aux chiffres
 *   différents, et sans la mention du périmètre ils se liraient comme une
 *   contradiction. C'est aussi ce qui permet de rapprocher ce ticket du livre
 *   de caisse, qui lui donne la vue d'ensemble du dépôt.
 */

import { compact, type Block, type KvRow } from "../blocks";
import { footerBlocks, orgHeaderBlocks, type ReceiptChrome } from "../identity";
import { formatMoney } from "../money";
import { identityBlocks, infoBlocks, type BaseDocumentData } from "./common";

/**
 * Une ligne par devise. Jamais de total inter-devises : additionner des francs
 * et des dollars dans un scalaire est la faute que le projet a corrigée
 * partout ailleurs, et un ticket de caisse est le pire endroit pour la refaire.
 */
export interface CashCountCurrencyLine {
  currency: string;
  /** Ce que le livre de caisse annonce pour le périmètre compté. */
  expected: number;
  /** Ce qui a été trouvé dans le tiroir. `null` : devise non comptée. */
  counted: number | null;
  /** `counted - expected`, déjà arrondi par `ecartDeComptage`. */
  difference: number | null;
}

export interface CashCountReceiptData extends BaseDocumentData {
  kind: "cash_count";
  chrome: ReceiptChrome;
  /**
   * Les dépôts comptés, NOMMÉS.
   *
   * ⚠ Jamais une liste vide muette : un comptage sans dépôt porte sur les
   *   mouvements d'établissement de son auteur, et le papier doit le dire
   *   plutôt que de laisser croire à un oubli.
   */
  warehouseNames: string[];
  /** Encaissements par moyen de paiement, déjà libellés avec leur devise. */
  paymentsSummary?: { method: string; total: string }[];
  balances: CashCountCurrencyLine[];
  /** La note : obligatoire dès qu'une devise présente un écart. */
  notes?: string;
}

export function buildCashCountReceipt(data: CashCountReceiptData): Block[] {
  const money = (amount: number, currency: string) =>
    formatMoney(amount, currency, data.currencyOverrides);

  const depots = data.warehouseNames;
  const info = compact<KvRow>([
    depots.length === 1 && { label: "Dépôt", value: depots[0] },
    depots.length > 1 && { label: "Dépôts", value: depots.join(", ") },
    depots.length === 0 && { label: "Dépôt", value: "hors dépôt" },
  ]);

  const paiements = data.paymentsSummary ?? [];

  const currencyBlocks = data.balances.flatMap((line): Block[] => {
    const rows = compact<KvRow>([
      { label: "Attendu en caisse", value: money(line.expected, line.currency) },
      line.counted !== null && {
        label: "Compté",
        value: money(line.counted, line.currency),
        strong: true,
      },
      // ⚠ NON COMPTÉE N'EST PAS COMPTÉE À ZÉRO. Un tiroir peut n'avoir reçu
      //   que des francs un jour où personne n'a payé en dollars : écrire
      //   « Compté 0,00 $ » affirmerait qu'on a regardé et trouvé vide.
      line.counted === null && { label: "Compté", value: "non compté" },
      line.difference !== null &&
        line.difference !== 0 && {
          label: line.difference < 0 ? "Manquant" : "Excédent",
          value: money(Math.abs(line.difference), line.currency),
          strong: true,
        },
      // Un écart nul ne mérite pas une ligne « Excédent 0,00 » : on le dit en
      // clair, c'est justement la bonne nouvelle que le responsable cherche.
      line.difference === 0 && { label: "Écart", value: "aucun" },
    ]);

    return [
      { kind: "space", size: "sm" },
      { kind: "text", text: line.currency, role: "chip", align: "left" },
      { kind: "amounts", rows, role: "body" },
    ];
  });

  return compact<Block>([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks(data),
    ...infoBlocks(data, info, "Compté par"),

    paiements.length > 0 && { kind: "space", size: "sm" },
    paiements.length > 0 && {
      kind: "text",
      text: "Encaissements par moyen",
      role: "label",
      align: "left",
    },
    paiements.length > 0 && {
      kind: "amounts",
      rows: paiements.map((p) => ({ label: p.method, value: p.total })),
      role: "body",
    },

    { kind: "space", size: "sm" },
    { kind: "rule", weight: "light" },
    { kind: "text", text: "Comptage par devise", role: "label", align: "left" },
    ...currencyBlocks,

    data.notes && { kind: "space", size: "sm" },
    data.notes && { kind: "rule", weight: "light" },
    data.notes && {
      kind: "text",
      text: "Explication de l'écart",
      role: "label",
      align: "left",
    },
    data.notes && {
      kind: "text",
      text: data.notes,
      role: "body",
      align: "left",
    },

    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Compté par", role: "legal", align: "left" },
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Responsable", role: "legal", align: "left" },

    ...footerBlocks({ org: data.chrome.org }, [
      "Constat de caisse, à conserver.",
      "Il n'ouvre ni ne ferme aucune caisse.",
    ]),
  ]);
}
