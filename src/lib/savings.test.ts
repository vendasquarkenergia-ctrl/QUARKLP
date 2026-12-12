import assert from 'node:assert/strict';
import { test } from 'node:test';
import { quickEstimate } from '../../api/_lib/quick-estimate.js';
import { solarBills } from '../../scripts/solar-bills.mjs';
import { BILL, clampBill, project } from './savings.ts';

const bills = solarBills();

test('há uma conta com solar por passo, sempre entre zero e a conta atual', () => {
  assert.equal(bills.length, (BILL.max - BILL.min) / BILL.step + 1);
  bills.forEach((solar, i) => {
    const bill = BILL.min + i * BILL.step;
    assert.ok(solar > 0 && solar < bill, `R$ ${bill} → ${solar}`);
  });
});

test('a projeção de 25 anos nunca promete mais que o motor das propostas', () => {
  bills.forEach((solar, i) => {
    const bill = BILL.min + i * BILL.step;
    const ours = project(bill, solar, 25).savings;
    const engine = quickEstimate({ bill }).savings25y;
    assert.ok(ours <= engine, `R$ ${bill}: ${ours} > ${engine}`);
  });
});

test('valor do formulário cai num passo válido', () => {
  assert.deepEqual([40, 333, 720.5, 99999].map(clampBill), [100, 350, 700, 5000]);
});

test('um ano soma 12 contas de hoje', () => {
  assert.equal(project(500, 100, 1).savings, 4800);
});
