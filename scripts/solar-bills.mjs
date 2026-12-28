// Economia ano a ano para cada passo da calculadora, tirada do motor das propostas.
// Roda no build e só o resultado vai ao navegador: o motor carrega parâmetros de custo e margem.
import { quickEstimate } from '../api/_lib/quick-estimate.js';
import { BILL, YEARLY_INCREASE } from '../src/lib/savings.ts';

export const solarBills = () => {
  const out = [];
  for (let bill = BILL.min; bill <= BILL.max; bill += BILL.step) {
    out.push(quickEstimate({ bill, tariffIncrease: YEARLY_INCREASE * 100 }).yearlySavings);
  }
  return out;
};
