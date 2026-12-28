export const BILL = { min: 100, max: 5000, step: 50 };

/** Reajuste anual da projeção. O motor das propostas usa 6%; aqui fica abaixo de propósito. */
export const YEARLY_INCREASE = 0.04;

/** Encaixa o valor digitado nos limites e passos do controle da calculadora. */
export const clampBill = (bill: number) =>
  Math.min(BILL.max, Math.max(BILL.min, Math.round(bill / BILL.step) * BILL.step));

/**
 * Custo acumulado em `years` anos, sem e com solar. `yearlySavings` é a economia de cada ano
 * calculada pelo motor das propostas (já com o Fio B de cada ano).
 */
export function project(billNow: number, yearlySavings: number[], years: number) {
  const growth = (y: number) => Math.pow(1 + YEARLY_INCREASE, y);
  const solarYear = (y: number) => {
    // o gráfico tem um ponto além do último ano do motor: repete o último, reajustado
    const i = Math.min(y, yearlySavings.length - 1);
    return (billNow * 12 * growth(i) - yearlySavings[i]) * growth(y - i);
  };
  const chart = Array.from({ length: years + 1 }, (_, y) => ({
    year: `Ano ${y}`,
    grid: Math.round(billNow * growth(y)),
    solar: Math.round(solarYear(y) / 12),
  }));
  let gridSum = 0;
  let savingsSum = 0;
  for (let y = 0; y < years; y++) {
    gridSum += billNow * 12 * growth(y);
    savingsSum += yearlySavings[y];
  }
  const grid = Math.round(gridSum);
  const savings = Math.round(savingsSum);
  const solar = grid - savings;
  return { chart, grid, solar, savings, solarMonthlyAvg: Math.round(solar / (years * 12)) };
}
