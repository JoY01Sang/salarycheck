// Kenya Tax Calculations - 2024 Rates

// PAYE Tax Bands (monthly)
export function calculatePAYE(grossMonthly) {
  let tax = 0;
  const bands = [
    { limit: 24000, rate: 0.10 },
    { limit: 8333,  rate: 0.25 },
    { limit: 467667, rate: 0.30 },
    { limit: Infinity, rate: 0.35 },
  ];
  let remaining = grossMonthly;
  for (const band of bands) {
    if (remaining <= 0) break;
    const taxable = Math.min(remaining, band.limit);
    tax += taxable * band.rate;
    remaining -= taxable;
  }
  // Personal relief
  tax = Math.max(0, tax - 2400);
  return Math.round(tax);
}

// NHIF Contributions (monthly) - 2024 rates
export function calculateNHIF(grossMonthly) {
  if (grossMonthly <= 5999)   return 150;
  if (grossMonthly <= 7999)   return 300;
  if (grossMonthly <= 11999)  return 400;
  if (grossMonthly <= 14999)  return 500;
  if (grossMonthly <= 19999)  return 600;
  if (grossMonthly <= 24999)  return 750;
  if (grossMonthly <= 29999)  return 850;
  if (grossMonthly <= 34999)  return 900;
  if (grossMonthly <= 39999)  return 950;
  if (grossMonthly <= 44999)  return 1000;
  if (grossMonthly <= 49999)  return 1100;
  if (grossMonthly <= 59999)  return 1200;
  if (grossMonthly <= 69999)  return 1300;
  if (grossMonthly <= 79999)  return 1400;
  if (grossMonthly <= 89999)  return 1500;
  if (grossMonthly <= 99999)  return 1600;
  return 1700;
}

// NSSF - Tier I & II (2024 new rates)
export function calculateNSSF(grossMonthly) {
  const tierI  = Math.min(grossMonthly, 7000) * 0.06;
  const tierII = Math.min(Math.max(grossMonthly - 7000, 0), 29000) * 0.06;
  return Math.round(tierI + tierII);
}

// Housing Levy (1.5% of gross)
export function calculateHousingLevy(grossMonthly) {
  return Math.round(grossMonthly * 0.015);
}

export function formatKES(amount) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateAll(grossMonthly, pension = 0, fixedExpenses = 0) {
  const paye         = calculatePAYE(grossMonthly);
  const nhif         = calculateNHIF(grossMonthly);
  const nssf         = calculateNSSF(grossMonthly);
  const housingLevy  = calculateHousingLevy(grossMonthly);
  const totalDeductions = paye + nhif + nssf + housingLevy + pension;
  const netSalary    = grossMonthly - totalDeductions;
  const spendable    = netSalary - fixedExpenses;
  const workingHours = 160; // 8hrs x 20 days
  const realHourly   = Math.round(netSalary / workingHours);
  const runway       = spendable > 0 ? Math.round((spendable / grossMonthly) * 100) : 0;

  return {
    gross: grossMonthly,
    paye,
    nhif,
    nssf,
    housingLevy,
    pension,
    fixedExpenses,
    totalDeductions,
    netSalary,
    spendable,
    realHourly,
    runway,
    effectiveTaxRate: Math.round((paye / grossMonthly) * 100),
    deductionRate: Math.round((totalDeductions / grossMonthly) * 100),
  };
}