import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MIN_FILL_MS, isLikelyBot } from './antibot.ts';

test('pessoa que preenche devagar e deixa o campo escondido vazio passa', () => {
  assert.equal(isLikelyBot('', MIN_FILL_MS + 1), false);
  assert.equal(isLikelyBot(null, 60_000), false);
});

test('campo escondido preenchido é robô, mesmo com tempo normal', () => {
  assert.equal(isLikelyBot('http://spam.example', 60_000), true);
});

test('espaços no campo escondido não contam como preenchido', () => {
  assert.equal(isLikelyBot('   ', 60_000), false);
});

test('envio abaixo do tempo mínimo é robô', () => {
  assert.equal(isLikelyBot('', MIN_FILL_MS - 1), true);
  assert.equal(isLikelyBot('', 0), true);
});

test('no limite exato do tempo mínimo passa', () => {
  assert.equal(isLikelyBot('', MIN_FILL_MS), false);
});
