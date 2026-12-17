"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AUCUN_COMPTAGE: () => AUCUN_COMPTAGE,
  AUCUN_ENTREPOT_CHOISI: () => AUCUN_ENTREPOT_CHOISI,
  CHOIX_JOURNEE_VIDE: () => CHOIX_JOURNEE_VIDE,
  CHOIX_TOUS: () => CHOIX_TOUS,
  DEFAULT_COUNTRY: () => DEFAULT_COUNTRY,
  ETATS_PEREMPTION: () => ETATS_PEREMPTION,
  FENETRE_PAR_DEFAUT: () => FENETRE_PAR_DEFAUT,
  LIBELLES_CASES_PERIMETRE: () => LIBELLES_CASES_PERIMETRE,
  LIBELLES_ETAT_PEREMPTION: () => LIBELLES_ETAT_PEREMPTION,
  LIBELLES_VERROU_PERIMETRE: () => LIBELLES_VERROU_PERIMETRE,
  LIBELLE_TOUS_ENTREPOTS: () => LIBELLE_TOUS_ENTREPOTS,
  LIBELLE_TOUS_UTILISATEURS: () => LIBELLE_TOUS_UTILISATEURS,
  LIBELLE_TOUTE_L_EQUIPE: () => LIBELLE_TOUTE_L_EQUIPE,
  MAX_QUANTITY: () => MAX_QUANTITY,
  MESSAGE_DATE_PASSEE: () => MESSAGE_DATE_PASSEE,
  MESSAGE_DATE_REQUISE: () => MESSAGE_DATE_REQUISE,
  MIN_QUANTITY: () => MIN_QUANTITY,
  MONEY_EPS: () => MONEY_EPS,
  NATURES_DEPENSE: () => NATURES_DEPENSE,
  NATURE_CHARGE: () => NATURE_CHARGE,
  NNBSP: () => NNBSP,
  NOTE_REQUISE: () => NOTE_REQUISE,
  PAS_DISPONIBLE_ICI: () => PAS_DISPONIBLE_ICI,
  PERMISSION_GERER_ASSORTIMENT: () => PERMISSION_GERER_ASSORTIMENT,
  PERMISSION_VOIR_TOUT: () => PERMISSION_VOIR_TOUT,
  PORTEE_MOI: () => PORTEE_MOI,
  QUANTITY_DECIMALS: () => QUANTITY_DECIMALS,
  QUANTITY_INTEGER_DIGITS: () => QUANTITY_INTEGER_DIGITS,
  ROLE_HIERARCHY: () => ROLE_HIERARCHY,
  ROLE_LABELS: () => ROLE_LABELS,
  SUPPORTED_COUNTRIES: () => SUPPORTED_COUNTRIES,
  SUPPORTED_CURRENCIES: () => SUPPORTED_CURRENCIES,
  afficheFiltreEntrepot: () => afficheFiltreEntrepot,
  afficheFiltreUtilisateur: () => afficheFiltreUtilisateur,
  afficheFiltresDeLaJournee: () => afficheFiltresDeLaJournee,
  afficheFiltresPerimetre: () => afficheFiltresPerimetre,
  availableBase: () => availableBase,
  availableSplit: () => availableSplit,
  basculerEntrepot: () => basculerEntrepot,
  basculerTout: () => basculerTout,
  blendedUnitCost: () => blendedUnitCost,
  canManageRole: () => canManageRole,
  caseConsulterTousUtile: () => caseConsulterTousUtile,
  caseVoirToutUtile: () => caseVoirToutUtile,
  casseDeTitre: () => casseDeTitre,
  champsDeLaJournee: () => champsDeLaJournee,
  choixDentrepotOffert: () => choixDentrepotOffert,
  choixEntrepotRecevable: () => choixEntrepotRecevable,
  cochesInitiales: () => cochesInitiales,
  computeMargin: () => computeMargin,
  convertirSaisie: () => convertirSaisie,
  createCurrencyTable: () => createCurrencyTable,
  createMoneyHelpers: () => createMoneyHelpers,
  dateFrDuJour: () => dateFrDuJour,
  daysLate: () => daysLate,
  defaultCountryForCurrency: () => defaultCountryForCurrency,
  defautDuPerimetre: () => defautDuPerimetre,
  devisesEnEcart: () => devisesEnEcart,
  dueDateLabel: () => dueDateLabel,
  ecartDeComptage: () => ecartDeComptage,
  ecartsDuComptage: () => ecartsDuComptage,
  effetDeLaNature: () => effetDeLaNature,
  entrepotsActionnables: () => entrepotsActionnables,
  entrepotsDuComptage: () => entrepotsDuComptage,
  entrepotsGerables: () => entrepotsGerables,
  entrepotsLisibles: () => entrepotsLisibles,
  estBorneParAuteur: () => estBorneParAuteur,
  estUneCharge: () => estUneCharge,
  etatPeremption: () => etatPeremption,
  exigerDatePeremption: () => exigerDatePeremption,
  formatDate: () => formatDate,
  formatDateFr: () => formatDateFr,
  formatDateTime: () => formatDateTime,
  formatDateTimeFr: () => formatDateTimeFr,
  formatDecimal: () => formatDecimal,
  formatFixedFr: () => formatFixedFr,
  formatNumber: () => formatNumber,
  formatNumberFr: () => formatNumberFr,
  formatPackaged: () => formatPackaged,
  formatPackagedDifference: () => formatPackagedDifference,
  formatPackagedSplit: () => formatPackagedSplit,
  formatPercent: () => formatPercent,
  formatPrice: () => formatPrice,
  formatPriceValue: () => formatPriceValue,
  formatQuantity: () => formatQuantity,
  formatTimeFr: () => formatTimeFr,
  formatUnitQuantity: () => formatUnitQuantity,
  getCountryByValue: () => getCountryByValue,
  getCurrencyByCode: () => getCurrencyByCode,
  getCurrencyName: () => getCurrencyName,
  getCurrencySymbol: () => getCurrencySymbol,
  getDefaultCurrency: () => getDefaultCurrency,
  getPackaging: () => getPackaging,
  hasAllPermissions: () => hasAllPermissions,
  hasAnyPermission: () => hasAnyPermission,
  hasPermission: () => hasPermission,
  isAtLeastRole: () => isAtLeastRole,
  isOverdue: () => isOverdue,
  isRole: () => isRole,
  joursRestants: () => joursRestants,
  libelleDeLaPortee: () => libelleDeLaPortee,
  libelleDefautEntrepot: () => libelleDefautEntrepot,
  libelleDefautUtilisateur: () => libelleDefautUtilisateur,
  libelleEntrepotVide: () => libelleEntrepotVide,
  libelleNature: () => libelleNature,
  libelleToutSelectionner: () => libelleToutSelectionner,
  libelleUtilisateurVide: () => libelleUtilisateurVide,
  lireNature: () => lireNature,
  lireNombre: () => lireNombre,
  litTousLesEntrepots: () => litTousLesEntrepots,
  membreDepuisPermissions: () => membreDepuisPermissions,
  monthLong: () => monthLong,
  monthShort: () => monthShort,
  montrerConversion: () => montrerConversion,
  motifDeRefus: () => motifDeRefus,
  motifIndisponible: () => motifIndisponible,
  natureAEnvoyer: () => natureAEnvoyer,
  noteRequise: () => noteRequise,
  packageEquivalent: () => packageEquivalent,
  parametresDeLaJournee: () => parametresDeLaJournee,
  parametresDuChoix: () => parametresDuChoix,
  peutGererAssortiment: () => peutGererAssortiment,
  peutGererIci: () => peutGererIci,
  phraseJoursRestants: () => phraseJoursRestants,
  pluralizeUnit: () => pluralizeUnit,
  porteeDeLaJournee: () => porteeDeLaJournee,
  pos: () => pos_exports,
  proposeSoiMeme: () => proposeSoiMeme,
  proposeTousLesEntrepots: () => proposeTousLesEntrepots,
  proposeTousLesUtilisateurs: () => proposeTousLesUtilisateurs,
  proposeTouteLEquipe: () => proposeTouteLEquipe,
  proposerCreation: () => proposerCreation,
  r2: () => r2,
  rangDuJour: () => rangDuJour,
  receipt: () => receipt_exports,
  remainingChannels: () => remainingChannels,
  retailEquivalent: () => retailEquivalent,
  roundQuantity: () => roundQuantity,
  setDefaultCurrency: () => setDefaultCurrency,
  splitPackaged: () => splitPackaged,
  toBaseQuantity: () => toBaseQuantity,
  toutCoche: () => toutCoche,
  verifierDatation: () => verifierDatation,
  verrouEntrepot: () => verrouEntrepot,
  verrouUtilisateur: () => verrouUtilisateur,
  weekdayLong: () => weekdayLong
});
module.exports = __toCommonJS(index_exports);

