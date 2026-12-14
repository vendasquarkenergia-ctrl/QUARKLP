import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readUtm } from './utm.ts';

test('guarda só utm_* e ignora o resto', () => {
  assert.deepEqual(readUtm('?utm_source=meta&utm_campaign=verao&gclid=abc&q=x'), { utm_source: 'meta', utm_campaign: 'verao' });
});

test('chave em maiúscula vira minúscula; primeiro valor vence', () => {
  assert.deepEqual(readUtm('?UTM_Source=a&utm_source=b'), { utm_source: 'a' });
});

test('descarta vazio, controle e valor longo demais', () => {
  const long = 'x'.repeat(500);
  const out = readUtm(`?utm_term=%20%20&utm_content=a%0Ab&utm_medium=${long}`);
  assert.deepEqual(Object.keys(out).sort(), ['utm_content', 'utm_medium']);
  assert.equal(out.utm_content, 'ab');
  assert.equal(out.utm_medium.length, 200);
});

test('limita a 10 entradas e ignora nomes fora do padrão', () => {
  const qs = Array.from({ length: 15 }, (_, i) => `utm_${String.fromCharCode(97 + i)}=${i}`).join('&') + '&utm_com-traco=1';
  const out = readUtm(`?${qs}`);
  assert.equal(Object.keys(out).length, 10);
  assert.ok(!('utm_com-traco' in out));
});

test('sem utm devolve objeto vazio', () => {
  assert.deepEqual(readUtm(''), {});
});
