// GERADO a partir de QUARK-SAAS-V3-main/src/lib/quick-estimate.ts (mesmo motor das propostas). Não editar à mão.
// Atualizar: no repo do SaaS, npm run build:lp-estimate

// src/lib/defaults.ts
var MACEIO_TARIFF = 1.1;
var effectiveTariff = (t) => t && t >= 1 ? t : MACEIO_TARIFF;
var DEFAULT_INPUTS = {
  kitPrice: 0,
  inverterBrand: "",
  inverterModel: "",
  inverterPowerKw: 0,
  inverterQty: 1,
  moduleBrand: "",
  moduleModel: "",
  modulePowerW: 0,
  moduleQty: 0,
  structureType: "Telhado cer\xE2mico",
  moduleImage: "",
  inverterImage: "",
  laborPerModule: 110,
  electricalPerKwp: 120,
  extraCosts: [],
  commission: { mode: "percent", value: 5 },
  tax: { mode: "percent", value: 6 },
  profit: { mode: "percent", value: 20 },
  discount: 0,
  roundTo: 0,
  consumptionKwh: 0,
  tariff: MACEIO_TARIFF,
  connectionType: "bi",
  generationFactor: 125,
  sunHours: 5,
  performanceRatio: 0.8,
  tariffIncrease: 6,
  degradation: 0.5,
  selfConsumption: 30,
  fioBTariff: 0.28,
  publicLighting: 25,
  financingRate: 1.49,
  financingTerms: [12, 24, 36, 48, 60, 72],
  cardInstallments: 12,
  cardRate: 1.99,
  validityDays: 10,
  installationDays: 40,
  paymentNotes: "",
  notes: ""
};

