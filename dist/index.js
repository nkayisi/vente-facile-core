import {
  SUPPORTED_CURRENCIES,
  getCurrencyByCode,
  getCurrencyName,
  getCurrencySymbol,
  receipt_exports
} from "./chunk-B4CWBW4V.js";
import {
  MAX_QUANTITY,
  MIN_QUANTITY,
  MONEY_EPS,
  NNBSP,
  QUANTITY_DECIMALS,
  QUANTITY_INTEGER_DIGITS,
  availableBase,
  availableSplit,
  convertirSaisie,
  createCurrencyTable,
  createMoneyHelpers,
  formatDate,
  formatDateFr,
  formatDateTime,
  formatDateTimeFr,
  formatDecimal,
  formatFixedFr,
  formatNumber,
  formatNumberFr,
  formatPackaged,
  formatPackagedDifference,
  formatPackagedSplit,
  formatPercent,
  formatPrice,
  formatPriceValue,
  formatQuantity,
  formatTimeFr,
  formatUnitQuantity,
  getDefaultCurrency,
  getPackaging,
  lireNombre,
  monthLong,
  monthShort,
  montrerConversion,
  pos_exports,
  r2,
  remainingChannels,
  roundQuantity,
  setDefaultCurrency,
  splitPackaged,
  toBaseQuantity,
  weekdayLong
} from "./chunk-MBYRXVCV.js";
import {
  pluralizeUnit
} from "./chunk-B5W4KJNN.js";
import "./chunk-PZ5AY32C.js";

// src/countries.ts
var SUPPORTED_COUNTRIES = [
  // Afrique centrale
  { value: "RDC", label: "R\xE9publique d\xE9mocratique du Congo", currencies: ["CDF", "USD"] },
  { value: "Cameroun", label: "Cameroun", currencies: ["XAF"] },
  { value: "Congo", label: "R\xE9publique du Congo", currencies: ["XAF"] },
  { value: "Gabon", label: "Gabon", currencies: ["XAF"] },
  { value: "Tchad", label: "Tchad", currencies: ["XAF"] },
  { value: "Centrafrique", label: "R\xE9publique centrafricaine", currencies: ["XAF"] },
  { value: "Guin\xE9e \xE9quatoriale", label: "Guin\xE9e \xE9quatoriale", currencies: ["XAF"] },
  // Afrique de l'Ouest (UEMOA)
  { value: "S\xE9n\xE9gal", label: "S\xE9n\xE9gal", currencies: ["XOF"] },
  { value: "C\xF4te d'Ivoire", label: "C\xF4te d'Ivoire", currencies: ["XOF"] },
  { value: "Mali", label: "Mali", currencies: ["XOF"] },
  { value: "Burkina Faso", label: "Burkina Faso", currencies: ["XOF"] },
  { value: "Niger", label: "Niger", currencies: ["XOF"] },
  { value: "B\xE9nin", label: "B\xE9nin", currencies: ["XOF"] },
  { value: "Togo", label: "Togo", currencies: ["XOF"] },
  { value: "Guin\xE9e-Bissau", label: "Guin\xE9e-Bissau", currencies: ["XOF"] },
  // Reste de l'Afrique
  { value: "Rwanda", label: "Rwanda", currencies: ["RWF"] },
  { value: "Ouganda", label: "Ouganda", currencies: ["UGX"] },
  { value: "Tanzanie", label: "Tanzanie", currencies: ["TZS"] },
  { value: "Kenya", label: "Kenya", currencies: ["KES"] },
  { value: "Nigeria", label: "Nigeria", currencies: ["NGN"] },
  { value: "Ghana", label: "Ghana", currencies: ["GHS"] },
  { value: "Afrique du Sud", label: "Afrique du Sud", currencies: ["ZAR"] },
  { value: "Maroc", label: "Maroc", currencies: ["MAD"] },
  { value: "\xC9gypte", label: "\xC9gypte", currencies: ["EGP"] },
  // Hors d'Afrique
  { value: "France", label: "France", currencies: ["EUR"] },
  { value: "Belgique", label: "Belgique", currencies: ["EUR"] },
  { value: "Luxembourg", label: "Luxembourg", currencies: ["EUR"] },
  { value: "Suisse", label: "Suisse", currencies: ["CHF"] },
  { value: "Royaume-Uni", label: "Royaume-Uni", currencies: ["GBP"] },
  { value: "\xC9tats-Unis", label: "\xC9tats-Unis", currencies: ["USD"] },
  { value: "Canada", label: "Canada", currencies: ["CAD"] },
  { value: "Australie", label: "Australie", currencies: ["AUD"] },
  { value: "Chine", label: "Chine", currencies: ["CNY"] },
  { value: "Japon", label: "Japon", currencies: ["JPY"] },
  { value: "Inde", label: "Inde", currencies: ["INR"] }
];
var DEFAULT_COUNTRY = "RDC";
function defaultCountryForCurrency(code) {
  const upper = code.trim().toUpperCase();
  return SUPPORTED_COUNTRIES.find((c) => c.currencies.includes(upper))?.value ?? DEFAULT_COUNTRY;
}
function getCountryByValue(value) {
  return SUPPORTED_COUNTRIES.find((c) => c.value === value);
}

