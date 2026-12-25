import assert from 'node:assert/strict';
import { test } from 'node:test';
import { WHATSAPP_URL, whatsappUrl } from './constants.ts';

test('mensagem do WhatsApp vai codificada na URL', () => {
  const url = whatsappUrl('Olá! Conta de R$ 500 & 12 kWp');
  assert.ok(url.startsWith(`${WHATSAPP_URL}?text=`));
  assert.equal(new URL(url).searchParams.get('text'), 'Olá! Conta de R$ 500 & 12 kWp');
});