// src/lib/pricing.ts
var MONTHS = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
var SEASONAL_RAW = [1.1, 1.09, 1.02, 0.94, 0.86, 0.82, 0.87, 0.97, 0.99, 1.05, 1.1, 1.12];
var SEASONAL_MEAN = SEASONAL_RAW.reduce((a, b) => a + b, 0) / 12;
var SEASONAL = SEASONAL_RAW.map((f) => f / SEASONAL_MEAN);
var DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var AVAILABILITY_KWH = { mono: 30, bi: 50, tri: 100 };
var n = (v) => typeof v === "number" && Number.isFinite(v) ? v : 0;
var GRID_EMISSION_T_PER_MWH = 0.0385;
var CO2_PER_TREE_T_YEAR = 72e-4;
var FIO_B_SCHEDULE = { 2023: 0.15, 2024: 0.3, 2025: 0.45, 2026: 0.6, 2027: 0.75, 2028: 0.9 };
function fioBFactor(year) {
  if (year <= 2022) return 0;
  return FIO_B_SCHEDULE[year] ?? 1;
}
function solarBill(p) {
  const selfConsumedKwh = Math.min(p.generation * p.selfPct, p.consumption);
  const gridKwh = p.consumption - selfConsumedKwh;
  const injectedKwh = p.generation - selfConsumedKwh;
  const compensatedKwh = Math.min(injectedKwh, gridKwh);
  const energyCharge = (gridKwh - compensatedKwh) * p.tariff;
  const fioBCharge = compensatedKwh * p.fioB * p.fioBPct;
  const minimum = p.availabilityKwh * p.tariff;
  const minimumTopUp = Math.max(0, minimum - energyCharge - fioBCharge);
  return {
    energyCharge,
    fioBCharge,
    minimumTopUp,
    publicLighting: p.publicLighting,
    total: energyCharge + fioBCharge + minimumTopUp + p.publicLighting,
    selfConsumedKwh,
    injectedKwh,
    compensatedKwh,
    gridKwh
  };
}
function calcEnergy(i, investment, startYear = (/* @__PURE__ */ new Date()).getFullYear()) {
  const powerKwp = n(i.modulePowerW) * n(i.moduleQty) / 1e3;
  const pr = n(i.performanceRatio) || 0.8;
  const hsp = n(i.sunHours);
  const consumption = n(i.consumptionKwh);
  const tariff = n(i.tariff);
  const fioB = n(i.fioBTariff);
  const lighting = n(i.publicLighting);
  const selfPct = Math.min(100, Math.max(0, n(i.selfConsumption))) / 100;
  const availabilityKwh = AVAILABILITY_KWH[i.connectionType] ?? 50;
  const inc = n(i.tariffIncrease) / 100;
  const deg = n(i.degradation) / 100;
  const genFactor = n(i.generationFactor) > 0 ? n(i.generationFactor) : hsp * pr * 30.4;
  const dailyGenPerKwp = genFactor / 30.41;
  const monthly = MONTHS.map((month, idx) => ({
    month,
    generation: Math.round(powerKwp * dailyGenPerKwp * SEASONAL[idx] * DAYS[idx]),
    consumption: Math.round(consumption)
  }));
  const annualGeneration = monthly.reduce((s, m) => s + m.generation, 0);
  const monthlyGeneration = annualGeneration / 12;
  const billFor = (yearIdx) => {
    const esc = Math.pow(1 + inc, yearIdx);
    const degFactor = Math.pow(1 - deg, yearIdx);
    const firstMonthGen = (monthly[0]?.generation || monthlyGeneration) * degFactor;
    const afterFirst = solarBill({
      consumption,
      generation: firstMonthGen,
      tariff: tariff * esc,
      fioB: fioB * esc,
      fioBPct: fioBFactor(startYear + yearIdx),
      selfPct,
      availabilityKwh,
      publicLighting: lighting * esc
    });
    let annualBefore = 0;
    let annualAfter = 0;
    for (let m = 0; m < 12; m++) {
      const mGen = (monthly[m]?.generation || monthlyGeneration) * degFactor;
      const bBefore = consumption * tariff * esc + lighting * esc;
      const bAfter = solarBill({
        consumption,
        generation: mGen,
        tariff: tariff * esc,
        fioB: fioB * esc,
        fioBPct: fioBFactor(startYear + yearIdx),
        selfPct,
        availabilityKwh,
        publicLighting: lighting * esc
      });
      annualBefore += bBefore;
      annualAfter += bAfter.total;
    }
    return {
      before: annualBefore / 12,
      after: afterFirst,
      annualBefore,
      annualAfter,
      annualSavings: Math.max(0, annualBefore - annualAfter)
    };
  };
  const first = billFor(0);
  const hasBill = consumption > 0 && tariff > 0;
  const monthlyBillBefore = hasBill ? first.before : 0;
  const billAfter = hasBill ? first.after : solarBill({ consumption: 0, generation: 0, tariff: 0, fioB: 0, fioBPct: 0, selfPct: 0, availabilityKwh: 0, publicLighting: 0 });
  const annualSavings = hasBill ? first.annualSavings : 0;
  const monthlySavings = hasBill ? annualSavings / 12 : 0;
  const tma = 0.12;
  const cashflow = [];
  let cumulative = -investment;
  let cumulativeDiscounted = -investment;
  let payback = 0;
  let paybackDiscounted = 0;
  let paid = investment <= 0;
  let paidDiscounted = investment <= 0;
  let savings25y = 0;
  for (let year = 1; year <= 25; year++) {
    const b = billFor(year - 1);
    const s = hasBill ? b.annualSavings : 0;
    const prev = cumulative;
    cumulative += s;
    savings25y += s;
    if (!paid && cumulative >= 0 && s > 0) {
      payback = year - 1 + -prev / s;
      paid = true;
    }
    const discountFactor = Math.pow(1 + tma, year);
    const dcf = s / discountFactor;
    const prevDisc = cumulativeDiscounted;
    cumulativeDiscounted += dcf;
    if (!paidDiscounted && cumulativeDiscounted >= 0 && dcf > 0) {
      paybackDiscounted = year - 1 + -prevDisc / dcf;
      paidDiscounted = true;
    }
    cashflow.push({ year, savings: Math.round(s), cumulative: Math.round(cumulative) });
  }
  const paybackMonths = Math.round(payback * 12);
  const paybackDiscountedYears = paybackDiscounted > 0 ? Number(paybackDiscounted.toFixed(1)) : payback > 0 ? Number((payback * 1.25).toFixed(1)) : 0;
  const perModuleMonthly = n(i.modulePowerW) / 1e3 * hsp * 30.4 * pr;
  const requiredModulesForConsumption = perModuleMonthly > 0 && consumption > 0 ? Math.ceil(Math.max(0, consumption - availabilityKwh) / perModuleMonthly) : 0;
  const co2TonsPerYear = annualGeneration / 1e3 * GRID_EMISSION_T_PER_MWH;
  return {
    monthlyGeneration,
    annualGeneration,
    monthly,
    coverage: consumption > 0 ? Math.min(1.5, monthlyGeneration / consumption) : 0,
    availabilityKwh,
    monthlyBillBefore,
    monthlyBillAfter: billAfter.total,
    bill: billAfter,
    fioBPct: fioBFactor(startYear),
    monthlySavings,
    savingsPct: monthlyBillBefore > 0 ? monthlySavings / monthlyBillBefore : 0,
    annualSavings,
    savings25y,
    paybackYears: Number(payback.toFixed(1)),
    paybackMonths,
    paybackDiscountedYears,
    roi25y: investment > 0 ? savings25y / investment : 0,
    cashflow,
    co2TonsPerYear,
    treesEquivalent: Math.round(co2TonsPerYear / CO2_PER_TREE_T_YEAR),
    requiredModulesForConsumption
  };
}