// src/pricing.ts
function computeMargin(costPrice, sellingPrice) {
  const cost = Number(costPrice ?? 0);
  const selling = Number(sellingPrice ?? 0);
  if (!(selling > 0) || !(cost > 0)) return null;
  const profit = selling - cost;
  return {
    profit,
    rate: profit / selling * 100,
    isNonPositive: profit <= 0
  };
}
function retailEquivalent(packagePrice, factor) {
  const price = Number(packagePrice ?? 0);
  const perPackage = Number(factor ?? 0);
  if (!(price > 0) || perPackage < 2) return null;
  return Math.round(price / perPackage * 100) / 100;
}
function packageEquivalent(unitPrice, factor) {
  const price = Number(unitPrice ?? 0);
  const perPackage = Number(factor ?? 0);
  if (!(price > 0) || perPackage < 2) return null;
  return Math.round(price * perPackage * 100) / 100;
}
function blendedUnitCost({
  packageQuantity,
  packageCost,
  looseQuantity,
  looseCost,
  factor
}) {
  const packages = Number(packageQuantity ?? 0);
  const loose = Number(looseQuantity ?? 0);
  const perPackage = Number(factor ?? 0);
  let packagePrice = Number(packageCost ?? 0) || null;
  let loosePrice = Number(looseCost ?? 0) || null;
  if (packagePrice === null && loosePrice === null) return null;
  if (perPackage < 2) return loosePrice;
  if (packagePrice === null) packagePrice = packageEquivalent(loosePrice, perPackage);
  if (loosePrice === null) loosePrice = retailEquivalent(packagePrice, perPackage);
  const baseQuantity = packages * perPackage + loose;
  if (!(baseQuantity > 0)) return loosePrice;
  const total = packages * (packagePrice ?? 0) + loose * (loosePrice ?? 0);
  return Math.round(total / baseQuantity * 100) / 100;
}

// src/permissions.ts
var ROLE_LABELS = {
  owner: "Administrateur",
  manager: "G\xE9rant",
  stock_keeper: "Magasinier",
  cashier: "Caissier"
};
var ROLE_HIERARCHY = {
  owner: 4,
  manager: 3,
  stock_keeper: 2,
  cashier: 1
};
function hasPermission(userPermissions, permission) {
  if (!userPermissions) return false;
  return userPermissions.permissions.includes(permission);
}
function hasAnyPermission(userPermissions, permissions) {
  if (!userPermissions) return false;
  return permissions.some((p) => userPermissions.permissions.includes(p));
}
function hasAllPermissions(userPermissions, permissions) {
  if (!userPermissions) return false;
  return permissions.every((p) => userPermissions.permissions.includes(p));
}
function isRole(userPermissions, role) {
  if (!userPermissions) return false;
  return userPermissions.role === role;
}
function isAtLeastRole(userPermissions, role) {
  if (!userPermissions) return false;
  return (ROLE_HIERARCHY[userPermissions.role] || 0) >= (ROLE_HIERARCHY[role] || 0);
}
function canManageRole(userPermissions, targetRole) {
  if (!userPermissions) return false;
  return userPermissions.manageable_roles.some((r) => r.value === targetRole);
}

