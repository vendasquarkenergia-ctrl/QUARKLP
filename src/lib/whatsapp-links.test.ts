import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// O GA4 registra o endereço inteiro do link clicado: dado digitado não pode ir no texto do WhatsApp.
test('nenhum link de WhatsApp leva dado digitado no formulário', () => {
  const dir = new URL('../components/', import.meta.url);
  let links = 0;
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.tsx'))) {
    const source = readFileSync(new URL(file, dir), 'utf8');
    // cada chamada vai de whatsappUrl( até o próximo atributo ou o fim da tag
    for (const [call] of source.matchAll(/whatsappUrl\([\s\S]*?(?=\n\s*(?:target=|rel=|className=|\/?>)|\)\})/g)) {
      links++;
      assert.doesNotMatch(call, /\bform\b|\.(name|phone|city|email)\b/, file);
    }
  }
  assert.ok(links >= 5, `só ${links} links encontrados`);
});