// src/intl-fr.ts
var NNBSP = "\u202F";
var MONTHS_SHORT = [
  "janv.",
  "f\xE9vr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "ao\xFBt",
  "sept.",
  "oct.",
  "nov.",
  "d\xE9c."
];
var MONTHS_LONG = [
  "janvier",
  "f\xE9vrier",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "ao\xFBt",
  "septembre",
  "octobre",
  "novembre",
  "d\xE9cembre"
];
var WEEKDAYS_LONG = [
  "dimanche",
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi"
];
function monthShort(monthIndex) {
  return MONTHS_SHORT[monthIndex] ?? "";
}
function monthLong(monthIndex) {
  return MONTHS_LONG[monthIndex] ?? "";
}
function weekdayLong(dayIndex) {
  return WEEKDAYS_LONG[dayIndex] ?? "";
}
function groupInteger(digits) {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
}
function formatNumberFr(value, maximumFractionDigits) {
  if (!Number.isFinite(value)) return "0";
  const fixed = value.toFixed(Math.max(0, maximumFractionDigits));
  const [whole, fraction = ""] = fixed.split(".");
  const trimmed = fraction.replace(/0+$/, "");
  const head = groupInteger(whole ?? "0");
  return trimmed ? `${head},${trimmed}` : head;
}
function formatFixedFr(value, fractionDigits) {
  if (!Number.isFinite(value)) return formatFixedFr(0, fractionDigits);
  const fixed = value.toFixed(Math.max(0, fractionDigits));
  const [whole, fraction] = fixed.split(".");
  const head = groupInteger(whole ?? "0");
  return fraction ? `${head},${fraction}` : head;
}
function pad2(n) {
  return n < 10 ? `0${n}` : String(n);
}
function formatDateFr(date) {
  return `${pad2(date.getDate())} ${monthShort(date.getMonth())} ${date.getFullYear()}`;
}
function formatDateTimeFr(date) {
  const day = `${pad2(date.getDate())} ${monthShort(date.getMonth())}`;
  return `${day}, ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}
function formatTimeFr(date) {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

// src/format.ts
var _defaultSymbol = "FC";
var _defaultDecimals = 0;
var _defaultCode = "CDF";
function setDefaultCurrency(symbol, decimalPlaces, code) {
  _defaultSymbol = symbol;
  _defaultDecimals = decimalPlaces;
  if (code) _defaultCode = code;
}
function getDefaultCurrency() {
  return { symbol: _defaultSymbol, decimal_places: _defaultDecimals, code: _defaultCode };
}
function formatPrice(price, symbol) {
  const num5 = typeof price === "string" ? parseFloat(price) : price;
  const sym = symbol || _defaultSymbol;
  if (isNaN(num5)) return `0 ${sym}`;
  return `${formatNumberFr(num5, 6)} ${sym}`;
}
function formatNumber(num5) {
  const n = typeof num5 === "string" ? parseFloat(num5) : num5;
  if (isNaN(n)) return "0";
  return formatNumberFr(n, 0);
}
function formatDecimal(num5, decimals = 3) {
  const n = typeof num5 === "string" ? parseFloat(num5) : num5;
  if (isNaN(n)) return "0";
  return formatNumberFr(n, decimals);
}
function formatPriceValue(price) {
  const num5 = typeof price === "string" ? parseFloat(price) : price;
  if (isNaN(num5)) return "0";
  return num5.toString();
}
function formatPercent(num5) {
  const n = typeof num5 === "string" ? parseFloat(num5) : num5;
  if (isNaN(n)) return "0%";
  return `${formatNumberFr(n, 2)}%`;
}
function formatDate(dateStr) {
  return formatDateFr(new Date(dateStr));
}
function formatDateTime(dateStr) {
  return formatDateTimeFr(new Date(dateStr));
}

// src/currencies.ts
var SUPPORTED_CURRENCIES = [
  // Afrique
  { code: "CDF", name: "Franc Congolais", symbol: "FC", decimal_places: 0 },
  { code: "XAF", name: "Franc CFA (CEMAC)", symbol: "FCFA", decimal_places: 0 },
  { code: "XOF", name: "Franc CFA (UEMOA)", symbol: "FCFA", decimal_places: 0 },
  { code: "ZAR", name: "Rand Sud-Africain", symbol: "R", decimal_places: 2 },
  { code: "NGN", name: "Naira Nig\xE9rian", symbol: "\u20A6", decimal_places: 2 },
  { code: "KES", name: "Shilling Kenyan", symbol: "KSh", decimal_places: 2 },
  { code: "GHS", name: "Cedi Ghan\xE9en", symbol: "GH\u20B5", decimal_places: 2 },
  { code: "TZS", name: "Shilling Tanzanien", symbol: "TSh", decimal_places: 2 },
  { code: "UGX", name: "Shilling Ougandais", symbol: "USh", decimal_places: 0 },
  { code: "RWF", name: "Franc Rwandais", symbol: "FRw", decimal_places: 0 },
  { code: "MAD", name: "Dirham Marocain", symbol: "DH", decimal_places: 2 },
  { code: "EGP", name: "Livre \xC9gyptienne", symbol: "E\xA3", decimal_places: 2 },
  // Devises internationales majeures
  { code: "USD", name: "Dollar Am\xE9ricain", symbol: "$", decimal_places: 2 },
  { code: "EUR", name: "Euro", symbol: "\u20AC", decimal_places: 2 },
  { code: "GBP", name: "Livre Sterling", symbol: "\xA3", decimal_places: 2 },
  { code: "CHF", name: "Franc Suisse", symbol: "CHF", decimal_places: 2 },
  { code: "CAD", name: "Dollar Canadien", symbol: "C$", decimal_places: 2 },
  { code: "AUD", name: "Dollar Australien", symbol: "A$", decimal_places: 2 },
  { code: "JPY", name: "Yen Japonais", symbol: "\xA5", decimal_places: 0 },
  { code: "CNY", name: "Yuan Chinois", symbol: "\xA5", decimal_places: 2 },
  { code: "INR", name: "Roupie Indienne", symbol: "\u20B9", decimal_places: 2 }
];
function getCurrencyByCode(code) {
  return SUPPORTED_CURRENCIES.find((c) => c.code === code);
}
function getCurrencySymbol(code) {
  const currency = getCurrencyByCode(code);
  return currency?.symbol || code;
}
function getCurrencyName(code) {
  const currency = getCurrencyByCode(code);
  return currency?.name || code;
}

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

// src/currency.ts
var MONEY_EPS = 1e-6;
function r2(n) {
  return Math.round(n * 100) / 100;
}
function createCurrencyTable(currencies, fallback) {
  const find = (code) => currencies.find((c) => c.currency_code === code);
  const primary = currencies.find((c) => c.is_primary)?.currency_code || fallback.code;
  const rateOf = (code) => {
    const c = find(code);
    const r = c ? Number(c.exchange_rate) : 1;
    return Number.isFinite(r) && r > 0 ? r : 1;
  };
  const decimalsOf2 = (code) => {
    const c = find(code);
    if (c && c.currency_decimal_places != null) return c.currency_decimal_places;
    return fallback.decimal_places ?? 2;
  };
  const symbolOf2 = (code) => find(code)?.currency_symbol || (code === fallback.code ? fallback.symbol || code : code);
  const round = (amount, code) => {
    const f = Math.pow(10, decimalsOf2(code));
    return Math.round((amount + Number.EPSILON) * f) / f;
  };
  const convert = (amount, from, to) => {
    if (!amount || from === to) return amount;
    return amount * rateOf(from) / rateOf(to);
  };
  const amountOnly = (amount, code) => {
    const n = typeof amount === "string" ? parseFloat(amount) : amount;
    return formatNumberFr(isNaN(n) ? 0 : n, decimalsOf2(code));
  };
  return {
    primary,
    rateOf,
    decimalsOf: decimalsOf2,
    symbolOf: symbolOf2,
    round,
    convert,
    convertMoney: (amount, from, to) => round(convert(amount, from, to), to),
    amountOnly,
    money: (amount, code) => `${amountOnly(amount, code)} ${symbolOf2(code)}`
  };
}
function createMoneyHelpers(currencies, fallback) {
  const t = createCurrencyTable(currencies, fallback);
  return {
    currencies,
    primaryCode: t.primary,
    decimalsOf: t.decimalsOf,
    symbolOf: t.symbolOf,
    rateOf: t.rateOf,
    convertAmount: t.convert,
    roundMoney: t.round,
    convMoney: t.convertMoney,
    money: t.money,
    amountOnly: t.amountOnly,
    // Toujours énoncer la parité dans le sens qui donne un nombre lisible.
    // « 1 CDF = 0,000434 $ » s'affichait « 1 CDF = 0 $ » une fois arrondi aux
    // 2 décimales de l'USD : on inverse pour dire « 1 USD = 2 300 FC ».
    rateLabel: (from, to) => {
      const direct = t.rateOf(from) / t.rateOf(to);
      if (direct >= 1) {
        return `1 ${from} = ${t.amountOnly(direct, to)} ${t.symbolOf(to)}`;
      }
      return `1 ${to} = ${t.amountOnly(1 / direct, from)} ${t.symbolOf(from)}`;
    }
  };
}

// src/units.ts
var SYMBOLES_INVARIABLES = /* @__PURE__ */ new Set([
  // Masse
  "g",
  "kg",
  "mg",
  "t",
  "q",
  "lb",
  // Volume
  "l",
  "ml",
  "cl",
  "dl",
  "hl",
  "m3",
  "cm3",
  "dm3",
  // Longueur
  "m",
  "mm",
  "cm",
  "dm",
  "km",
  // Surface et volume bâti
  "m2",
  "cm2",
  "ha",
  // Durée. « s » et « h » le sont déjà par la règle finale, on les nomme
  // quand même : la liste doit se lire comme un inventaire, pas comme un reste.
  "s",
  "min",
  "h",
  "j"
]);
function pluralizeUnit(word, count) {
  const mot = (word || "").trim();
  if (!mot) return "";
  if (Math.abs(count) < 2) return mot;
  if (/[sxz]$/i.test(mot)) return mot;
  if (SYMBOLES_INVARIABLES.has(mot.toLowerCase())) return mot;
  const enCapitales = mot === mot.toUpperCase() && /[A-ZÀ-Ÿ]/.test(mot);
  return `${mot}${enCapitales ? "S" : "s"}`;
}

// src/packaging.ts
var QUANTITY_DECIMALS = 3;
var QUANTITY_INTEGER_DIGITS = 12;
var MAX_QUANTITY = 10 ** QUANTITY_INTEGER_DIGITS - 1 / 10 ** QUANTITY_DECIMALS;
var MIN_QUANTITY = 1 / 10 ** QUANTITY_DECIMALS;
function roundQuantity(n) {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** QUANTITY_DECIMALS;
  return Math.round((n + Number.EPSILON * Math.sign(n)) * f) / f;
}
function formatQuantity(n) {
  return formatNumberFr(n, QUANTITY_DECIMALS);
}
function formatUnitQuantity(count, word) {
  return `${formatQuantity(count)} ${pluralizeUnit(word, count)}`.trim();
}
function getPackaging(product) {
  if (!product) return null;
  const mode = product.selling_mode ?? "retail_only";
  if (mode === "retail_only") return null;
  const factor = product.units_per_package ?? 0;
  if (!factor || factor < 2) return null;
  return {
    factor,
    retailWord: (product.unit_name || "").trim() || "unit\xE9",
    packageWord: (product.packaging_unit_name || "").trim() || "contenant",
    packageOnly: mode === "wholesale_only"
  };
}
function splitPackaged(baseQuantity, looseQuantity, factor) {
  if (!factor || factor < 2) return { packages: 0, loose: baseQuantity };
  const loose = Math.max(0, Math.min(looseQuantity, Math.max(baseQuantity, 0)));
  const sealedBase = baseQuantity - loose;
  if (sealedBase < 0) return { packages: 0, loose: baseQuantity };
  const packages = Math.floor(roundQuantity(sealedBase) / factor);
  return { packages, loose: roundQuantity(loose + (sealedBase - packages * factor)) };
}
function formatPackaged(packaging, baseQuantity, looseQuantity = 0) {
  if (!packaging) return formatQuantity(baseQuantity);
  const { packages, loose } = splitPackaged(baseQuantity, looseQuantity, packaging.factor);
  const parts = [];
  if (packages) {
    parts.push(`${formatQuantity(packages)} ${pluralizeUnit(packaging.packageWord, packages)}`);
  }
  if (loose || parts.length === 0) {
    parts.push(`${formatQuantity(loose)} ${pluralizeUnit(packaging.retailWord, loose)}`);
  }
  return parts.join(" + ");
}
function formatPackagedSplit(packaging, packages, loose) {
  if (!packaging) return formatQuantity(loose);
  const parts = [];
  if (packages) {
    parts.push(`${formatQuantity(packages)} ${pluralizeUnit(packaging.packageWord, packages)}`);
  }
  if (loose || parts.length === 0) {
    parts.push(`${formatQuantity(loose)} ${pluralizeUnit(packaging.retailWord, loose)}`);
  }
  return parts.join(" + ");
}
function formatPackagedDifference(packaging, packageDelta, looseDelta) {
  const signed = (value, word) => `${value > 0 ? "+" : ""}${formatQuantity(value)} ${pluralizeUnit(word, value)}`;
  if (!packaging) return `${looseDelta > 0 ? "+" : ""}${formatQuantity(looseDelta)}`;
  const parts = [];
  if (packageDelta) parts.push(signed(packageDelta, packaging.packageWord));
  if (looseDelta || parts.length === 0) {
    parts.push(signed(looseDelta, packaging.retailWord));
  }
  return parts.join(", ");
}
function toBaseQuantity(packaging, packages = 0, loose = 0) {
  if (!packaging) return roundQuantity(loose);
  return roundQuantity(packages * packaging.factor + loose);
}
function remainingChannels(stock, used, factor) {
  if (stock.sealed === null || stock.loose === null || !factor || factor < 2) {
    return { sealed: stock.sealed, loose: stock.loose };
  }
  const sealed = stock.sealed - Math.max(0, used.packages);
  let loose = stock.loose;
  let remainingSealed = sealed;
  const neededLoose = Math.max(0, used.loose);
  if (neededLoose > loose) {
    const toOpen = Math.ceil((neededLoose - loose) / factor);
    remainingSealed -= toOpen;
    loose += toOpen * factor;
  }
  loose -= neededLoose;
  return { sealed: remainingSealed, loose };
}
function availableSplit(stock, factor) {
  const reserved = Math.max(0, stock.reserved_quantity ?? 0);
  const availableBase2 = stock.quantity - reserved;
  if (!factor || factor < 2) return { packages: 0, loose: availableBase2 };
  if (reserved <= 0) {
    return { packages: stock.package_quantity ?? 0, loose: stock.loose_quantity ?? 0 };
  }
  const availableLoose = Math.min(stock.loose_quantity ?? 0, Math.max(availableBase2, 0));
  return splitPackaged(availableBase2, availableLoose, factor);
}
function availableBase(stock) {
  return stock.quantity - Math.max(0, stock.reserved_quantity ?? 0);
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

// src/nombres.ts
var ESPACES = /[\s\u202f\u00a0]/g;
function lireNombre(saisie) {
  const brut = saisie.replace(ESPACES, "");
  if (brut === "") return { ok: true, valeur: null };
  if (brut.startsWith("-")) return { ok: false, motif: "negatif" };
  const normalise = brut.replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(normalise)) return { ok: false, motif: "illisible" };
  const n = Number(normalise);
  if (!Number.isFinite(n)) return { ok: false, motif: "illisible" };
  return { ok: true, valeur: n };
}
function convertirSaisie(saisie, de, vers, conv) {
  if (de === vers) return saisie;
  const lecture = lireNombre(saisie);
  if (!lecture.ok || lecture.valeur == null || lecture.valeur <= 0) return saisie;
  const converti = conv.convertir(lecture.valeur, de, vers);
  if (!Number.isFinite(converti)) return saisie;
  const texte = converti.toFixed(Math.max(0, Math.min(20, conv.decimales(vers))));
  return texte.includes(".") ? texte.replace(/\.?0+$/, "") : texte;
}
function montrerConversion(saisie, devise, principale, nombreDeDevises) {
  if (nombreDeDevises <= 1 || devise === principale) return false;
  const lecture = lireNombre(saisie);
  return lecture.ok && lecture.valeur != null && lecture.valeur > 0;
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

// src/receipt/index.ts
var receipt_exports = {};
__export(receipt_exports, {
  DOCUMENT_IDENTITIES: () => DOCUMENT_IDENTITIES,
  DUPLICATE_CHIP: () => DUPLICATE_CHIP,
  FONTS: () => FONTS,
  LIGNES_MAX_RAPPORT: () => LIGNES_MAX_RAPPORT,
  buildCashCountReceipt: () => buildCashCountReceipt,
  buildCashSessionReceipt: () => buildCashSessionReceipt,
  buildDayReport: () => buildDayReport,
  buildExpenseReceipt: () => buildExpenseReceipt,
  buildExpenseRequest: () => buildExpenseRequest,
  buildPaymentReceipt: () => buildPaymentReceipt,
  buildSaleReceipt: () => buildSaleReceipt,
  compact: () => compact,
  deaccent: () => deaccent,
  decimalsOf: () => decimalsOf,
  footerBlocks: () => footerBlocks,
  formatAmount: () => formatAmount,
  formatBare: () => formatBare,
  formatMoney: () => formatMoney,
  formatQuantity: () => formatQuantity2,
  formatQuantityWithUnit: () => formatQuantityWithUnit,
  leading: () => leading,
  leadingOf: () => leadingOf,
  orgHeaderBlocks: () => orgHeaderBlocks,
  symbolOf: () => symbolOf,
  tokensFor: () => tokensFor
});

// src/receipt/blocks.ts
function compact(items) {
  return items.filter((item) => Boolean(item));
}

// src/receipt/tokens.ts
var FONTS = {
  orgName: { size: 12, bold: true },
  band: { size: 10, bold: true },
  total: { size: 13, bold: true },
  chip: { size: 9, bold: true },
  body: { size: 9, bold: false },
  label: { size: 8, bold: false },
  legal: { size: 7, bold: false }
};
var BASE = {
  topPadding: 5,
  bottomPadding: 6,
  space: { xs: 1, sm: 2, md: 3, lg: 5 },
  rule: { heavy: 0.4, light: 0.15, hair: 0.08 },
  minGap: 2,
  indent: 2
};
function marginFor(paperWidth) {
  return paperWidth >= 80 ? 1.5 : 1;
}
function tokensFor(paperWidth) {
  const margin = marginFor(paperWidth);
  return {
    ...BASE,
    space: { ...BASE.space },
    rule: { ...BASE.rule },
    paperWidth,
    margin,
    contentWidth: paperWidth - margin * 2,
    // Un logo plafonné à 12 mm sur un rouleau de 80 paraît minuscule : la
    // hauteur suit le papier, comme la largeur utile.
    logoMaxHeight: paperWidth >= 80 ? 16 : 12
  };
}
function leading(size) {
  return Math.round(size * 0.385 * 100) / 100;
}
function leadingOf(role) {
  return leading(FONTS[role].size);
}

// src/receipt/money.ts
function decimalsOf(code, overrides) {
  const override = overrides?.[code]?.decimals;
  if (typeof override === "number") return override;
  return getCurrencyByCode(code)?.decimal_places ?? 2;
}
function symbolOf(code, overrides) {
  return overrides?.[code]?.symbol || getCurrencyByCode(code)?.symbol || code;
}
function formatAmount(amount, decimals) {
  const n = typeof amount === "string" ? parseFloat(amount) : amount;
  const safe = Number.isFinite(n) ? n : 0;
  const parts = safe.toFixed(Math.max(0, decimals)).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return parts.join(".");
}
function formatMoney(amount, code, overrides) {
  return `${formatAmount(amount, decimalsOf(code, overrides))} ${symbolOf(code, overrides)}`;
}
function formatBare(amount, code, overrides) {
  return formatAmount(amount, decimalsOf(code, overrides));
}
function formatQuantity2(quantity) {
  const n = typeof quantity === "string" ? parseFloat(quantity) : quantity;
  const safe = Number.isFinite(n) ? n : 0;
  return String(Math.round(safe * 1e3) / 1e3);
}
function formatQuantityWithUnit(quantity, word) {
  const n = typeof quantity === "string" ? parseFloat(quantity) : quantity;
  const safe = Number.isFinite(n) ? n : 0;
  return `${formatQuantity2(safe)} ${pluralizeUnit(word, safe)}`.trim();
}
function deaccent(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// src/receipt/identity.ts
function lines(value) {
  return (value ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
}
function locality(org) {
  const parts = [org.address, org.city].map((p) => p?.trim()).filter(Boolean);
  return parts.length ? parts.join(", ") : void 0;
}
function legalMentions(org) {
  return [
    org.rccm?.trim() ? `RCCM ${org.rccm.trim()}` : "",
    org.idNat?.trim() ? `ID Nat ${org.idNat.trim()}` : "",
    org.taxId?.trim() ? `NIF ${org.taxId.trim()}` : ""
  ].filter(Boolean);
}
function orgHeaderBlocks(chrome) {
  const { org } = chrome;
  const place = locality(org);
  const legal = legalMentions(org);
  return compact([
    org.logo && {
      kind: "logo",
      dataUrl: org.logo.dataUrl,
      format: org.logo.format,
      aspectRatio: org.logo.aspectRatio
    },
    { kind: "text", text: org.name.toUpperCase(), role: "orgName", align: "center" },
    place && { kind: "text", text: place, role: "label", align: "center" },
    org.phone?.trim() && {
      kind: "text",
      text: `T\xE9l. ${org.phone.trim()}`,
      role: "label",
      align: "center"
    },
    org.email?.trim() && {
      kind: "text",
      text: org.email.trim(),
      role: "legal",
      align: "center"
    },
    ...legal.map(
      (line) => ({ kind: "text", text: line, role: "legal", align: "center" })
    ),
    ...lines(chrome.header).map(
      (line) => ({ kind: "text", text: line, role: "label", align: "center" })
    ),
    { kind: "space", size: "xs" },
    { kind: "rule", weight: "heavy" }
  ]);
}
function footerBlocks(chrome, defaultLines) {
  const custom = lines(chrome.footer);
  const body = custom.length ? custom : defaultLines;
  return compact([
    { kind: "space", size: "sm" },
    ...body.map(
      (line) => ({ kind: "text", text: line, role: "label", align: "center" })
    ),
    { kind: "space", size: "xs" },
    {
      kind: "text",
      text: "Powered by Vente Facile",
      role: "legal",
      align: "center",
      muted: true
    }
  ]);
}

// src/receipt/documents/types.ts
var DOCUMENT_IDENTITIES = {
  sale: { band: "RE\xC7U DE VENTE", prefix: "VT", numberLabel: "Re\xE7u n\xB0" },
  credit_sale: {
    band: "VENTE \xC0 CR\xC9DIT",
    sub: "Facture \xE0 r\xE9gler",
    prefix: "VT",
    numberLabel: "Facture n\xB0"
  },
  proforma: {
    band: "FACTURE PROFORMA",
    sub: "Sans valeur comptable, non fiscale",
    prefix: "PRO",
    numberLabel: "Proforma n\xB0"
  },
  debt_payment: {
    band: "RE\xC7U DE R\xC8GLEMENT",
    prefix: "RGL",
    numberLabel: "Re\xE7u n\xB0"
  },
  advance: { band: "RE\xC7U D'AVANCE", prefix: "AVC", numberLabel: "Re\xE7u n\xB0" },
  adjustment: {
    band: "AJUSTEMENT DE SOLDE",
    prefix: "AJU",
    numberLabel: "Pi\xE8ce n\xB0"
  },
  sale_return: { band: "BON DE RETOUR", prefix: "RET", numberLabel: "Bon n\xB0" },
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
    band: "CL\xD4TURE DE CAISSE (Z)",
    prefix: "CZ",
    numberLabel: "Ticket n\xB0"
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
    numberLabel: "Comptage n\xB0"
  },
  expense: { band: "RE\xC7U DE D\xC9PENSE", prefix: "DEP", numberLabel: "Re\xE7u n\xB0" },
  // Même numéro que le reçu qui suivra au paiement : c'est la même dépense,
  // vue avant et après la sortie d'argent.
  expense_request: {
    band: "DEMANDE DE D\xC9PENSE",
    sub: "Ne vaut pas justificatif de sortie de caisse",
    prefix: "DEP",
    numberLabel: "Demande n\xB0"
  },
  /**
   * Lecture de contrôle de la journée : ni numéro, ni valeur probante. Le
   * terminal ne la range pas, elle se régénère depuis l'écran.
   */
  day_report: {
    band: "RAPPORT DE LA JOURN\xC9E",
    sub: "Lecture de contr\xF4le, ne cl\xF4ture aucune caisse",
    prefix: "",
    numberLabel: ""
  }
};
var DUPLICATE_CHIP = "DUPLICATA";

// src/receipt/documents/common.ts
function identityBlocks(data) {
  const identity = DOCUMENT_IDENTITIES[data.kind];
  return compact([
    { kind: "space", size: "xs" },
    { kind: "band", text: identity.band, sub: identity.sub },
    data.isDuplicate && { kind: "space", size: "xs" },
    data.isDuplicate && { kind: "chip", text: DUPLICATE_CHIP },
    { kind: "space", size: "sm" }
  ]);
}
function infoBlocks(data, extra = [], cashierLabel = "Servi par") {
  const identity = DOCUMENT_IDENTITIES[data.kind];
  const rows = compact([
    { label: identity.numberLabel, value: data.number, strong: true },
    { label: "Date", value: data.date },
    data.registerName && { label: "Caisse", value: data.registerName },
    data.cashierName && { label: cashierLabel, value: data.cashierName },
    data.customerName && { label: "Client", value: data.customerName },
    data.customerPhone && { label: "T\xE9l.", value: data.customerPhone },
    ...extra
  ]);
  return [
    { kind: "kv", rows, mode: "inline", role: "body" },
    { kind: "space", size: "xs" },
    { kind: "rule", weight: "light" }
  ];
}
function showsLoyalty(loyalty) {
  if (!loyalty?.show) return false;
  return (loyalty.earned ?? 0) > 0 || (loyalty.used ?? 0) > 0 || loyalty.balance !== void 0;
}
function loyaltyBlocks(loyalty, overrides) {
  if (!showsLoyalty(loyalty) || !loyalty) return [];
  const code = loyalty.currency;
  const sou = (v) => code ? formatMoney(v ?? 0, code, overrides) : formatAmount(v ?? 0, 2);
  const rows = compact([
    (loyalty.earned ?? 0) > 0 && {
      label: "Cagnotte gagn\xE9e",
      value: `+${sou(loyalty.earned)}`
    },
    (loyalty.used ?? 0) > 0 && {
      label: "Cagnotte utilis\xE9e",
      value: `-${sou(loyalty.used)}`
    },
    loyalty.balance !== void 0 && {
      label: "Cagnotte disponible",
      value: sou(loyalty.balance),
      strong: true
    }
  ]);
  if (!rows.length) return [];
  return [
    { kind: "space", size: "sm" },
    { kind: "rule", weight: "light" },
    { kind: "text", text: "Fid\xE9lit\xE9", role: "label", align: "center" },
    { kind: "space", size: "xs" },
    { kind: "amounts", rows, role: "body" }
  ];
}
function debtBlocks(debt, overrides) {
  if (!debt || debt.before === void 0 || debt.after === void 0) return [];
  const settled = debt.after <= 5e-3;
  const rows = [
    {
      label: "Dette avant",
      value: formatMoney(debt.before, debt.currency, overrides)
    }
  ];
  if (!settled) {
    rows.push({
      label: "Dette restante",
      value: formatMoney(debt.after, debt.currency, overrides),
      strong: true
    });
  }
  return compact([
    { kind: "space", size: "sm" },
    { kind: "rule", weight: "light" },
    { kind: "amounts", rows, role: "body" },
    settled && { kind: "space", size: "sm" },
    // Pastille inversée plutôt qu'un « SOLDÉE » de 9 pt noyé dans une ligne :
    // c'est l'information que le client est venu chercher.
    settled && { kind: "chip", text: "DETTE SOLD\xC9E" }
  ]);
}

// src/receipt/documents/sale.ts
var PROFORMA_FOOTER = [
  "Document sans valeur comptable.",
  "Ne constitue pas une facture.",
  "Stocks non r\xE9serv\xE9s."
];
var SALE_FOOTER = ["Merci pour votre achat !", "\xC0 bient\xF4t."];
var CREDIT_FOOTER = [
  "Merci pour votre achat !",
  "Conservez ce re\xE7u jusqu'au r\xE8glement complet."
];
function splitDiscount(data) {
  const loyalty = Math.max(0, data.loyaltyRedemptionAmount ?? 0);
  return { commercial: Math.max(0, data.discountAmount - loyalty), loyalty };
}
function discountLabel(data) {
  if ((data.globalDiscountAmount ?? 0) > 0) return "Remise";
  if ((data.globalDiscountPercent ?? 0) > 0) {
    return `Remise (${data.globalDiscountPercent} %)`;
  }
  return "Remises";
}
function buildSaleReceipt(data) {
  const ligneHorsFacture = (item) => !!item.currency && item.currency !== data.currency;
  const money = (amount, currency = data.currency) => formatMoney(amount, currency, data.currencyOverrides);
  const bare = (amount, currency = data.currency) => formatBare(amount, currency, data.currencyOverrides);
  const isProforma = data.kind === "proforma";
  const discounts = splitDiscount(data);
  const items = data.items.map((item) => ({
    name: item.name,
    quantity: formatQuantity2(item.quantity),
    // ⚠ LE CODE EST ACCOLÉ quand la ligne sort de la devise de facture. Sans
    // lui, « 2,00 » et « 5 600 » se lisent sur la même colonne sans rien qui
    // dise lequel est en dollars - et c'est le prix que le client vérifie.
    unitPrice: ligneHorsFacture(item) ? `${bare(item.unitPrice, item.currency)} ${item.currency}` : bare(item.unitPrice),
    total: ligneHorsFacture(item) ? `${bare(item.total, item.currency)} ${item.currency}` : bare(item.total),
    quantityLabel: item.quantityLabel,
    discountPercentage: item.discountPercentage
  }));
  const totalRows = compact([
    { label: "Sous-total", value: bare(data.subtotal) },
    discounts.commercial > 0 && {
      label: discountLabel(data),
      value: `-${bare(discounts.commercial)}`
    },
    discounts.loyalty > 0 && {
      label: "Cagnotte fid\xE9lit\xE9",
      value: `-${bare(discounts.loyalty)}`
    },
    data.taxAmount > 0 && {
      label: "TVA",
      value: `+${bare(data.taxAmount)}`
    }
  ]);
  const settlementRows = compact([
    ...data.payments.map((p) => ({
      label: p.method,
      value: money(p.amount, p.currency)
    })),
    (data.changeAmount ?? 0) > 0 && {
      label: "Monnaie rendue",
      value: money(data.changeAmount, data.changeCurrency || data.currency)
    },
    (data.amountDue ?? 0) > 0 && {
      label: "Reste \xE0 payer",
      value: money(data.amountDue),
      strong: true
    }
  ]);
  const ventilation = data.currencyTotals ?? [];
  const extraInfo = compact([
    data.warehouseName && { label: "D\xE9p\xF4t", value: data.warehouseName },
    data.dueDate && { label: "\xC0 r\xE9gler avant le", value: data.dueDate }
  ]);
  return compact([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks(data),
    ...infoBlocks(data, extraInfo),
    { kind: "space", size: "sm" },
    { kind: "items", rows: items },
    { kind: "space", size: "xs" },
    { kind: "rule", weight: "light" },
    { kind: "amounts", rows: totalRows, role: "body" },
    // ┌──────────────────────────────────────────────────────────────────────┐
    // │ CE QUI A ÉTÉ ANNONCÉ, DEVISE PAR DEVISE.                             │
    // │                                                                      │
    // │ Même forme que le Z de caisse, qui tient déjà sur 58 mm : un espace, │
    // │ une pastille portant le code, puis le montant. Empilement vertical,  │
    // │ jamais de colonnes - c'est ce qui passe sur les 48 mm réellement     │
    // │ chauffés par la tête.                                                │
    // │                                                                      │
    // │ Il ne s'imprime QUE sur une vente réellement mixte : sur une vente   │
    // │ d'une seule devise il répéterait le sous-total, et le papier d'un    │
    // │ rouleau de comptoir est un budget qu'on ne gaspille pas.             │
    // └──────────────────────────────────────────────────────────────────────┘
    ...ventilation.length > 1 ? [
      { kind: "space", size: "xs" },
      { kind: "text", text: "Annonc\xE9 au client", role: "label" },
      {
        kind: "amounts",
        rows: ventilation.map((v) => ({
          label: v.currency,
          value: money(v.total, v.currency)
        })),
        role: "body"
      }
    ] : [],
    { kind: "space", size: "sm" },
    {
      kind: "total",
      label: isProforma ? "Total estimatif" : "Total \xE0 payer",
      value: money(data.total)
    },
    !isProforma && settlementRows.length > 0 && { kind: "space", size: "sm" },
    !isProforma && settlementRows.length > 0 && {
      kind: "amounts",
      rows: settlementRows,
      role: "body"
    },
    ...isProforma ? [] : debtBlocks(data.debt, data.currencyOverrides),
    ...isProforma ? [] : loyaltyBlocks(data.loyalty, data.currencyOverrides),
    ...footerBlocks(
      // Une proforma n'est pas un reçu : son pied ne doit pas pouvoir être
      // remplacé par le message de remerciement configuré pour les ventes.
      isProforma ? { org: data.chrome.org } : data.chrome,
      isProforma ? PROFORMA_FOOTER : data.kind === "credit_sale" ? CREDIT_FOOTER : SALE_FOOTER
    )
  ]);
}

// src/receipt/documents/payment.ts
var FOOTER_BY_KIND = {
  debt_payment: ["Merci pour votre r\xE8glement !", "Ce re\xE7u fait foi de paiement."],
  advance: [
    "Merci pour votre versement !",
    "Cette avance sera imput\xE9e sur vos prochains achats."
  ],
  adjustment: ["Pi\xE8ce interne de r\xE9gularisation de compte."]
};
function totalLabel(kind) {
  if (kind === "advance") return "Avance vers\xE9e";
  if (kind === "adjustment") return "Montant ajust\xE9";
  return "Montant r\xE9gl\xE9";
}
function buildPaymentReceipt(data) {
  const money = (amount, currency) => formatMoney(amount, currency, data.currencyOverrides);
  const invoiceRows = data.invoice ? compact([
    { label: "Facture", value: data.invoice.reference, strong: true },
    {
      label: "Montant facture",
      value: money(data.invoice.total, data.invoice.currency)
    },
    {
      label: "D\xE9j\xE0 r\xE9gl\xE9",
      value: money(data.invoice.previouslyPaid, data.invoice.currency)
    },
    {
      label: "Reste \xE0 payer",
      value: money(data.invoice.remaining, data.invoice.currency),
      strong: true
    }
  ]) : [];
  const settlementRows = compact([
    data.paymentMethod && { label: "Mode", value: data.paymentMethod },
    data.paymentReference && { label: "R\xE9f\xE9rence", value: data.paymentReference },
    // Le montant remis n'apparaît que s'il diffère de l'imputation : sinon la
    // même somme s'imprimerait deux fois à deux lignes d'intervalle.
    data.tenderedAmount !== void 0 && data.tenderedCurrency !== void 0 && data.tenderedCurrency !== data.currency && {
      label: "Remis par le client",
      value: money(data.tenderedAmount, data.tenderedCurrency)
    }
  ]);
  return compact([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks(data),
    ...infoBlocks(data, [], "Re\xE7u par"),
    invoiceRows.length > 0 && { kind: "space", size: "sm" },
    invoiceRows.length > 0 && {
      kind: "amounts",
      rows: invoiceRows,
      role: "body"
    },
    (data.settledInvoices?.length ?? 0) > 0 && { kind: "space", size: "sm" },
    (data.settledInvoices?.length ?? 0) > 0 && {
      kind: "text",
      text: "Factures sold\xE9es",
      role: "label",
      align: "left"
    },
    ...(data.settledInvoices ?? []).map(
      (reference) => ({
        kind: "text",
        text: reference,
        role: "body",
        align: "left",
        indent: true
      })
    ),
    settlementRows.length > 0 && { kind: "space", size: "sm" },
    settlementRows.length > 0 && {
      kind: "kv",
      rows: settlementRows,
      mode: "inline",
      role: "body"
    },
    { kind: "space", size: "sm" },
    {
      kind: "total",
      label: totalLabel(data.kind),
      value: money(data.amountPaid, data.currency)
    },
    ...debtBlocks(data.debt, data.currencyOverrides),
    ...loyaltyBlocks(data.loyalty, data.currencyOverrides),
    data.notes && { kind: "space", size: "sm" },
    data.notes && {
      kind: "text",
      text: data.notes,
      role: "label",
      align: "left",
      italic: true
    },
    ...footerBlocks(data.chrome, FOOTER_BY_KIND[data.kind])
  ]);
}

// src/receipt/documents/cash-session.ts
function buildCashSessionReceipt(data) {
  const money = (amount, currency) => formatMoney(amount, currency, data.currencyOverrides);
  const info = compact([
    data.warehouseName && { label: "D\xE9p\xF4t", value: data.warehouseName },
    { label: "Ouverte le", value: data.openedAt },
    data.openedByName && { label: "Ouverte par", value: data.openedByName },
    { label: "Ferm\xE9e le", value: data.closedAt },
    data.closedByName && { label: "Ferm\xE9e par", value: data.closedByName }
  ]);
  const currencyBlocks = data.balances.flatMap((line) => {
    const rows = compact([
      { label: "Fond d'ouverture", value: money(line.opening, line.currency) },
      { label: "Attendu en caisse", value: money(line.expected, line.currency) },
      line.counted !== null && {
        label: "Compt\xE9",
        value: money(line.counted, line.currency)
      },
      // Un écart nul ne mérite pas une ligne « Excédent 0,00 » : on le dit en
      // clair, c'est justement la bonne nouvelle que le responsable cherche.
      line.difference !== null && Math.abs(line.difference) > 5e-3 && {
        label: line.difference < 0 ? "Manquant" : "Exc\xE9dent",
        value: money(Math.abs(line.difference), line.currency),
        strong: true
      },
      line.difference !== null && Math.abs(line.difference) <= 5e-3 && {
        label: "\xC9cart",
        value: "aucun"
      }
    ]);
    return [
      { kind: "space", size: "sm" },
      { kind: "text", text: line.currency, role: "chip", align: "left" },
      { kind: "amounts", rows, role: "body" }
    ];
  });
  return compact([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks(data),
    ...infoBlocks(data, info),
    { kind: "space", size: "sm" },
    {
      kind: "amounts",
      rows: [{ label: "Ventes de la session", value: String(data.salesCount) }],
      role: "body"
    },
    data.paymentsSummary.length > 0 && { kind: "space", size: "sm" },
    data.paymentsSummary.length > 0 && {
      kind: "text",
      text: "Encaissements par moyen",
      role: "label",
      align: "left"
    },
    data.paymentsSummary.length > 0 && {
      kind: "amounts",
      rows: data.paymentsSummary.map((p) => ({
        label: p.method,
        value: p.total
      })),
      role: "body"
    },
    { kind: "space", size: "sm" },
    { kind: "rule", weight: "light" },
    { kind: "text", text: "Soldes par devise", role: "label", align: "left" },
    ...currencyBlocks,
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Caissier", role: "legal", align: "left" },
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Responsable", role: "legal", align: "left" },
    ...footerBlocks({ org: data.chrome.org }, [
      "Ticket de contr\xF4le de caisse.",
      "\xC0 conserver avec le fond remis."
    ])
  ]);
}
function buildExpenseReceipt(data) {
  const info = compact([
    data.category && { label: "Cat\xE9gorie", value: data.category },
    data.payee && { label: "B\xE9n\xE9ficiaire", value: data.payee },
    data.paymentMethod && { label: "Mode", value: data.paymentMethod },
    data.paymentReference && { label: "R\xE9f. paiement", value: data.paymentReference },
    data.approvedBy && { label: "Approuv\xE9e par", value: data.approvedBy }
  ]);
  return compact([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks(data),
    ...infoBlocks(data, info, "Pay\xE9 par"),
    data.description && { kind: "space", size: "sm" },
    data.description && {
      kind: "text",
      text: data.description,
      role: "body",
      align: "left"
    },
    { kind: "space", size: "sm" },
    {
      kind: "total",
      label: "Montant d\xE9caiss\xE9",
      value: formatMoney(data.amount, data.currency, data.currencyOverrides)
    },
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "B\xE9n\xE9ficiaire", role: "legal", align: "left" },
    ...footerBlocks({ org: data.chrome.org }, [
      "Pi\xE8ce justificative de sortie de caisse."
    ])
  ]);
}
function buildExpenseRequest(data) {
  const info = compact([
    data.category && { label: "Cat\xE9gorie", value: data.category },
    data.payee && { label: "B\xE9n\xE9ficiaire", value: data.payee }
  ]);
  return compact([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks(data),
    ...infoBlocks(data, info, "Demand\xE9e par"),
    data.description && { kind: "space", size: "sm" },
    data.description && {
      kind: "text",
      text: data.description,
      role: "body",
      align: "left"
    },
    { kind: "space", size: "sm" },
    {
      kind: "total",
      label: "Montant demand\xE9",
      value: formatMoney(data.amount, data.currency, data.currencyOverrides)
    },
    // Dans le CORPS et non dans les lignes de pied : celles-ci sont des
    // lignes « par défaut », que `footerBlocks` remplace dès qu'on lui passe
    // le pied du marchand. La mention ne doit dépendre d'aucun réglage.
    { kind: "space", size: "sm" },
    {
      kind: "text",
      text: "Aucun argent n'est encore sorti : il sortira au paiement, contre le re\xE7u de d\xE9pense.",
      role: "label",
      align: "left"
    },
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Demandeur", role: "legal", align: "left" },
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Approbation", role: "legal", align: "left" },
    ...footerBlocks({ org: data.chrome.org }, ["Pi\xE8ce \xE0 pr\xE9senter au paiement."])
  ]);
}

// src/receipt/documents/cash-count.ts
function buildCashCountReceipt(data) {
  const money = (amount, currency) => formatMoney(amount, currency, data.currencyOverrides);
  const depots = data.warehouseNames;
  const info = compact([
    depots.length === 1 && { label: "D\xE9p\xF4t", value: depots[0] },
    depots.length > 1 && { label: "D\xE9p\xF4ts", value: depots.join(", ") },
    depots.length === 0 && { label: "D\xE9p\xF4t", value: "hors d\xE9p\xF4t" }
  ]);
  const paiements = data.paymentsSummary ?? [];
  const currencyBlocks = data.balances.flatMap((line) => {
    const rows = compact([
      { label: "Attendu en caisse", value: money(line.expected, line.currency) },
      line.counted !== null && {
        label: "Compt\xE9",
        value: money(line.counted, line.currency),
        strong: true
      },
      // ⚠ NON COMPTÉE N'EST PAS COMPTÉE À ZÉRO. Un tiroir peut n'avoir reçu
      //   que des francs un jour où personne n'a payé en dollars : écrire
      //   « Compté 0,00 $ » affirmerait qu'on a regardé et trouvé vide.
      line.counted === null && { label: "Compt\xE9", value: "non compt\xE9" },
      line.difference !== null && line.difference !== 0 && {
        label: line.difference < 0 ? "Manquant" : "Exc\xE9dent",
        value: money(Math.abs(line.difference), line.currency),
        strong: true
      },
      // Un écart nul ne mérite pas une ligne « Excédent 0,00 » : on le dit en
      // clair, c'est justement la bonne nouvelle que le responsable cherche.
      line.difference === 0 && { label: "\xC9cart", value: "aucun" }
    ]);
    return [
      { kind: "space", size: "sm" },
      { kind: "text", text: line.currency, role: "chip", align: "left" },
      { kind: "amounts", rows, role: "body" }
    ];
  });
  return compact([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks(data),
    ...infoBlocks(data, info, "Compt\xE9 par"),
    paiements.length > 0 && { kind: "space", size: "sm" },
    paiements.length > 0 && {
      kind: "text",
      text: "Encaissements par moyen",
      role: "label",
      align: "left"
    },
    paiements.length > 0 && {
      kind: "amounts",
      rows: paiements.map((p) => ({ label: p.method, value: p.total })),
      role: "body"
    },
    { kind: "space", size: "sm" },
    { kind: "rule", weight: "light" },
    { kind: "text", text: "Comptage par devise", role: "label", align: "left" },
    ...currencyBlocks,
    data.notes && { kind: "space", size: "sm" },
    data.notes && { kind: "rule", weight: "light" },
    data.notes && {
      kind: "text",
      text: "Explication de l'\xE9cart",
      role: "label",
      align: "left"
    },
    data.notes && {
      kind: "text",
      text: data.notes,
      role: "body",
      align: "left"
    },
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Compt\xE9 par", role: "legal", align: "left" },
    { kind: "space", size: "lg" },
    { kind: "rule", weight: "hair" },
    { kind: "text", text: "Responsable", role: "legal", align: "left" },
    ...footerBlocks({ org: data.chrome.org }, [
      "Constat de caisse, \xE0 conserver.",
      "Il n'ouvre ni ne ferme aucune caisse."
    ])
  ]);
}

// src/receipt/documents/day-report.ts
var LIGNES_MAX_RAPPORT = 60;
function buildDayReport(data) {
  const money = (amount, currency) => formatMoney(amount, currency, data.currencyOverrides);
  const principal = (amount) => money(amount, data.currency);
  const info = compact([
    { label: "Journ\xE9e", value: data.day, strong: true },
    { label: "Arr\xEAt\xE9 \xE0", value: data.closedAt },
    { label: "Port\xE9e", value: data.scope },
    data.printedBy && { label: "Imprim\xE9 par", value: data.printedBy }
  ]);
  const ventes = compact([
    { label: "Ventes", value: String(data.sales.count) },
    { label: "Factur\xE9", value: principal(data.sales.total), strong: true },
    data.sales.onCredit > 5e-3 && {
      label: "dont \xE0 cr\xE9dit",
      value: principal(data.sales.onCredit)
    }
  ]);
  const caisse = [
    {
      label: `D\xE9penses (${data.expenses.count})`,
      value: principal(data.expenses.total)
    },
    { label: "Entr\xE9es de caisse", value: principal(data.cash.cashIn) },
    { label: "Sorties de caisse", value: principal(data.cash.cashOut) },
    { label: "Solde net de caisse", value: principal(data.cash.net), strong: true }
  ];
  const lignes = data.lines ?? null;
  const visibles = lignes ? lignes.slice(-LIGNES_MAX_RAPPORT) : [];
  const omises = lignes ? lignes.length - visibles.length : 0;
  return compact([
    ...orgHeaderBlocks(data.chrome),
    ...identityBlocks({ kind: "day_report", number: "", date: data.day }),
    { kind: "kv", rows: info, mode: "inline", role: "body" },
    { kind: "space", size: "xs" },
    { kind: "rule", weight: "light" },
    { kind: "space", size: "sm" },
    { kind: "amounts", rows: ventes, role: "body" },
    { kind: "space", size: "sm" },
    { kind: "text", text: "Encaiss\xE9 par moyen", role: "label", align: "left" },
    data.payments.length > 0 ? {
      kind: "amounts",
      rows: data.payments.map((p) => ({ label: p.method, value: principal(p.total) })),
      role: "body"
    } : { kind: "text", text: "Aucun encaissement", role: "body", align: "left" },
    { kind: "space", size: "sm" },
    { kind: "rule", weight: "light" },
    { kind: "amounts", rows: caisse, role: "body" },
    data.stock && { kind: "space", size: "sm" },
    data.stock && { kind: "rule", weight: "light" },
    data.stock && { kind: "text", text: "Mouvements de stock", role: "label", align: "left" },
    data.stock && (data.stock.length > 0 ? {
      kind: "amounts",
      rows: data.stock.map((s) => ({ label: s.label, value: String(s.count) })),
      role: "body"
    } : { kind: "text", text: "Aucun mouvement", role: "body", align: "left" }),
    lignes && { kind: "space", size: "sm" },
    lignes && { kind: "rule", weight: "light" },
    lignes && {
      kind: "text",
      text: `Ventes de la journ\xE9e (${lignes.length})`,
      role: "label",
      align: "left"
    },
    lignes && omises > 0 && {
      kind: "text",
      text: `${omises} vente${omises > 1 ? "s" : ""} plus ancienne${omises > 1 ? "s" : ""} : liste compl\xE8te dans le document A4.`,
      role: "legal",
      align: "left"
    },
    lignes && (visibles.length > 0 ? {
      kind: "amounts",
      rows: visibles.map((l) => ({
        label: `${l.time} ${l.reference}${l.note ? ` (${l.note})` : ""}`,
        value: money(l.amount, l.currency)
      })),
      role: "body"
    } : { kind: "text", text: "Aucune vente", role: "body", align: "left" }),
    ...footerBlocks({ org: data.chrome.org }, [
      "Lecture de contr\xF4le de la journ\xE9e.",
      "Ne cl\xF4ture aucune caisse."
    ])
  ]);
}

// src/pos/index.ts
var pos_exports = {};
__export(pos_exports, {
  DOUCHETTE_AU_REPOS: () => DOUCHETTE_AU_REPOS,
  ECART_ENTREE_MAX_MS: () => ECART_ENTREE_MAX_MS,
  ECART_MAX_MS: () => ECART_MAX_MS,
  LONGUEUR_MIN: () => LONGUEUR_MIN,
  MONEY_EPS: () => MONEY_EPS,
  PHRASES_COMPTOIR_FERME: () => PHRASES_COMPTOIR_FERME,
  addableBase: () => addableBase,
  addableChannels: () => addableChannels,
  addableLoose: () => addableLoose,
  addableSealed: () => addableSealed,
  basculerCanal: () => basculerCanal,
  basketTotals: () => basketTotals,
  buildSalePayload: () => buildSalePayload,
  cagnotteVersPrincipale: () => cagnotteVersPrincipale,
  canalParDefaut: () => canalParDefaut,
  candidatsDuScan: () => candidatsDuScan,
  choixOffert: () => choixOffert,
  createCurrencyTable: () => createCurrencyTable,
  depotAServir: () => depotAServir,
  deviseEquivalente: () => deviseEquivalente,
  deviseNonActive: () => deviseNonActive,
  devisesAffichables: () => devisesAffichables,
  estLeMemeArticle: () => estLeMemeArticle,
  etatDeLaCarte: () => etatDeLaCarte,
  evaluateCredit: () => evaluateCredit,
  frapper: () => frapper,
  frapperDansLaSaisie: () => frapperDansLaSaisie,
  inCart: () => inCart,
  libelleDuBandeau: () => libelleDuBandeau,
  libelleDuTaux: () => libelleDuTaux,
  lieuDeLArticle: () => lieuDeLArticle,
  lignesEnRupture: () => lignesEnRupture,
  lineGross: () => lineGross,
  looseQuantityOf: () => looseQuantityOf,
  loyaltyDiscount: () => loyaltyDiscount,
  loyaltyEarned: () => loyaltyEarned,
  manqueAffiche: () => manqueAffiche,
  maxGlobalDiscount: () => maxGlobalDiscount,
  maxLoyaltyAmount: () => maxLoyaltyAmount,
  maxUsableCredit: () => maxUsableCredit,
  monnaieARendre: () => monnaieARendre,
  montantApresBasculeDevise: () => montantApresBasculeDevise,
  montantExigible: () => montantExigible,
  motifComptoirFerme: () => motifComptoirFerme,
  motifDuVerrou: () => motifDuVerrou,
  motifIndisponibleAuComptoir: () => motifIndisponibleAuComptoir,
  motifPerime: () => motifPerime,
  motifStockInconnu: () => motifStockInconnu,
  motifsEncaissement: () => motifsEncaissement,
  packagingFactorOf: () => packagingFactorOf,
  panierServable: () => panierServable,
  prixAvecEquivalent: () => prixAvecEquivalent,
  quantiteApresRescan: () => quantiteApresRescan,
  quantiteInitiale: () => quantiteInitiale,
  quantitePerimee: () => quantitePerimee,
  r2: () => r2,
  recalerReglement: () => recalerReglement,
  recapitulatifAffiche: () => recapitulatifAffiche,
  rescanAuRepos: () => rescanAuRepos,
  saisieDeQuantite: () => saisieDeQuantite,
  saleCurrencyTotals: () => saleCurrencyTotals,
  stockVendable: () => stockVendable,
  tendersIn: () => tendersIn,
  totalInSaleCurrency: () => totalInSaleCurrency,
  totauxParDevise: () => totauxParDevise,
  verifierAjout: () => verifierAjout,
  versActive: () => versActive,
  versActiveSansDepasser: () => versActiveSansDepasser
});

// src/pos/basket.ts
function packagingFactorOf(product) {
  return getPackaging(product)?.factor ?? null;
}
function looseQuantityOf(line) {
  const factor = packagingFactorOf(line.product);
  if (!factor || !line.packageQuantity) return line.quantity;
  return roundQuantity(line.quantity - line.packageQuantity * factor);
}
var num = (v) => {
  const n = typeof v === "string" ? parseFloat(v) : Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
};
function lineGross(line) {
  const factor = packagingFactorOf(line.product);
  if (!factor || line.packageQuantity <= 0) {
    return r2(line.quantity * line.unit_price);
  }
  return r2(
    line.packageQuantity * num(line.product.wholesale_price) + looseQuantityOf(line) * line.unit_price
  );
}
function maxGlobalDiscount(lines2) {
  let subtotal = 0;
  let itemDiscount = 0;
  for (const line of lines2) {
    const gross = lineGross(line);
    subtotal += gross;
    itemDiscount += r2(gross * line.discount_percentage / 100);
  }
  return r2(subtotal - itemDiscount);
}
function basketTotals({ lines: lines2, globalDiscountAmount = 0 }) {
  let subtotal = 0;
  let itemDiscount = 0;
  let tax = 0;
  for (const line of lines2) {
    const gross = lineGross(line);
    const discount = r2(gross * line.discount_percentage / 100);
    subtotal += gross;
    itemDiscount += discount;
    if (line.product.is_taxable) {
      tax += r2(r2(gross - discount) * num(line.product.tax_rate) / 100);
    }
  }
  const globalDiscount = r2(Math.min(globalDiscountAmount, r2(subtotal - itemDiscount)));
  return {
    subtotal,
    itemDiscount,
    globalDiscount,
    tax,
    total: r2(subtotal - itemDiscount - globalDiscount + tax)
  };
}
function saleCurrencyTotals({
  lines: lines2,
  currencies,
  invoiceCurrency,
  globalDiscountAmount = 0,
  loyaltyDiscount: loyaltyDiscount2 = 0
}) {
  const cur = invoiceCurrency || currencies.primary;
  const primary = currencies.primary;
  let subtotal = 0;
  let itemDiscount = 0;
  let tax = 0;
  const perLine = [];
  for (const line of lines2) {
    const unit = currencies.convertMoney(line.unit_price, primary, cur);
    const packageUnitPrice = currencies.convertMoney(
      num(line.product.wholesale_price),
      primary,
      cur
    );
    const factor = packagingFactorOf(line.product);
    const gross = factor && line.packageQuantity > 0 ? currencies.round(
      line.packageQuantity * packageUnitPrice + looseQuantityOf(line) * unit,
      cur
    ) : currencies.round(line.quantity * unit, cur);
    const discount = currencies.round(gross * line.discount_percentage / 100, cur);
    subtotal += gross;
    itemDiscount += discount;
    if (line.product.is_taxable) {
      tax += currencies.round((gross - discount) * num(line.product.tax_rate) / 100, cur);
    }
    perLine.push({ gross, discount, unitPrice: unit, packageUnitPrice });
  }
  const { globalDiscount } = basketTotals({ lines: lines2, globalDiscountAmount });
  const globalDisc = currencies.convertMoney(globalDiscount, primary, cur);
  const loyaltyDisc = currencies.convertMoney(loyaltyDiscount2, primary, cur);
  return {
    currency: cur,
    subtotal,
    itemDiscount,
    globalDiscount: globalDisc,
    loyaltyDiscount: loyaltyDisc,
    tax,
    total: currencies.round(subtotal - itemDiscount - globalDisc - loyaltyDisc + tax, cur),
    lines: perLine
  };
}
function totauxParDevise({
  lines: lines2,
  currencies,
  invoiceCurrency
}) {
  const facture = invoiceCurrency || currencies.primary;
  const primary = currencies.primary;
  const par = /* @__PURE__ */ new Map();
  for (const line of lines2) {
    const cur = line.priceCurrency?.trim() || facture;
    const unit = currencies.convertMoney(line.unit_price, primary, cur);
    const packageUnitPrice = currencies.convertMoney(
      num(line.product.wholesale_price),
      primary,
      cur
    );
    const factor = packagingFactorOf(line.product);
    const gross = factor && line.packageQuantity > 0 ? currencies.round(
      line.packageQuantity * packageUnitPrice + looseQuantityOf(line) * unit,
      cur
    ) : currencies.round(line.quantity * unit, cur);
    const discount = currencies.round(gross * line.discount_percentage / 100, cur);
    const taxe = line.product.is_taxable ? currencies.round((gross - discount) * num(line.product.tax_rate) / 100, cur) : 0;
    const acc = par.get(cur) ?? {
      currency: cur,
      subtotal: 0,
      itemDiscount: 0,
      tax: 0,
      total: 0
    };
    acc.subtotal += gross;
    acc.itemDiscount += discount;
    acc.tax += taxe;
    acc.total = currencies.round(acc.subtotal - acc.itemDiscount + acc.tax, cur);
    par.set(cur, acc);
  }
  return [...par.values()].sort((a, b) => a.currency.localeCompare(b.currency));
}
function totalInSaleCurrency(input) {
  return saleCurrencyTotals(input).total;
}
function tendersIn(tenders, currencies, target) {
  return currencies.round(
    tenders.reduce((s, t) => s + currencies.convert(num(t.amount), t.currency, target), 0),
    target
  );
}
function monnaieARendre({
  tenders,
  total,
  invoiceCurrency,
  changeCurrency,
  currencies
}) {
  if (tendersIn(tenders, currencies, invoiceCurrency) < total - MONEY_EPS) return 0;
  const remis = tenders.reduce(
    (s, t) => s + currencies.convert(num(t.amount), t.currency, changeCurrency),
    0
  );
  const du = currencies.convert(total, invoiceCurrency, changeCurrency);
  const monnaie = currencies.round(remis - du, changeCurrency);
  return monnaie > 0 ? monnaie : 0;
}

// src/pos/loyalty.ts
function maxLoyaltyAmount(grossTotal, program) {
  const ceiling = Number(program?.max_redemption_percent_ceiling);
  const safeCeiling = Number.isFinite(ceiling) && ceiling > 0 ? ceiling : 70;
  const pct = Number(program?.max_redemption_percent);
  const safePct = Number.isFinite(pct) && pct > 0 ? Math.min(pct, safeCeiling) : safeCeiling;
  return r2(grossTotal * safePct / 100);
}
function maxUsableCredit(grossTotal, balance, program) {
  return r2(Math.min(Math.max(balance, 0), maxLoyaltyAmount(grossTotal, program)));
}
function loyaltyDiscount(grossTotal, creditToUse, program) {
  if (!program?.is_active || creditToUse <= 0) return 0;
  return r2(Math.min(creditToUse, maxLoyaltyAmount(grossTotal, program)));
}
function loyaltyEarned(grossTotal, program) {
  if (!program?.is_active) return 0;
  const pct = Number(program?.earn_percent);
  if (!Number.isFinite(pct) || pct <= 0) return 0;
  if (!(grossTotal > 0)) return 0;
  return r2(grossTotal * pct / 100);
}

// src/pos/credit.ts
var num2 = (v) => {
  const n = typeof v === "string" ? parseFloat(v) : Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
};
function evaluateCredit(customer, netTotal, paidInPrimary, formatMoney2 = (a) => formatPrice(a)) {
  if (!customer) return null;
  const creditLimit = num2(customer.credit_limit);
  const currentBalance = num2(customer.current_balance);
  const creditInPrimary = Math.max(0, netTotal - paidInPrimary);
  const projectedBalance = currentBalance + creditInPrimary;
  const notAllowed = customer.allow_credit === false;
  const overLimit = creditLimit > 0 && projectedBalance > creditLimit;
  return {
    creditLimit,
    currentBalance,
    creditInPrimary,
    projectedBalance,
    notAllowed,
    overLimit,
    blocked: notAllowed || overLimit,
    reason: notAllowed ? `${customer.name || "Ce client"} n'est pas autoris\xE9 \xE0 acheter \xE0 cr\xE9dit.` : overLimit ? `Limite de cr\xE9dit d\xE9pass\xE9e. Limite : ${formatMoney2(creditLimit)}, dette actuelle : ${formatMoney2(currentBalance)}, total projet\xE9 : ${formatMoney2(projectedBalance)}.` : null
  };
}

