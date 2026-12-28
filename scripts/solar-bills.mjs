// Conta mensal com solar para cada passo da calculadora, tirada do motor das propostas.
// Roda no build e só o resultado vai ao navegador: o motor carrega parâmetros de custo e margem.
import { quickEstimate } from '../api/_lib/quick-estimate.js';
import { BILL } from '../src/lib/savings.ts';

export const solarBills = () => {
  const out = [];
  for (let bill = BILL.min; bill <= BILL.max; bill += BILL.step) {
    out.push(Math.round(bill - quickEstimate({ bill }).annualSavings / 12));
  }
  return out;
};