// src/perimetre.ts
var PERMISSION_VOIR_TOUT = "sales.view_all";
function membreDepuisPermissions(p) {
  return {
    role: p?.role ?? null,
    consulteTout: Boolean(p?.consult_all_warehouses),
    voitCollegues: Boolean(p?.permissions?.includes(PERMISSION_VOIR_TOUT)),
    affectes: p?.assigned_warehouses ?? []
  };
}
var actif = (e) => e.is_active !== false;
function litTousLesEntrepots(m) {
  return m.role === "owner" || m.consulteTout;
}
function estBorneParAuteur(m, nature) {
  if (m.role === null || m.role === "owner") return false;
  if (nature === "lecture" && m.consulteTout) return false;
  return !m.voitCollegues;
}
function entrepotsLisibles(m, tous) {
  if (litTousLesEntrepots(m)) return [...tous];
  const permis = new Set(m.affectes.map((e) => e.id));
  return tous.filter((e) => permis.has(e.id));
}
function entrepotsActionnables(m, tous) {
  if (m.role === "owner") return tous.filter(actif);
  const permis = new Set(m.affectes.filter(actif).map((e) => e.id));
  return tous.filter((e) => actif(e) && permis.has(e.id));
}
var LIBELLES_CASES_PERIMETRE = {
  voirTout: {
    titre: "Voir tout dans son entrep\xF4t",
    aide: "Par d\xE9faut, un caissier ne voit que ses propres donn\xE9es. Coch\xE9e, il peut afficher par le filtre le travail de ses coll\xE8gues (ventes, d\xE9penses, caisse, retours, devis), dans ses entrep\xF4ts seulement."
  },
  consulterTous: {
    titre: "Consulter tous les entrep\xF4ts",
    aide: "Par d\xE9faut, il voit ses entrep\xF4ts. Coch\xE9e, il peut afficher par le filtre les donn\xE9es d'un autre entrep\xF4t ou de tous, quel qu'en soit l'auteur. Il n'agit toujours que dans ses entrep\xF4ts."
  }
};
function caseVoirToutUtile(role) {
  return role === "cashier";
}
function caseConsulterTousUtile(role) {
  return Boolean(role) && role !== "owner";
}
var CHOIX_TOUS = "*";
function defautDuPerimetre(m) {
  if (m.role === null || m.role === "owner") {
    return { entrepots: null, auteurBorne: false };
  }
  return {
    entrepots: m.consulteTout ? m.affectes.map((e) => e.id) : null,
    auteurBorne: m.role === "cashier" || estBorneParAuteur(m, "lecture")
  };
}
function proposeTousLesEntrepots(m) {
  return m.role !== null && m.role !== "owner" && m.consulteTout;
}
function proposeTousLesUtilisateurs(m) {
  return defautDuPerimetre(m).auteurBorne && afficheFiltreUtilisateur(m);
}
function libelleDefautEntrepot(m) {
  return m.role === "owner" ? "Tous les entrep\xF4ts" : "Mes entrep\xF4ts";
}
function libelleDefautUtilisateur(m) {
  return defautDuPerimetre(m).auteurBorne ? "Moi uniquement" : "Tous les utilisateurs";
}
var LIBELLE_TOUS_ENTREPOTS = "Tous les entrep\xF4ts";
var LIBELLE_TOUS_UTILISATEURS = "Tous les utilisateurs";
function parametresDuChoix(choix) {
  const p = {};
  if (choix.entrepot === CHOIX_TOUS) p.all_warehouses = "1";
  else if (choix.entrepot) p.warehouse = choix.entrepot;
  if (choix.utilisateur === CHOIX_TOUS) p.all_users = "1";
  else if (choix.utilisateur) p.user = choix.utilisateur;
  return p;
}
function afficheFiltreEntrepot(m) {
  if (m.role === null) return false;
  if (litTousLesEntrepots(m)) return true;
  if (m.role === "cashier" && !m.voitCollegues) return false;
  return m.affectes.length >= 2;
}
function afficheFiltreUtilisateur(m) {
  return m.role !== null && !estBorneParAuteur(m, "lecture");
}
function afficheFiltresPerimetre(m) {
  return afficheFiltreEntrepot(m) || afficheFiltreUtilisateur(m);
}
var LIBELLES_VERROU_PERIMETRE = {
  "propres-donnees": "Vous ne voyez que vos propres donn\xE9es.",
  "un-seul-entrepot": "Vous n'avez acc\xE8s qu'\xE0 un seul entrep\xF4t.",
  "aucun-entrepot": "Aucun entrep\xF4t ne vous est assign\xE9. Demandez-en un au propri\xE9taire.",
  "entrepot-inactif": "Votre entrep\xF4t est d\xE9sactiv\xE9. Demandez au propri\xE9taire de vous en affecter un autre."
};
function verrouEntrepot(m, nombre, nature = "lecture") {
  if (m.role === null || m.role === "owner") return null;
  if (nature === "lecture" && m.consulteTout) return null;
  if (nombre === 0) {
    return nature === "action" && m.affectes.length > 0 ? "entrepot-inactif" : "aucun-entrepot";
  }
  if (nombre === 1) return "un-seul-entrepot";
  return null;
}
function verrouUtilisateur(m, nature = "lecture") {
  return estBorneParAuteur(m, nature) ? "propres-donnees" : null;
}
function choixEntrepotRecevable(choix, permis, ouvertATous) {
  if (!choix) return null;
  if (choix === CHOIX_TOUS) return ouvertATous ? CHOIX_TOUS : null;
  if (ouvertATous || permis.has(choix)) return choix;
  return null;
}