// src/pos/payload.ts
var num3 = (v) => {
  const n = typeof v === "string" ? parseFloat(v) : Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
};
function buildSalePayload(input) {
  const {
    lines: lines2,
    currencies,
    invoiceCurrency,
    changeCurrency,
    globalDiscountAmount = 0,
    tenders,
    warehouse,
    customer,
    isCredit = false,
    dueDate,
    loyaltyProgram,
    loyaltyToUse = 0,
    isPos = true
  } = input;
  const primary = currencies.primary;
  const cur = invoiceCurrency;
  const items = lines2.map((line) => {
    const ligneCur = line.priceCurrency?.trim() || cur;
    const base = {
      product: line.product.id,
      unit_price: currencies.convertMoney(line.unit_price, primary, ligneCur),
      discount_percentage: r2(line.discount_percentage),
      ...ligneCur === cur ? {} : { price_currency: ligneCur }
    };
    if (packagingFactorOf(line.product)) {
      return {
        ...base,
        package_quantity: line.packageQuantity,
        loose_quantity: looseQuantityOf(line),
        package_unit_price: currencies.convertMoney(
          num3(line.product.wholesale_price),
          primary,
          ligneCur
        )
      };
    }
    return { ...base, quantity: line.quantity };
  });
  const payments = tenders.filter((t) => num3(t.amount) > 0 && t.method).map((t) => ({
    payment_method: t.method,
    tendered_amount: currencies.round(num3(t.amount), t.currency),
    currency: t.currency,
    // Taux : devise de la vente pour 1 unité de la devise du règlement.
    ...t.currency === cur ? {} : { exchange_rate: currencies.rateOf(t.currency) / currencies.rateOf(cur) },
    ...t.reference ? { reference: t.reference } : {}
  }));
  const { total, globalDiscount } = basketTotals({ lines: lines2, globalDiscountAmount });
  const discount = loyaltyDiscount(total, loyaltyToUse, loyaltyProgram);
  return {
    ...warehouse ? { warehouse } : {},
    ...customer ? { customer } : {},
    sale_type: isCredit ? "credit" : "retail",
    ...isCredit && dueDate ? { due_date: dueDate } : {},
    global_discount_amount: currencies.convertMoney(globalDiscount, primary, cur),
    discount_percentage: 0,
    currency: cur,
    exchange_rate: currencies.rateOf(cur),
    change_currency: changeCurrency || cur,
    is_pos: isPos,
    items,
    payments,
    // Part de cagnotte employée, en devise PRINCIPALE. Le serveur plafonne et
    // convertit lui-même. On envoie la remise RETENUE et non la saisie brute :
    // le corps doit dire exactement ce que le caissier a vu, et `loyaltyToUse`
    // peut dépasser le plafond que `loyaltyDiscount` vient d'appliquer.
    ...discount > 0 ? { loyalty_amount_used: discount } : {}
  };
}