// src/lib/quick-estimate.ts
var QUICK_MODULE_W = 610;
var MODULE_AREA_M2 = 2.7;
function quickEstimate(p) {
  const lighting = p.publicLighting ?? DEFAULT_INPUTS.publicLighting;
  const ownTariff = p.tariff == null && p.consumption && p.bill > lighting ? (p.bill - lighting) / p.consumption : void 0;
  const tariff = effectiveTariff(p.tariff ?? ownTariff);
  const sunHours = p.sunHours || DEFAULT_INPUTS.sunHours;
  const connectionType = p.connectionType ?? "bi";
  const consumption = Math.max(0, Math.round(p.consumption ?? (Math.max(0, p.bill) - lighting) / tariff));
  const kwpNeeded = consumption / (sunHours * 30 * DEFAULT_INPUTS.performanceRatio);
  const modules = Math.max(consumption > 0 ? 4 : 0, Math.ceil(kwpNeeded * 1e3 / QUICK_MODULE_W));
  const energy = calcEnergy(
    {
      ...DEFAULT_INPUTS,
      modulePowerW: QUICK_MODULE_W,
      moduleQty: modules,
      consumptionKwh: consumption,
      tariff,
      sunHours,
      connectionType,
      fioBTariff: p.fioBTariff ?? DEFAULT_INPUTS.fioBTariff,
      publicLighting: lighting,
      tariffIncrease: p.tariffIncrease ?? DEFAULT_INPUTS.tariffIncrease
    },
    0,
    p.startYear
  );
  return {
    consumption,
    kwp: modules * QUICK_MODULE_W / 1e3,
    modules,
    areaM2: Math.round(modules * MODULE_AREA_M2),
    generation: Math.round(energy.monthlyGeneration),
    billBefore: energy.monthlyBillBefore,
    billAfter: energy.monthlyBillAfter,
    monthlySavings: energy.monthlySavings,
    savingsPct: energy.savingsPct,
    annualSavings: energy.annualSavings,
    savings25y: energy.savings25y,
    yearlySavings: energy.cashflow.map((c) => c.savings),
    co2Tons25y: energy.co2TonsPerYear * 25,
    trees: energy.treesEquivalent
  };
}
export {
  QUICK_MODULE_W,
  quickEstimate
};