// src/due-date.ts
function today() {
  const now = /* @__PURE__ */ new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}
function parseDueDate(dueDate) {
  const [year, month, day] = dueDate.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}
function isOverdue(dueDate) {
  if (!dueDate) return false;
  const due = parseDueDate(dueDate);
  return due !== null && due < today();
}
function daysLate(dueDate) {
  if (!dueDate) return 0;
  const due = parseDueDate(dueDate);
  if (due === null) return 0;
  return Math.round((today().getTime() - due.getTime()) / 864e5);
}
function dueDateLabel(dueDate) {
  if (!dueDate) return null;
  const late = daysLate(dueDate);
  if (late > 0) return `En retard de ${late} j`;
  if (late === 0) return "\xC9choit aujourd'hui";
  return `\xC9choit dans ${-late} j`;
}

// src/casse.ts
var SEPARATEUR = /[\s\-/(]/;
var LETTRE = /\p{L}/u;
function casseDeTitre(nom) {
  let sortie = "";
  let debutDeMot = true;
  for (const caractere of nom.toLowerCase()) {
    if (SEPARATEUR.test(caractere)) {
      sortie += caractere;
      debutDeMot = true;
      continue;
    }
    if (debutDeMot) {
      sortie += LETTRE.test(caractere) ? caractere.toUpperCase() : caractere;
      debutDeMot = false;
      continue;
    }
    sortie += caractere;
  }
  return sortie;
}

// src/journee.ts
var CHOIX_JOURNEE_VIDE = { entrepot: null, utilisateur: null };
var AUCUN_CHAMP = { entrepot: false, utilisateur: false, tousLesEntrepots: false };
function champsDeLaJournee(m) {
  if (m.role === null || m.role === "cashier") return AUCUN_CHAMP;
  if (!litTousLesEntrepots(m) && m.affectes.length === 0) return AUCUN_CHAMP;
  return { entrepot: true, utilisateur: true, tousLesEntrepots: proposeTousLesEntrepots(m) };
}
function afficheFiltresDeLaJournee(m) {
  const c = champsDeLaJournee(m);
  return c.entrepot || c.utilisateur;
}
var PORTEE_MOI = { kind: "moi" };
function porteeDeLaJournee(m, choix) {
  const champs = champsDeLaJournee(m);
  if (!champs.entrepot && !champs.utilisateur) return PORTEE_MOI;
  const permis = new Set(m.affectes.map((e) => e.id));
  const recevable = champs.entrepot ? choixEntrepotRecevable(choix.entrepot, permis, litTousLesEntrepots(m)) : null;
  const entrepot = recevable === CHOIX_TOUS && !champs.tousLesEntrepots ? null : recevable;
  const utilisateur = champs.utilisateur ? choix.utilisateur : null;
  if (utilisateur && utilisateur !== CHOIX_TOUS) {
    return { kind: "membre", utilisateur, entrepot };
  }
  if (utilisateur === CHOIX_TOUS || entrepot) {
    return { kind: "equipe", entrepot };
  }
  return PORTEE_MOI;
}
function parametresDeLaJournee(p, moi) {
  const entrepot = (e) => e === CHOIX_TOUS ? { all_warehouses: "1" } : e ? { warehouse: e } : {};
  switch (p.kind) {
    case "moi":
      return { user: moi };
    case "membre":
      return { user: p.utilisateur, ...entrepot(p.entrepot) };
    case "equipe":
      return p.entrepot ? entrepot(p.entrepot) : { all_users: "1" };
  }
}
function libelleEntrepotVide(m) {
  return libelleDefautEntrepot(m);
}
function libelleUtilisateurVide(choix) {
  return choix.entrepot ? LIBELLE_TOUTE_L_EQUIPE : "Moi uniquement";
}
var LIBELLE_TOUTE_L_EQUIPE = "Toute l'\xE9quipe";
function proposeTouteLEquipe(choix) {
  return !choix.entrepot;
}
function proposeSoiMeme(choix) {
  return Boolean(choix.entrepot);
}
function libelleDeLaPortee(p, noms) {
  const nomEntrepot = (e) => {
    if (e === CHOIX_TOUS) return "Tous les entrep\xF4ts";
    if (!e) return null;
    return noms.entrepot(e) ?? "Entrep\xF4t";
  };
  switch (p.kind) {
    case "moi":
      return "Mes op\xE9rations";
    case "membre": {
      const qui = noms.utilisateur(p.utilisateur) ?? "Membre de l'\xE9quipe";
      const ou = nomEntrepot(p.entrepot);
      return ou ? `${qui} \xB7 ${ou}` : qui;
    }
    case "equipe": {
      if (p.entrepot === CHOIX_TOUS || !p.entrepot && noms.role === "owner") {
        return "Tout l'\xE9tablissement";
      }
      const ou = nomEntrepot(p.entrepot);
      return ou ? `${ou} \xB7 toute l'\xE9quipe` : "Toute l'\xE9quipe de mes entrep\xF4ts";
    }
  }
}

// src/natures-depense.ts
var NATURE_CHARGE = "charge";
var NATURES_DEPENSE = [
  {
    valeur: "charge",
    libelle: "Charge",
    effet: "D\xE9duite du b\xE9n\xE9fice net le jour o\xF9 elle est pay\xE9e."
  },
  {
    valeur: "goods_purchase",
    libelle: "Achat de marchandises",
    effet: "Ne r\xE9duit pas le b\xE9n\xE9fice : le co\xFBt de la marchandise est compt\xE9 quand elle se vend."
  },
  {
    valeur: "owner_withdrawal",
    libelle: "Retrait du propri\xE9taire",
    effet: "L'argent sort de la caisse, mais ce n'est pas une perte de la boutique : le b\xE9n\xE9fice ne bouge pas."
  },
  {
    valeur: "equipment",
    libelle: "\xC9quipement",
    effet: "Un investissement : il ne r\xE9duit pas le b\xE9n\xE9fice du mois."
  }
];
var PAR_VALEUR = new Map(NATURES_DEPENSE.map((n) => [n.valeur, n]));
function lireNature(valeur) {
  return typeof valeur === "string" && PAR_VALEUR.has(valeur) ? valeur : null;
}
function estUneCharge(nature) {
  return (lireNature(nature) ?? NATURE_CHARGE) === NATURE_CHARGE;
}
function libelleNature(nature) {
  return PAR_VALEUR.get(lireNature(nature) ?? NATURE_CHARGE).libelle;
}
function effetDeLaNature(nature) {
  return PAR_VALEUR.get(lireNature(nature) ?? NATURE_CHARGE).effet;
}
function natureAEnvoyer(avant, apres) {
  const a = lireNature(avant) ?? NATURE_CHARGE;
  const b = lireNature(apres);
  return b !== null && b !== a ? b : void 0;
}

// src/assortiment.ts
var PERMISSION_GERER_ASSORTIMENT = "products.manage_availability";
var PAS_DISPONIBLE_ICI = "Cet article n'est pas disponible dans cet entrep\xF4t.";
var AUCUN_ENTREPOT_CHOISI = "Choisissez au moins un entrep\xF4t.";
function peutGererAssortiment(permissions) {
  if (!permissions) return false;
  for (const p of permissions) if (p === PERMISSION_GERER_ASSORTIMENT) return true;
  return false;
}
function entrepotsGerables(m, tous) {
  return entrepotsActionnables(m, tous);
}
function cochesInitiales(gerables, contexte) {
  if (contexte && gerables.some((e) => e.id === contexte)) return [contexte];
  if (gerables.length === 1) return [gerables[0].id];
  return [];
}
function toutCoche(gerables, coches) {
  if (gerables.length === 0) return false;
  const pris = new Set(coches);
  return gerables.every((e) => pris.has(e.id));
}
function basculerTout(gerables, coches) {
  return toutCoche(gerables, coches) ? [] : gerables.map((e) => e.id);
}
function basculerEntrepot(gerables, coches, id) {
  const pris = new Set(coches);
  if (pris.has(id)) pris.delete(id);
  else pris.add(id);
  return gerables.filter((e) => pris.has(e.id)).map((e) => e.id);
}
function libelleToutSelectionner(gerables, coches) {
  return toutCoche(gerables, coches) ? "Tout d\xE9s\xE9lectionner" : "Tout s\xE9lectionner";
}
function peutGererIci(m, permissions, entrepot) {
  if (!m || !entrepot || !peutGererAssortiment(permissions)) return false;
  return entrepotsActionnables(m, [entrepot]).length === 1;
}
function proposerCreation(resultat) {
  return resultat.trouves === 0 && (resultat.ailleurs ?? 0) === 0;
}
function motifIndisponible(nomArticle, nomEntrepot) {
  const lieu = nomEntrepot ? `l'entrep\xF4t \xAB ${nomEntrepot} \xBB` : "cet entrep\xF4t";
  return `\xAB ${nomArticle} \xBB n'est pas disponible dans ${lieu}.`;
}

// src/peremption.ts
var FENETRE_PAR_DEFAUT = 30;
var ETATS_PEREMPTION = [
  "perime",
  "bientot",
  "ok",
  "sans_date"
];
var LIBELLES_ETAT_PEREMPTION = {
  perime: "P\xE9rim\xE9",
  bientot: "Bient\xF4t p\xE9rim\xE9",
  ok: "En date",
  sans_date: "Sans date"
};
var ISO = /^(\d{4})-(\d{2})-(\d{2})/;
function composantes(iso) {
  if (!iso) return null;
  const m = ISO.exec(iso);
  if (!m) return null;
  const annee = Number(m[1]);
  const mois = Number(m[2]);
  const jour = Number(m[3]);
  if (mois < 1 || mois > 12 || jour < 1 || jour > 31) return null;
  return [annee, mois, jour];
}
function rangDuJour(iso) {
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
function joursRestants(peremption, aujourdhui) {
  const fin = rangDuJour(peremption);
  const debut = rangDuJour(aujourdhui);
  if (fin === null || debut === null) return null;
  return fin - debut;
}
function etatPeremption(peremption, aujourdhui, jours = FENETRE_PAR_DEFAUT) {
  if (!peremption) return "sans_date";
  const reste = joursRestants(peremption, aujourdhui);
  if (reste === null) return "sans_date";
  if (reste < 0) return "perime";
  if (reste <= jours) return "bientot";
  return "ok";
}
function dateFrDuJour(iso) {
  const c = composantes(iso);
  if (!c) return "";
  const [a, m, j] = c;
  return `${String(j).padStart(2, "0")}/${String(m).padStart(2, "0")}/${a}`;
}
function phraseJoursRestants(reste) {
  if (reste === 0) return "expire aujourd'hui";
  if (reste === 1) return "expire demain";
  if (reste > 1) return `expire dans ${reste} jours`;
  if (reste === -1) return "p\xE9rim\xE9 depuis hier";
  return `p\xE9rim\xE9 depuis ${-reste} jours`;
}
var MESSAGE_DATE_REQUISE = "Cet article est p\xE9rissable : indiquez sa date de p\xE9remption.";
var MESSAGE_DATE_PASSEE = "Cette date de p\xE9remption est d\xE9j\xE0 pass\xE9e : une marchandise p\xE9rim\xE9e ne s'entre pas en stock.";
function exigerDatePeremption(options) {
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
function verifierDatation(lignes, sansDate) {
  if (lignes.length === 0) return "Indiquez au moins une date.";
  for (const ligne of lignes) {
    if (!composantes(ligne.peremption ?? null)) return "Chaque ligne doit porter une date.";
    if (!(ligne.quantite > 0)) return "Chaque ligne doit porter une quantit\xE9.";
  }
  const total = lignes.reduce((s, l) => s + l.quantite, 0);
  if (Math.round(total * 1e3) > Math.round(sansDate * 1e3)) {
    return "La quantit\xE9 dat\xE9e d\xE9passe la marchandise sans date.";
  }
  return null;
}

// src/comptage.ts
function arrondir(montant, decimales) {
  const facteur = 10 ** decimales;
  const arrondi = Math.round(montant * facteur) / facteur;
  return arrondi === 0 ? 0 : arrondi;
}
function ecartDeComptage(ligne, decimales) {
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
    significatif: Math.abs(difference) > MONEY_EPS
  };
}
function ecartsDuComptage(lignes, decimales) {
  return lignes.map((l) => ecartDeComptage(l, decimales));
}
function devisesEnEcart(ecarts) {
  return ecarts.filter((e) => e.significatif).map((e) => e.currency);
}
function noteRequise(ecarts) {
  return ecarts.some((e) => e.significatif);
}
var NOTE_REQUISE = "Une note explicative est obligatoire lorsque le comptage diff\xE8re du solde attendu.";
var AUCUN_COMPTAGE = "Comptez au moins une devise avant d'enregistrer.";
function motifDeRefus(ecarts, note) {
  if (!ecarts.some((e) => e.counted !== null)) return AUCUN_COMPTAGE;
  if (noteRequise(ecarts) && note.trim() === "") return NOTE_REQUISE;
  return null;
}
function entrepotsDuComptage(affectes, choisi) {
  if (choisi && affectes.includes(choisi)) return [choisi];
  return [...affectes];
}
function choixDentrepotOffert(affectes) {
  return affectes.length > 1;
}
export {
  AUCUN_COMPTAGE,
  AUCUN_ENTREPOT_CHOISI,
  CHOIX_JOURNEE_VIDE,
  CHOIX_TOUS,
  DEFAULT_COUNTRY,
  ETATS_PEREMPTION,
  FENETRE_PAR_DEFAUT,
  LIBELLES_CASES_PERIMETRE,
  LIBELLES_ETAT_PEREMPTION,
  LIBELLES_VERROU_PERIMETRE,
  LIBELLE_TOUS_ENTREPOTS,
  LIBELLE_TOUS_UTILISATEURS,
  LIBELLE_TOUTE_L_EQUIPE,
  MAX_QUANTITY,
  MESSAGE_DATE_PASSEE,
  MESSAGE_DATE_REQUISE,
  MIN_QUANTITY,
  MONEY_EPS,
  NATURES_DEPENSE,
  NATURE_CHARGE,
  NNBSP,
  NOTE_REQUISE,
  PAS_DISPONIBLE_ICI,
  PERMISSION_GERER_ASSORTIMENT,
  PERMISSION_VOIR_TOUT,
  PORTEE_MOI,
  QUANTITY_DECIMALS,
  QUANTITY_INTEGER_DIGITS,
  ROLE_HIERARCHY,
  ROLE_LABELS,
  SUPPORTED_COUNTRIES,
  SUPPORTED_CURRENCIES,
  afficheFiltreEntrepot,
  afficheFiltreUtilisateur,
  afficheFiltresDeLaJournee,
  afficheFiltresPerimetre,
  availableBase,
  availableSplit,
  basculerEntrepot,
  basculerTout,
  blendedUnitCost,
  canManageRole,
  caseConsulterTousUtile,
  caseVoirToutUtile,
  casseDeTitre,
  champsDeLaJournee,
  choixDentrepotOffert,
  choixEntrepotRecevable,
  cochesInitiales,
  computeMargin,
  convertirSaisie,
  createCurrencyTable,
  createMoneyHelpers,
  dateFrDuJour,
  daysLate,
  defaultCountryForCurrency,
  defautDuPerimetre,
  devisesEnEcart,
  dueDateLabel,
  ecartDeComptage,
  ecartsDuComptage,
  effetDeLaNature,
  entrepotsActionnables,
  entrepotsDuComptage,
  entrepotsGerables,
  entrepotsLisibles,
  estBorneParAuteur,
  estUneCharge,
  etatPeremption,
  exigerDatePeremption,
  formatDate,
  formatDateFr,
  formatDateTime,
  formatDateTimeFr,
  formatDecimal,
  formatFixedFr,
  formatNumber,
  formatNumberFr,
  formatPackaged,
  formatPackagedDifference,
  formatPackagedSplit,
  formatPercent,
  formatPrice,
  formatPriceValue,
  formatQuantity,
  formatTimeFr,
  formatUnitQuantity,
  getCountryByValue,
  getCurrencyByCode,
  getCurrencyName,
  getCurrencySymbol,
  getDefaultCurrency,
  getPackaging,
  hasAllPermissions,
  hasAnyPermission,
  hasPermission,
  isAtLeastRole,
  isOverdue,
  isRole,
  joursRestants,
  libelleDeLaPortee,
  libelleDefautEntrepot,
  libelleDefautUtilisateur,
  libelleEntrepotVide,
  libelleNature,
  libelleToutSelectionner,
  libelleUtilisateurVide,
  lireNature,
  lireNombre,
  litTousLesEntrepots,
  membreDepuisPermissions,
  monthLong,
  monthShort,
  montrerConversion,
  motifDeRefus,
  motifIndisponible,
  natureAEnvoyer,
  noteRequise,
  packageEquivalent,
  parametresDeLaJournee,
  parametresDuChoix,
  peutGererAssortiment,
  peutGererIci,
  phraseJoursRestants,
  pluralizeUnit,
  porteeDeLaJournee,
  pos_exports as pos,
  proposeSoiMeme,
  proposeTousLesEntrepots,
  proposeTousLesUtilisateurs,
  proposeTouteLEquipe,
  proposerCreation,
  r2,
  rangDuJour,
  receipt_exports as receipt,
  remainingChannels,
  retailEquivalent,
  roundQuantity,
  setDefaultCurrency,
  splitPackaged,
  toBaseQuantity,
  toutCoche,
  verifierDatation,
  verrouEntrepot,
  verrouUtilisateur,
  weekdayLong
};
//# sourceMappingURL=index.js.map