// src/pos/stock.ts
var num4 = (v) => {
  const n = typeof v === "string" ? parseFloat(v) : Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
};
function ligneDe(lines2, productId) {
  return lines2.find((l) => l.product.id === productId);
}
function inCart(lines2, productId) {
  return ligneDe(lines2, productId)?.quantity ?? 0;
}
function quantitePerimee(product) {
  const perime = num4(product.stock_expired);
  if (perime <= 0) return 0;
  return roundQuantity(Math.min(perime, Math.max(0, num4(product.stock_quantity))));
}
function stockVendable(product) {
  return roundQuantity(Math.max(0, num4(product.stock_quantity) - quantitePerimee(product)));
}
function addableBase(product, lines2) {
  if (!product.track_inventory) return null;
  return Math.max(0, stockVendable(product) - inCart(lines2, product.id));
}
function addableChannels(product, lines2, options = {}) {
  if (product.stock_loose === null || product.stock_loose === void 0) {
    return { sealed: null, loose: null };
  }
  const stock = {
    sealed: product.stock_packages === null || product.stock_packages === void 0 ? null : num4(product.stock_packages),
    loose: num4(product.stock_loose)
  };
  const factor = packagingFactorOf(product);
  if (options.ignoreCartLine || !factor) return stock;
  const line = ligneDe(lines2, product.id);
  if (!line) return stock;
  return remainingChannels(
    stock,
    { packages: line.packageQuantity, loose: looseQuantityOf(line) },
    factor
  );
}
function addableSealed(product, lines2, options = {}) {
  if (!product.track_inventory) return null;
  return addableChannels(product, lines2, options).sealed;
}
function addableLoose(product, lines2, options = {}) {
  return addableChannels(product, lines2, options).loose;
}
function verifierAjout(product, lines2, saisie) {
  const factor = packagingFactorOf(product);
  const packages = factor ? Math.max(0, roundQuantity(saisie.packages)) : 0;
  const loose = Math.max(0, roundQuantity(saisie.loose));
  const quantity = factor ? roundQuantity(packages * factor + loose) : loose;
  const nom = product.name || "Cet article";
  const base = { quantity, packageQuantity: packages };
  if (quantity < MIN_QUANTITY) {
    return { ...base, ok: false, cause: "quantite", raison: "Indiquez une quantit\xE9." };
  }
  if (quantity > MAX_QUANTITY) {
    return {
      ...base,
      ok: false,
      cause: "maximum",
      raison: `Quantit\xE9 trop grande : au plus ${formatQuantity(MAX_QUANTITY)}.`
    };
  }
  const dejaAuPanier = inCart(lines2, product.id);
  const borne = addableBase(product, lines2);
  if (borne !== null && quantity > borne) {
    const total = num4(product.stock_quantity);
    const perime = quantitePerimee(product);
    if (perime > 0 && quantity + dejaAuPanier <= total) {
      return {
        ...base,
        ok: false,
        cause: "perime",
        raison: motifPerime(nom, perime, stockVendable(product))
      };
    }
    return {
      ...base,
      ok: false,
      cause: "rupture",
      raison: dejaAuPanier > 0 ? `Stock insuffisant pour ${nom} : ${formatQuantity(total)} en stock, ${formatQuantity(dejaAuPanier)} d\xE9j\xE0 au panier.` : `Stock insuffisant pour ${nom} : ${formatQuantity(total)} en stock.`
    };
  }
  if (packages > 0) {
    const scelles = addableSealed(product, lines2);
    if (scelles !== null && packages > scelles) {
      const mot = product.packaging_unit_name?.trim() || "contenant";
      return {
        ...base,
        ok: false,
        cause: "scelles",
        raison: `Il ne reste que ${formatQuantity(scelles)} ${mot}${scelles > 1 ? "s" : ""} en scell\xE9 pour ${nom}.`
      };
    }
  }
  return { ...base, ok: true, cause: null, raison: null };
}
function motifPerime(nomArticle, perime, vendable) {
  return `${nomArticle} : ${formatQuantity(perime)} en stock p\xE9rim\xE9, qui ne se vend pas. Vendable : ${formatQuantity(vendable)}.`;
}
function motifDuVerrou(nomArticle, reference) {
  const session = reference ? ` (${reference})` : "";
  return `${nomArticle} est bloqu\xE9 par un inventaire en cours${session}. Attendez la fin de l'inventaire pour l'encaisser.`;
}
function motifIndisponibleAuComptoir(nomArticle) {
  return `${nomArticle} n'est pas disponible dans cet entrep\xF4t : retirez-le du panier pour encaisser.`;
}
function motifStockInconnu(nomArticle) {
  return `Aucun stock de ${nomArticle} dans cet entrep\xF4t : enregistrez une entr\xE9e de stock avant de l'encaisser.`;
}
var stockInconnu = (p) => Boolean(p.track_inventory) && (p.stock_quantity === null || p.stock_quantity === void 0);
function lignesEnRupture(lines2, options = {}) {
  const ruptures = [];
  lines2.forEach((ligne, index) => {
    if (ligne.quantity < MIN_QUANTITY) return;
    const name = ligne.product.name || "Cet article";
    const base = { index, productId: ligne.product.id, name };
    const reference = options.verrous?.get(ligne.product.id);
    if (reference !== void 0) {
      ruptures.push({ ...base, cause: "verrou", raison: motifDuVerrou(name, reference) });
      return;
    }
    if (options.indisponibles?.has(ligne.product.id)) {
      ruptures.push({ ...base, cause: "indisponible", raison: motifIndisponibleAuComptoir(name) });
      return;
    }
    const autres = lines2.filter((_, i) => i !== index);
    const verdict = verifierAjout(ligne.product, autres, {
      packages: ligne.packageQuantity,
      loose: looseQuantityOf(ligne)
    });
    if (verdict.ok || verdict.raison === null) return;
    if (stockInconnu(ligne.product)) {
      ruptures.push({ ...base, cause: "stock-inconnu", raison: motifStockInconnu(name) });
      return;
    }
    ruptures.push({
      ...base,
      cause: verdict.cause === "perime" ? "perime" : "rupture",
      raison: verdict.raison
    });
  });
  return ruptures;
}
function motifsEncaissement(lines2, options = {}) {
  return lignesEnRupture(lines2, options).map((r) => r.raison);
}
function panierServable(lines2, options = {}) {
  return lignesEnRupture(lines2, options).length === 0;
}

