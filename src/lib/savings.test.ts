import assert from 'node:assert/strict';
import { test } from 'node:test';
import { quickEstimate } from '../../api/_lib/quick-estimate.js';
import { solarBills } from '../../scripts/solar-bills.mjs';
import { BILL, clampBill, project } from './savings.ts';

const bills = solarBills();

const yearly = (bill: number) => bills[(bill - BILL.min) / BILL.step];

test('em todo passo e todo ano, o custo com solar fica entre zero e o custo sem solar', () => {
  assert.equal(bills.length, (BILL.max - BILL.min) / BILL.step + 1);
  bills.forEach((savings, i) => {
    const bill = BILL.min + i * BILL.step;
    for (const { year, grid, solar } of project(bill, savings, 25).chart) {
      assert.ok(solar > 0 && solar < grid, `R$ ${bill}, ${year}: ${solar} de ${grid}`);
    }
  });
});

test('a economia em N anos é a soma do motor das propostas com 4% ao ano', () => {
  for (const bill of [300, 700, 2000]) {
    const engine = quickEstimate({ bill, tariffIncrease: 4 }).yearlySavings;
    for (const years of [5, 10, 25]) {
      const expected = engine.slice(0, years).reduce((a: number, b: number) => a + b, 0);
      const r = project(bill, yearly(bill), years);
      assert.equal(r.savings, expected);
      assert.equal(r.solar, r.grid - r.savings);
    }
  }
});

test('valor do formulário cai num passo válido', () => {
  assert.deepEqual([40, 333, 720.5, 99999].map(clampBill), [100, 350, 700, 5000]);
});

test('um ano soma 12 contas de hoje', () => {
  assert.equal(project(500, [4800], 1).savings, 4800);
});
