import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPhone, isValidPhone, phoneDigits } from './utils.ts';

/** O campo reformata a cada tecla, como no onChange. */
const type = (text: string) => [...text].reduce((field, key) => formatPhone(field + key), '');

const cases: [string, string, string][] = [
  ['+55 com celular', '+55 82 98888-7777', '82988887777'],
  ['+55 com fixo', '+55 (82) 3333-4444', '8233334444'],
  ['0 inicial', '082 98888-7777', '82988887777'],
  ['0055', '0055 82 98888-7777', '82988887777'],
  ['+55 e 0', '+55 082 98888-7777', '82988887777'],
  ['DDD 55 celular', '(55) 98888-7777', '55988887777'],
  ['DDD 55 fixo', '55 3333-4444', '5533334444'],
  ['+55 com DDD 55', '+55 55 98888-7777', '55988887777'],
];

for (const [name, input, digits] of cases) {
  test(`${name}: colado e digitado`, () => {
    for (const field of [formatPhone(input), type(input)]) {
      assert.equal(phoneDigits(field), digits);
      assert.ok(isValidPhone(field));
    }
  });
}

test('número incompleto ou comprido demais não passa nem é cortado', () => {
  for (const input of ['', '8', '82 98888', '(82) 9888-777', '82 98888-77770']) {
    assert.equal(isValidPhone(formatPhone(input)), false, input);
  }
  assert.equal(phoneDigits(formatPhone('82 98888-77770')), '829888877770');
});