// src/pos/quantite-initiale.ts
function canalParDefaut(packaging) {
  return packaging?.packageOnly ? "package" : "retail";
}
function proposer(canal, alerteSiUn) {
  const motif = alerteSiUn(canal);
  if (motif) return { canal, packages: 0, loose: 0, proposee: false, motifVide: motif };
  return {
    canal,
    packages: canal === "package" ? 1 : 0,
    loose: canal === "retail" ? 1 : 0,
    proposee: true,
    motifVide: null
  };
}
function quantiteInitiale({
  packaging,
  initiale,
  alerteSiUn
}) {
  const packages = Math.max(0, initiale?.packages ?? 0);
  const loose = Math.max(0, initiale?.loose ?? 0);
  if (packages > 0 || loose > 0) {
    const canal = packaging && (packaging.packageOnly || packages > 0 && loose === 0) ? "package" : "retail";
    return { canal, packages, loose, proposee: false, motifVide: null };
  }
  return proposer(canalParDefaut(packaging), alerteSiUn);
}
function basculerCanal(etat, canal, alerteSiUn) {
  if (canal === etat.canal) return etat;
  if (etat.proposee || etat.motifVide !== null && etat.packages === 0 && etat.loose === 0) {
    return proposer(canal, alerteSiUn);
  }
  return { ...etat, canal, motifVide: null };
}
function saisieDeQuantite(n) {
  const q = roundQuantity(n);
  return q >= MIN_QUANTITY ? String(q).replace(".", ",") : "";
}

