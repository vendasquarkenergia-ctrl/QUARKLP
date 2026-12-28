import assert from 'node:assert/strict';
import { test } from 'node:test';
import { maintenanceLead, quoteLead, sendLead } from './leads.ts';

const client = (error: unknown = null) => {
  const calls: unknown[][] = [];
  return { calls, rpc: ((...args: unknown[]) => (calls.push(args), Promise.resolve({ error }))) as never };
};

test('orçamento: envia uma vez pela RPC com cidade, conta, origem e respostas', async () => {
  const db = client();
  await sendLead(quoteLead({ name: 'Teste', whatsapp: '(82) 90000-0000', state: 'AL', city: 'Maceió', bill: '450', roofType: 'Laje' }), db);
  assert.equal(db.calls.length, 1);
  const [fn, { p }] = db.calls[0] as [string, { p: Record<string, unknown> }];
  assert.equal(fn, 'create_public_lead');
  assert.deepEqual(Object.keys(p).sort(), ['avg_bill', 'city', 'name', 'notes', 'phone', 'source']);
  assert.equal(p.city, 'Maceió - AL');
  assert.equal(p.avg_bill, 450);
  assert.equal(p.source, 'Site - Orçamento');
  assert.match(String(p.notes), /Telhado: Laje/);
});

test('manutenção: sem cidade nem valor de conta', () => {
  const p = maintenanceLead({ name: 'Teste', whatsapp: '(82) 90000-0000', state: 'AL' }, 'Observação: x.');
  assert.equal(p.city, '');
  assert.equal(p.avg_bill, '');
  assert.equal(p.source, 'Site - Manutenção');
  assert.match(p.notes, /Observação: x/);
});

test('erro do envio é lançado para a tela mostrar a falha', async () => {
  await assert.rejects(sendLead(quoteLead({}), client({ message: 'recusado' })));
});

test('utm_* da URL vão no corpo enviado, sem campo novo', async () => {
  const db = client();
  await sendLead(quoteLead({ name: 'Teste', whatsapp: '(82) 90000-0000' }), db, '?utm_source=meta&utm_campaign=verao&gclid=x');
  const [, { p }] = db.calls[0] as [string, { p: Record<string, unknown> }];
  assert.deepEqual(Object.keys(p).sort(), ['avg_bill', 'city', 'name', 'notes', 'phone', 'source']);
  assert.equal(String(p.notes).split('\n')[1], 'Campanha: utm_source=meta, utm_campaign=verao');
  assert.doesNotMatch(String(p.notes), /gclid/);
});

test('manutenção também leva a utm; sem utm as observações não mudam', async () => {
  const db = client();
  const lead = maintenanceLead({}, 'x.');
  await sendLead(lead, db, '?utm_source=google');
  await sendLead(lead, db, '');
  const notes = db.calls.map((c) => (c[1] as { p: { notes: string } }).p.notes);
  assert.equal(notes[0], `${lead.notes}\nCampanha: utm_source=google`);
  assert.equal(notes[1], lead.notes);
});
