export const BILL = { min: 100, max: 5000, step: 50 };

/** Reajuste anual da projeção. O motor das propostas usa 6%; aqui fica abaixo de propósito. */
const YEARLY_INCREASE = 0.04;

/** Encaixa o valor digitado nos limites e passos do controle da calculadora. */
export const clampBill = (bill: number) =>
  Math.min(BILL.max, Math.max(BILL.min, Math.round(bill / BILL.step) * BILL.step));

/** Custo acumulado em `years` anos, sem e com solar, a partir das contas mensais de hoje. */
export function project(billNow: number, solarNow: number, years: number) {
  const growth = (y: number) => Math.pow(1 + YEARLY_INCREASE, y);
  const chart = Array.from({ length: years + 1 }, (_, y) => ({
    year: `Ano ${y}`,
    grid: Math.round(billNow * growth(y)),
    solar: Math.round(solarNow * growth(y)),
  }));
  const total = (monthly: number) => {
    let sum = 0;
    for (let y = 0; y < years; y++) sum += monthly * 12 * growth(y);
    return Math.round(sum);
  };
  const grid = total(billNow);
  const solar = total(solarNow);
  return { chart, grid, solar, savings: grid - solar, solarMonthlyAvg: Math.round(solar / (years * 12)) };
}