// src/pos/douchette.ts
var ECART_MAX_MS = 40;
var ECART_ENTREE_MAX_MS = 120;
var LONGUEUR_MIN = 4;
var DOUCHETTE_AU_REPOS = { tampon: "", dernier: null };
function frapper(etat, touche, instant) {
  const ecart = etat.dernier == null ? Infinity : instant - etat.dernier;
  if (touche === "Enter") {
    const code = etat.tampon.length >= LONGUEUR_MIN && ecart <= ECART_ENTREE_MAX_MS ? etat.tampon : null;
    return { etat: DOUCHETTE_AU_REPOS, code };
  }
  if (touche.length !== 1) return { etat, code: null };
  const tampon = ecart <= ECART_MAX_MS ? etat.tampon + touche : touche;
  return { etat: { tampon, dernier: instant }, code: null };
}
function candidatsDuScan(code, valeurDuChamp) {
  const complet = (valeurDuChamp ?? "").trim();
  if (complet && complet !== code && complet.endsWith(code)) return [code, complet];
  return [code];
}
function rescanAuRepos() {
  return { douchette: DOUCHETTE_AU_REPOS, avant: null, brut: "", dernier: null };
}
function frapperDansLaSaisie(etat, touche, instant, courant) {
  const r = frapper(etat.douchette, touche, instant);
  if (touche === "Enter") {
    const scan = r.code && etat.avant !== null ? { candidats: candidatsDuScan(r.code, etat.brut), avant: etat.avant } : null;
    return { etat: rescanAuRepos(), scan };
  }
  if (touche.length !== 1) return { etat: { ...etat, douchette: r.etat }, scan: null };
  const pause = etat.dernier == null || instant - etat.dernier > ECART_ENTREE_MAX_MS;
  return {
    etat: {
      douchette: r.etat,
      avant: pause ? courant : etat.avant,
      brut: (pause ? "" : etat.brut) + touche,
      dernier: instant
    },
    scan: null
  };
}
function estLeMemeArticle(candidats, article) {
  const codes = [article.barcode, article.sku].map((c) => (c ?? "").trim().toLowerCase()).filter(Boolean);
  return candidats.some((c) => codes.includes(c.trim().toLowerCase()));
}
function quantiteApresRescan(valeur) {
  const base = Number.isFinite(valeur) && valeur > 0 ? valeur : 0;
  return roundQuantity(base + 1);
}

