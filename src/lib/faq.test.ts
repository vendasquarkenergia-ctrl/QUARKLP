import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FAQ_HOME, FAQ_MANUTENCAO, faqSchema } from './faq.ts';

test('home tem 8 perguntas e /manutencao tem 4, na ordem aprovada', () => {
  assert.equal(FAQ_HOME.length, 8);
  assert.equal(FAQ_MANUTENCAO.length, 4);
  assert.equal(FAQ_HOME[0].q, 'Quanto tempo leva do contrato à instalação?');
  assert.equal(FAQ_MANUTENCAO[3].q, 'Que tipo de imóvel vocês atendem?');
});

test('nenhuma pergunta pendente do Arthur entra no texto', () => {
  const texto = [...FAQ_HOME, ...FAQ_MANUTENCAO].map(i => `${i.q} ${i.a}`).join(' ').toLowerCase();
  for (const termo of ['sem juros', '80%', 'garantia', 'região', 'frequência', 'laudo', 'art ']) {
    assert.equal(texto.includes(termo), false, `não pode aparecer: ${termo}`);
  }
});

test('JSON-LD FAQPage repete exatamente o texto visível', () => {
  const schema = faqSchema(FAQ_HOME);
  assert.equal(schema['@type'], 'FAQPage');
  assert.equal(schema.mainEntity.length, FAQ_HOME.length);
  schema.mainEntity.forEach((ent, i) => {
    assert.equal(ent.name, FAQ_HOME[i].q);
    assert.equal(ent.acceptedAnswer.text, FAQ_HOME[i].a);
  });
});
