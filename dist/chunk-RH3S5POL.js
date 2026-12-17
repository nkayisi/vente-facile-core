import {
  pluralizeUnit
} from "./chunk-B5W4KJNN.js";
import {
  __export
} from "./chunk-PZ5AY32C.js";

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
  const decimalsOf = (code) => {
    const c = find(code);
    if (c && c.currency_decimal_places != null) return c.currency_decimal_places;
    return fallback.decimal_places ?? 2;
  };
  const symbolOf = (code) => find(code)?.currency_symbol || (code === fallback.code ? fallback.symbol || code : code);
  const round = (amount, code) => {
    const f = Math.pow(10, decimalsOf(code));
    return Math.round((amount + Number.EPSILON) * f) / f;
  };
  const convert = (amount, from, to) => {
    if (!amount || from === to) return amount;
    return amount * rateOf(from) / rateOf(to);
  };
  const amountOnly = (amount, code) => {
    const n = typeof amount === "string" ? parseFloat(amount) : amount;
    return formatNumberFr(isNaN(n) ? 0 : n, decimalsOf(code));
  };
  return {
    primary,
    rateOf,
    decimalsOf,
    symbolOf,
    round,
    convert,
    convertMoney: (amount, from, to) => round(convert(amount, from, to), to),
    amountOnly,
    money: (amount, code) => `${amountOnly(amount, code)} ${symbolOf(code)}`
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
function maxGlobalDiscount(lines) {
  let subtotal = 0;
  let itemDiscount = 0;
  for (const line of lines) {
    const gross = lineGross(line);
    subtotal += gross;
    itemDiscount += r2(gross * line.discount_percentage / 100);
  }
  return r2(subtotal - itemDiscount);
}
function basketTotals({ lines, globalDiscountAmount = 0 }) {
  let subtotal = 0;
  let itemDiscount = 0;
  let tax = 0;
  for (const line of lines) {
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
  lines,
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
  for (const line of lines) {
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
  const { globalDiscount } = basketTotals({ lines, globalDiscountAmount });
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
  lines,
  currencies,
  invoiceCurrency
}) {
  const facture = invoiceCurrency || currencies.primary;
  const primary = currencies.primary;
  const par = /* @__PURE__ */ new Map();
  for (const line of lines) {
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

// src/pos/credit.ts
var num2 = (v) => {
  const n = typeof v === "string" ? parseFloat(v) : Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
};
function evaluateCredit(customer, netTotal, paidInPrimary, formatMoney = (a) => formatPrice(a)) {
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
    reason: notAllowed ? `${customer.name || "Ce client"} n'est pas autoris\xE9 \xE0 acheter \xE0 cr\xE9dit.` : overLimit ? `Limite de cr\xE9dit d\xE9pass\xE9e. Limite : ${formatMoney(creditLimit)}, dette actuelle : ${formatMoney(currentBalance)}, total projet\xE9 : ${formatMoney(projectedBalance)}.` : null
  };
}

// src/pos/payload.ts
var num3 = (v) => {
  const n = typeof v === "string" ? parseFloat(v) : Number(v ?? 0);
  return Number.isFinite(n) ? n : 0;
};
function buildSalePayload(input) {
  const {
    lines,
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
  const items = lines.map((line) => {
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
  const { total, globalDiscount } = basketTotals({ lines, globalDiscountAmount });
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
function ligneDe(lines, productId) {
  return lines.find((l) => l.product.id === productId);
}
function inCart(lines, productId) {
  return ligneDe(lines, productId)?.quantity ?? 0;
}
function quantitePerimee(product) {
  const perime = num4(product.stock_expired);
  if (perime <= 0) return 0;
  return roundQuantity(Math.min(perime, Math.max(0, num4(product.stock_quantity))));
}
function stockVendable(product) {
  return roundQuantity(Math.max(0, num4(product.stock_quantity) - quantitePerimee(product)));
}
function addableBase(product, lines) {
  if (!product.track_inventory) return null;
  return Math.max(0, stockVendable(product) - inCart(lines, product.id));
}
function addableChannels(product, lines, options = {}) {
  if (product.stock_loose === null || product.stock_loose === void 0) {
    return { sealed: null, loose: null };
  }
  const stock = {
    sealed: product.stock_packages === null || product.stock_packages === void 0 ? null : num4(product.stock_packages),
    loose: num4(product.stock_loose)
  };
  const factor = packagingFactorOf(product);
  if (options.ignoreCartLine || !factor) return stock;
  const line = ligneDe(lines, product.id);
  if (!line) return stock;
  return remainingChannels(
    stock,
    { packages: line.packageQuantity, loose: looseQuantityOf(line) },
    factor
  );
}
function addableSealed(product, lines, options = {}) {
  if (!product.track_inventory) return null;
  return addableChannels(product, lines, options).sealed;
}
function addableLoose(product, lines, options = {}) {
  return addableChannels(product, lines, options).loose;
}
function verifierAjout(product, lines, saisie) {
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
  const dejaAuPanier = inCart(lines, product.id);
  const borne = addableBase(product, lines);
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
    const scelles = addableSealed(product, lines);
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
function lignesEnRupture(lines, options = {}) {
  const ruptures = [];
  lines.forEach((ligne, index) => {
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
    const autres = lines.filter((_, i) => i !== index);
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
function motifsEncaissement(lines, options = {}) {
  return lignesEnRupture(lines, options).map((r) => r.raison);
}
function panierServable(lines, options = {}) {
  return lignesEnRupture(lines, options).length === 0;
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

export {
  NNBSP,
  monthShort,
  monthLong,
  weekdayLong,
  formatNumberFr,
  formatFixedFr,
  formatDateFr,
  formatDateTimeFr,
  formatTimeFr,
  setDefaultCurrency,
  getDefaultCurrency,
  formatPrice,
  formatNumber,
  formatDecimal,
  formatPriceValue,
  formatPercent,
  formatDate,
  formatDateTime,
  MONEY_EPS,
  r2,
  createCurrencyTable,
  createMoneyHelpers,
  QUANTITY_DECIMALS,
  QUANTITY_INTEGER_DIGITS,
  MAX_QUANTITY,
  MIN_QUANTITY,
  roundQuantity,
  formatQuantity,
  formatUnitQuantity,
  getPackaging,
  splitPackaged,
  formatPackaged,
  formatPackagedSplit,
  formatPackagedDifference,
  toBaseQuantity,
  remainingChannels,
  availableSplit,
  availableBase,
  lireNombre,
  convertirSaisie,
  montrerConversion,
  packagingFactorOf,
  looseQuantityOf,
  lineGross,
  maxGlobalDiscount,
  basketTotals,
  saleCurrencyTotals,
  totauxParDevise,
  totalInSaleCurrency,
  tendersIn,
  monnaieARendre,
  maxLoyaltyAmount,
  maxUsableCredit,
  loyaltyDiscount,
  loyaltyEarned,
  evaluateCredit,
  buildSalePayload,
  inCart,
  quantitePerimee,
  stockVendable,
  addableBase,
  addableChannels,
  addableSealed,
  addableLoose,
  verifierAjout,
  motifPerime,
  motifDuVerrou,
  motifIndisponibleAuComptoir,
  motifStockInconnu,
  lignesEnRupture,
  motifsEncaissement,
  panierServable,
  canalParDefaut,
  quantiteInitiale,
  basculerCanal,
  saisieDeQuantite,
  ECART_MAX_MS,
  ECART_ENTREE_MAX_MS,
  LONGUEUR_MIN,
  DOUCHETTE_AU_REPOS,
  frapper,
  candidatsDuScan,
  rescanAuRepos,
  frapperDansLaSaisie,
  estLeMemeArticle,
  quantiteApresRescan,
  devisesAffichables,
  deviseEquivalente,
  prixAvecEquivalent,
  etatDeLaCarte,
  libelleDuBandeau,
  lieuDeLArticle,
  depotAServir,
  choixOffert,
  motifComptoirFerme,
  PHRASES_COMPTOIR_FERME,
  montantExigible,
  recalerReglement,
  montantApresBasculeDevise,
  deviseNonActive,
  versActive,
  versActiveSansDepasser,
  recapitulatifAffiche,
  manqueAffiche,
  cagnotteVersPrincipale,
  libelleDuTaux,
  pos_exports
};
//# sourceMappingURL=chunk-RH3S5POL.js.map