// src/pos/affichage-devise.ts
function devisesAffichables(money) {
  const autres = money.currencies.map((c) => c.currency_code).filter((c) => c && c !== money.primaryCode);
  return [money.primaryCode, ...[...new Set(autres)].sort()];
}
function deviseEquivalente(money) {
  const actives = new Set(
    money.currencies.filter((c) => c.is_active !== false).map((c) => c.currency_code)
  );
  return devisesAffichables(money).find((c) => c !== money.primaryCode && actives.has(c)) ?? null;
}
function prixAvecEquivalent(prix, money) {
  const facture = money.money(prix, money.primaryCode);
  const cible = deviseEquivalente(money);
  if (!cible) return { facture, equivalent: null };
  return {
    facture,
    equivalent: money.money(money.convMoney(prix, money.primaryCode, cible), cible)
  };
}

// src/pos/carte.ts
var SEUIL_PAR_DEFAUT = 5;
function etatDeLaCarte(article, auPanier = 0) {
  if (article.verrou_inventaire !== null) return "verrouille";
  if (!article.track_inventory) return "non_suivi";
  if (article.stock_quantity === null) return "aucun";
  const restant = roundQuantity(article.stock_quantity - auPanier);
  if (restant <= 0) return "epuise";
  const seuil = parseFloat(article.reorder_point ?? "") || SEUIL_PAR_DEFAUT;
  return restant <= seuil ? "bas" : "ok";
}
function symboleUtile(symbole, nom) {
  const s = symbole?.trim();
  if (!s) return null;
  return nom.trim().toLowerCase().startsWith(s.toLowerCase()) ? null : s;
}
function quantite(n, symbole, mot, court) {
  const abrege = court ? symboleUtile(symbole, mot) : null;
  return abrege ? `${formatQuantity(n)} ${abrege}` : formatUnitQuantity(n, mot);
}
function libelleDuBandeau(article, court = false) {
  if (!article.track_inventory) return "Non suivi";
  if (article.stock_quantity === null) return "Aucun stock";
  const conditionnement = getPackaging(article);
  const scelles = article.stock_packages;
  const detail = article.stock_loose;
  if (conditionnement && scelles !== null && detail !== null) {
    const parts = [];
    if (scelles > 0) {
      parts.push(quantite(scelles, article.packaging_unit_symbol, conditionnement.packageWord, court));
    }
    if (detail > 0) {
      parts.push(quantite(detail, article.unit_symbol, conditionnement.retailWord, court));
    }
    return parts.length > 0 ? parts.join(" + ") : "\xC9puis\xE9";
  }
  if (article.stock_quantity <= 0) return "\xC9puis\xE9";
  return quantite(article.stock_quantity, article.unit_symbol, article.unit_name || "unit\xE9", court);
}
function lieuDeLArticle(article, entrepot) {
  if (article.stock_quantity === null) return "-";
  const emplacements = article.emplacement?.split(",").map((e) => e.trim()).filter(Boolean) ?? [];
  const parts = [...emplacements, entrepot?.trim()].filter(Boolean);
  return parts.length > 0 ? parts.join(" \xB7 ") : "-";
}

// src/pos/entrepot-de-vente.ts
function depotAServir(actionnables, retenu) {
  if (actionnables.length === 0) return null;
  const memorise = retenu ? actionnables.find((d) => d.id === retenu) : void 0;
  if (memorise) return memorise;
  return actionnables.length === 1 ? actionnables[0] : null;
}
function choixOffert(actionnables) {
  return actionnables.length > 1;
}
function motifComptoirFerme(actionnables, depot) {
  if (actionnables.length === 0) return "aucun-entrepot";
  return depot ? null : "entrepot-a-choisir";
}
var PHRASES_COMPTOIR_FERME = {
  "aucun-entrepot": "Aucun entrep\xF4t ne vous est affect\xE9 : demandez \xE0 votre g\xE9rant de vous en affecter un pour pouvoir vendre.",
  "entrepot-a-choisir": "Choisissez l'entrep\xF4t que vous servez pour commencer \xE0 vendre."
};

// src/pos/encaissement-affichage.ts
function montantExigible(e) {
  const converti = e.convertirBrut(
    e.totalFacture,
    e.deviseFacture,
    e.deviseReglement
  );
  const facteur = Math.pow(10, e.decimalesDe(e.deviseReglement));
  const produit = converti * facteur;
  const entier = Math.round(produit);
  return (Math.abs(produit - entier) < MONEY_EPS ? entier : Math.ceil(produit)) / facteur;
}
function recalerReglement(e) {
  if (e.mode === "credit") return null;
  return String(montantExigible(e));
}
function montantApresBasculeDevise(e) {
  const converti = convertirSaisie(e.saisie, e.deviseAvant, e.deviseReglement, {
    convertir: e.convertirArrondi,
    decimales: e.decimalesDe
  });
  if (e.mode === "credit") return converti;
  const solde = (montant, devise) => {
    const lu = lireNombre(montant);
    if (!lu.ok || lu.valeur == null) return false;
    return e.convertirArrondi(lu.valeur, devise, e.deviseFacture) + MONEY_EPS >= e.totalFacture;
  };
  if (!solde(e.saisie, e.deviseAvant)) return converti;
  if (solde(converti, e.deviseReglement)) return converti;
  return String(montantExigible(e));
}
function deviseNonActive(active, devisesActives) {
  const distinctes = [...new Set(devisesActives)];
  if (distinctes.length !== 2 || !distinctes.includes(active)) return null;
  return distinctes.find((c) => c !== active) ?? null;
}
function versActive(montant, depuis, a) {
  return depuis === a.deviseActive ? montant : a.convertirArrondi(montant, depuis, a.deviseActive);
}
function versActiveSansDepasser(montant, depuis, a) {
  if (depuis === a.deviseActive) return montant;
  const facteur = Math.pow(10, a.decimalesDe(a.deviseActive));
  const produit = a.convertirBrut(montant, depuis, a.deviseActive) * facteur;
  const tolerance = Math.max(MONEY_EPS, Math.abs(produit) * 1e-8);
  const plancher = Math.floor(produit);
  return (produit - plancher > 1 - tolerance ? plancher + 1 : plancher) / facteur;
}
function recapitulatifAffiche(e) {
  const ligne = (m) => versActive(m, e.deviseFacture, e);
  const autre = deviseNonActive(e.deviseActive, e.devisesActives);
  return {
    devise: e.deviseActive,
    sousTotal: ligne(e.facture.subtotal),
    remisesArticles: ligne(e.facture.itemDiscount),
    remise: ligne(e.facture.globalDiscount),
    cagnotte: ligne(e.facture.loyaltyDiscount),
    taxe: ligne(e.facture.tax),
    total: montantExigible({
      totalFacture: e.totalFacture,
      deviseFacture: e.deviseFacture,
      deviseReglement: e.deviseActive,
      convertirBrut: e.convertirBrut,
      decimalesDe: e.decimalesDe
    }),
    equivalent: autre ? {
      // L'autre devise est la FACTURE : c'est son total exact qu'on écrit,
      // pas une conversion aller-retour.
      montant: autre === e.deviseFacture ? e.totalFacture : e.convertirArrondi(e.totalFacture, e.deviseFacture, autre),
      devise: autre
    } : null,
    convertie: e.deviseActive !== e.deviseFacture
  };
}
function manqueAffiche(manque, a) {
  if (manque <= 0) return 0;
  return montantExigible({
    totalFacture: manque,
    deviseFacture: a.deviseFacture,
    deviseReglement: a.deviseActive,
    convertirBrut: a.convertirBrut,
    decimalesDe: a.decimalesDe
  });
}
function cagnotteVersPrincipale(e) {
  const enPrincipale = e.deviseActive === e.principale ? e.saisie : e.arrondir(e.convertirBrut(e.saisie, e.deviseActive, e.principale), e.principale);
  return Math.max(0, Math.min(enPrincipale, e.plafond));
}
function libelleDuTaux(deviseRecue, deviseFacture, convertirArrondi, argent) {
  const [forte, faible] = convertirArrondi(1, deviseRecue, deviseFacture) >= 1 ? [deviseRecue, deviseFacture] : [deviseFacture, deviseRecue];
  return `1 ${forte} = ${argent(convertirArrondi(1, forte, faible), faible)}`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
  pos,
  proposeSoiMeme,
  proposeTousLesEntrepots,
  proposeTousLesUtilisateurs,
  proposeTouteLEquipe,
  proposerCreation,
  r2,
  rangDuJour,
  receipt,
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
});
//# sourceMappingURL=index.cjs.map